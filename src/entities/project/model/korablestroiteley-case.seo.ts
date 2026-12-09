import { absoluteUrl, createSeoMeta } from '@/shared/config/seo'
import { korablestroiteleyQuestions } from './korablestroiteley-case.data'

export const korablestroiteleyCasePath = '/projects/korablestroiteley-19-2/'
export const korablestroiteleyPreviewPath = '/preview/korablestroiteley-19-2/'
export const korablestroiteleyCaseTitle =
  'Капитальный ремонт квартиры 65 м² на Кораблестроителей, 19к2 | Анфас'
export const korablestroiteleyCaseDescription =
  'Ремонт вторичной квартиры 65 м² в Санкт-Петербурге: перепад пола до 17 см, новая стяжка и перегородки, отказ от газа, электрика 15 кВт. 7 месяцев работ, этапы и состав бюджета.'

/** Use this metadata on the final project URL after the editorial/photo review. */
export const korablestroiteleyCaseMeta = (preview = true) =>
  createSeoMeta({
    title: preview ? `${korablestroiteleyCaseTitle} — предпросмотр` : korablestroiteleyCaseTitle,
    description: korablestroiteleyCaseDescription,
    path: korablestroiteleyCasePath,
    type: 'article',
    robots: preview ? 'noindex, nofollow' : 'index, follow',
  })

const url = absoluteUrl(korablestroiteleyCasePath)
export const korablestroiteleyStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CreativeWork',
      '@id': `${url}#project`,
      name: 'Капитальный ремонт квартиры 65 м² на Кораблестроителей, 19к2',
      description: korablestroiteleyCaseDescription,
      url,
      mainEntityOfPage: url,
      about: ['Капитальный ремонт квартиры', 'Перепланировка', 'Замена инженерных систем'],
      provider: { '@id': absoluteUrl('/#organization') },
      creditText: 'Ремонт: Анфас. Дизайн-проект: сторонняя организация.',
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
}
