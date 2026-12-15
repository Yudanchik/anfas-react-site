import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { URL } from 'node:url'

const origin = 'https://anfas-remont.ru'
const output = 'build/client'
const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
const pagePaths = new Set(urls.map((url) => new URL(url).pathname.replace(/\/$/, '')))
pagePaths.add('/privacy')
pagePaths.add('/cookies')
pagePaths.add('/prices/thanks')

function attr(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1]?.replaceAll('&amp;', '&')
}

function htmlFor(url) {
  return readFileSync(join(output, new URL(url).pathname, 'index.html'), 'utf8')
}

function checkPageUrl(value, context) {
  const url = new URL(value, origin)
  if (url.origin !== origin || !pagePaths.has(url.pathname.replace(/\/$/, ''))) return
  assert.ok(url.pathname.endsWith('/'), `${context}: noncanonical page URL ${value}`)
}

function checkStructuredUrls(value, context) {
  if (typeof value === 'string' && value.startsWith(origin)) checkPageUrl(value, context)
  else if (Array.isArray(value)) value.forEach((item) => checkStructuredUrls(item, context))
  else if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => checkStructuredUrls(item, context))
  }
}

test('sitemap contains 44 unique final page URLs', () => {
  assert.equal(urls.length, 44)
  assert.equal(new Set(urls).size, 44)
  for (const url of urls) {
    assert.equal(new URL(url).origin, origin)
    assert.ok(new URL(url).pathname.endsWith('/'), url)
  }
})

for (const url of urls) {
  test(`assembled canonical, metadata and links agree: ${new URL(url).pathname}`, () => {
    const html = htmlFor(url)
    const canonicalTags = [...html.matchAll(/<link\b[^>]*>/g)]
      .map((match) => match[0]).filter((tag) => attr(tag, 'rel') === 'canonical')
    assert.equal(canonicalTags.length, 1, 'one canonical per rendered page')
    assert.equal(attr(canonicalTags[0], 'href'), url)
    const metas = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => match[0])
    assert.equal(attr(metas.find((tag) => attr(tag, 'property') === 'og:url'), 'content'), url)
    assert.ok(!attr(metas.find((tag) => attr(tag, 'name') === 'robots'), 'content')?.includes('noindex'))
    for (const match of html.matchAll(/<a\b[^>]*>/g)) {
      const href = attr(match[0], 'href')
      if (href && !href.startsWith('#')) checkPageUrl(href, url)
    }
    for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      checkStructuredUrls(JSON.parse(match[1]), url)
    }
    const image = attr(metas.find((tag) => attr(tag, 'property') === 'og:image'), 'content')
    assert.ok(image && !new URL(image).pathname.endsWith('/'), 'share image remains a file URL')
  })
}

test('legal and thank-you pages remain excluded from indexing', () => {
  for (const path of ['/privacy/', '/cookies/', '/prices/thanks/']) {
    const html = htmlFor(origin + path)
    const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => match[0])
      .find((tag) => attr(tag, 'name') === 'robots')
    assert.ok(attr(meta, 'content')?.includes('noindex'), path)
    assert.ok(!urls.includes(origin + path), 'noindex page stays out of sitemap')
  }
})

test('article case links resolve to rendered sections of published projects', () => {
  const linkedArticles = new Set()
  for (const article of urls.filter((url) => new URL(url).pathname.startsWith('/blog/'))) {
    for (const [tag] of htmlFor(article).matchAll(/<a\b[^>]*>/g)) {
      const href = attr(tag, 'href')
      if (!href?.startsWith('/projects/') || !href.includes('#')) continue
      const { pathname, hash } = new URL(href, origin)
      assert.ok(urls.includes(origin + pathname), href)
      assert.ok(htmlFor(origin + pathname).includes('id="' + hash.slice(1) + '"'), href)
      linkedArticles.add(article)
    }
  }
  assert.ok(linkedArticles.size >= 8)
})

test('budget article exposes scoped project costs and a source-aware consultation form', () => {
  const html = htmlFor(origin + '/blog/smeta-na-remont-kvartiry-iz-chego-skladyvaetsya/')
  const section = html.match(/id="project-budgets"[\s\S]*?<\/aside>/)?.[0]
  assert.ok(section)
  const copy = section.replaceAll(/<[^>]*>/g, '').replaceAll(/\s+/g, ' ')
  for (const text of ['1 961 103 ₽', '1 285 772 ₽', '5,85 млн ₽', '3,68 млн ₽', '≈ 970 000 ₽']) {
    assert.ok(copy.includes(text), text)
  }
  assert.ok(section.includes('href="/projects/2-murinskiy-37/#case-budget"'))
  assert.ok(section.includes('href="/projects/zhk-grafika/#grafika-budget"'))
  assert.ok(section.includes('href="#article-consultation"'))
  assert.match(html, /id="article-consultation"[\s\S]*?<form\b[\s\S]*?value="chatgpt"/)
})
