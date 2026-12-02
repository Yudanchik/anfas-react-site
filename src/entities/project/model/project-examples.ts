import type { Project } from './project.types'

export type ProjectExample = Pick<
  Project,
  'slug' | 'title' | 'image' | 'area' | 'term' | 'price'
> & {
  summary: string
  budgetNote: string
}

const residentialExamples = [
  {
    slug: '2-murinskiy-37',
    summary: 'Восстановление после пожара: новая планировка, дизайн-проект, ремонт и комплектация.',
    budgetNote:
      'Общий бюджет с дизайном, материалами и оснащением. Часть расходов восстановлена приблизительно.',
  },
  {
    slug: 'zhk-grafika',
    summary:
      'Квартира под аренду: отдельная спальня и рабочее место на лоджии. Ремонт по дизайн-проекту.',
    budgetNote:
      'Общий бюджет с материалами, дизайном, мебелью и техникой. Часть сумм приблизительная.',
  },
] as const

/** Use the same approved cover, area, term and budget as the full project page. */
export function getResidentialProjectExamples(projects: readonly Project[]): ProjectExample[] {
  return residentialExamples.flatMap(({ slug, summary, budgetNote }) => {
    const project = projects.find((item) => item.slug === slug)
    if (!project) return []
    const { title, image, area, term, price } = project
    return [{ slug, title, image, area, term, price, summary, budgetNote }]
  })
}
