import { absoluteUrl, createSeoMeta } from '@/shared/config/seo'
import { korablestroiteleyQuestions } from './korablestroiteley-case.data'

export const korablestroiteleyCasePath = '/projects/korablestroiteley-19-2/'
export const korablestroiteleyPreviewPath = '/preview/korablestroiteley-19-2/'
export const korablestroiteleyCaseTitle =
  'Капитальный ремонт квартиры 65 м² на Кораблестроителей, 19к2 | Анфас'
export const korablestroiteleyCaseDescription =
  'Ремонт вторичной квартиры 65 м² в Санкт-Петербурге: перепад пола до 17 см, новая стяжка и перегородки, отказ от газа, электрика 15 кВт. 7 месяцев работ, этапы и состав бюджета.'

type ProjectPhoto = { src: string; caption: string; width: number; height: number }
const photoUrl = (src: string, preview: boolean) =>
  preview ? new URL(src, 'https://dev.anfas-remont.ru').href : absoluteUrl(src)

export const korablestroiteleyCaseMeta = (preview: boolean, cover: ProjectPhoto) =>
  createSeoMeta({
    title: preview ? `${korablestroiteleyCaseTitle} — предпросмотр` : korablestroiteleyCaseTitle,
    description: korablestroiteleyCaseDescription,
    path: korablestroiteleyCasePath,
    type: 'article',
    image: photoUrl(cover.src, preview),
    imageAlt: cover.caption,
    imageWidth: cover.width,
    imageHeight: cover.height,
    imageType: 'image/webp',
    robots: preview ? 'noindex, nofollow' : 'index, follow',
  })

const url = absoluteUrl(korablestroiteleyCasePath)
export const korablestroiteleyStructuredData = (
  photos: readonly ProjectPhoto[],
  preview = true,
) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: 'Капитальный ремонт квартиры 65 м² на Кораблестроителей, 19к2',
      description: korablestroiteleyCaseDescription,
      url,
      mainEntityOfPage: url,
      image: photos.map((photo) => ({
        '@type': 'ImageObject',
        contentUrl: photoUrl(photo.src, preview),
        caption: photo.caption,
        width: photo.width,
        height: photo.height,
      })),
      about: ['Капитальный ремонт квартиры', 'Перепланировка', 'Замена инженерных систем'],
      provider: { '@id': absoluteUrl('/#organization') },
      creditText:
        'Ремонт выполнила команда «Анфас». Дизайн-проект подготовила сторонняя организация.',
      locationCreated: {
        '@type': 'Place',
        name: 'Санкт-Петербург, Василеостровский район, ул. Кораблестроителей, 19, корпус 2',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Проекты', item: absoluteUrl('/projects/') },
        { '@type': 'ListItem', position: 3, name: 'Кораблестроителей, 19к2', item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#questions`,
      mainEntity: korablestroiteleyQuestions.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
})
