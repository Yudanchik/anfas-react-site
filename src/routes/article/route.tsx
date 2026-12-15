import { useLoaderData, type LoaderFunctionArgs } from 'react-router'

import { articleRepository } from '@/entities/article/api'
import { getSuggestedArticles } from '@/entities/article/lib/article-helpers'
import { getArticleHref } from '@/entities/article/model/article.types'
import { getServiceHref } from '@/entities/service/model/services.data'
import { pageUrl, absoluteUrl, createSeoMeta } from '@/shared/config/seo'
import { tieRussianShortWords } from '@/shared/lib/tie-russian-short-words'
import { NotFoundState } from '@/shared/ui/not-found-state'
import { OpenLeadForm } from '@/shared/ui/open-lead-form'
import { PageWrapper } from '@/shared/ui/page-wrapper'
import { SplitTitle } from '@/shared/ui/split-title'
import {
  ArticleAside,
  ArticleBreadcrumbs,
  ArticleCtaBlock,
  ArticleHero,
  ArticlePanels,
  ArticleProjectsPromo,
  ArticleRelated,
  ArticleSections,
  ArticleServicePromo,
  ArticleShare,
} from '@/widgets/article'

import { ArticleCaseStudy, budgetArticleSlug, projectNotes } from './ArticleCaseStudy'
import styles from './ArticleRoute.module.scss'

export async function loader({ params }: LoaderFunctionArgs) {
  const article = await articleRepository.getBySlug(params.slug ?? '')

  if (!article) {
    throw new Response('Статья не найдена', { status: 404 })
  }

  const allArticles = await articleRepository.getAll()
  const suggested = getSuggestedArticles(allArticles, article.slug, 4)

  return { article, suggested }
}

export function meta({ data }: { data?: Awaited<ReturnType<typeof loader>> }) {
  if (!data) {
    return createSeoMeta({
      title: 'Статья не найдена — Анфас',
      path: '/blog',
      robots: 'noindex, nofollow',
    })
  }

  return createSeoMeta({
    title: data.article.seo.title,
    description: data.article.seo.description,
    keywords: data.article.seo.keywords,
    path: getArticleHref(data.article.slug),
    image: `/${data.article.cover}`,
    type: 'article',
  })
}

export function ErrorBoundary() {
  return <NotFoundState />
}

export default function ArticleRoute() {
  const { article, suggested } = useLoaderData<typeof loader>()
  const serviceHref = getServiceHref(article.relatedService)
  const serviceLabel =
    article.relatedService === 'package' ? 'Пакетный ремонт' : 'Ремонт по дизайн-проекту'
  const budgetArticle = article.slug === budgetArticleSlug
  const hasExample = budgetArticle || Boolean(projectNotes[article.slug])
  const articleUrl = pageUrl(getArticleHref(article.slug))
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.seo.description,
        image: absoluteUrl(`/${article.cover}`),
        datePublished: article.publishedAt,
        inLanguage: 'ru-RU',
        mainEntityOfPage: articleUrl,
        author: { '@id': pageUrl('/#organization') },
        publisher: { '@id': pageUrl('/#organization') },
        articleSection: article.category,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Главная',
            item: pageUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Журнал',
            item: pageUrl('/blog'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  }

  const serviceInsertIndex = Math.min(1, Math.max(0, article.sections.length - 1))
  const projectsInsertIndex = Math.min(
    Math.max(serviceInsertIndex + 2, 3),
    Math.max(0, article.sections.length - 1),
  )

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ArticleHero article={article} />

      <section className={styles.body}>
        <PageWrapper>
          <div className={styles.layout}>
            <div className={styles.content}>
              <ArticleBreadcrumbs article={article} />

              <ArticleSections
                sections={article.sections}
                injectAfter={[
                  {
                    afterIndex: serviceInsertIndex,
                    node: (
                      <ArticleServicePromo serviceHref={serviceHref} serviceLabel={serviceLabel} />
                    ),
                  },
                  {
                    afterIndex: hasExample ? 0 : projectsInsertIndex,
                    node: hasExample ? (
                      <ArticleCaseStudy slug={article.slug} />
                    ) : (
                      <ArticleProjectsPromo />
                    ),
                  },
                ]}
              />

              <ArticlePanels checklist={article.checklist} mistakes={article.mistakes} />
              <ArticleCtaBlock
                title={article.cta.title}
                text={article.cta.text}
                href={article.cta.href}
              />
              <ArticleShare title={article.title} path={getArticleHref(article.slug)} />
            </div>

            <ArticleAside
              sections={article.sections}
              serviceHref={serviceHref}
              serviceLabel={serviceLabel}
            />
          </div>

          <ArticleRelated articles={suggested} />

          <div className={styles.form} id="article-consultation">
            <OpenLeadForm
              defaultService={budgetArticle ? 'general' : article.relatedService}
              title={
                budgetArticle ? (
                  <SplitTitle line="Обсудить смету" accent="для вашей квартиры" />
                ) : (
                  <SplitTitle line="Нужна помощь" accent="на вашем объекте?" />
                )
              }
              lead={tieRussianShortWords(
                budgetArticle
                  ? 'Оставьте имя и телефон. Обсудим площадь, состояние квартиры и покупки, которые вы хотите взять на себя.'
                  : 'Оставьте имя и телефон — обсудим задачу, подскажем формат работ и следующие шаги без лишней воды.',
              )}
              submitLabel="Получить консультацию"
            />
          </div>
        </PageWrapper>
      </section>
    </main>
  )
}
