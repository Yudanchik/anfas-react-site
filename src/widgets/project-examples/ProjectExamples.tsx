import { Link } from 'react-router'

import type { ProjectExample } from '@/entities/project/model/project-examples'
import { assetUrl } from '@/shared/lib/asset-url'
import { PageWrapper } from '@/shared/ui/page-wrapper'
import { SectionHeader } from '@/widgets/home/ui'

import styles from './ProjectExamples.module.scss'

const copy = {
  home: {
    title: 'От задачи до готовой квартиры',
    lead: 'Два завершённых проекта: что изменили, сколько заняли работы и из чего сложился бюджет.',
  },
  individual: {
    title: 'Индивидуальные решения в готовых квартирах',
    lead: 'Смотрите планировки, этапы работ и подробный состав бюджета двух реализованных проектов.',
  },
  design: {
    title: 'От дизайн-проекта до реализации',
    lead: 'На Муринском показаны планировка, дизайн-проект и готовый интерьер. В кейсе указан общий бюджет вместе с ремонтом и оснащением. Дизайн-проект можно заказать отдельно.',
  },
  package: {
    title: 'Сравните с индивидуальными решениями',
    lead: 'Эти квартиры выполнены по индивидуальным решениям. Если вам нужна новая планировка или особая комплектация, посмотрите их подробнее. Состав и стоимость пакетного ремонта рассчитываем отдельно.',
  },
} as const

export function ProjectExamples({
  projects,
  context,
}: {
  projects: readonly ProjectExample[]
  context: keyof typeof copy
}) {
  if (projects.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby="project-examples-title">
      <PageWrapper>
        <SectionHeader
          title={copy[context].title}
          titleId="project-examples-title"
          lead={copy[context].lead}
          reveal={false}
        />
        <div className={`${styles.grid} ${projects.length === 1 ? styles.single : ''}`}>
          {projects.map((project) => (
            <Link className={styles.card} key={project.slug} to={`/projects/${project.slug}/`}>
              <img
                className={styles.image}
                src={assetUrl(project.image)}
                alt={`Готовый интерьер: ${project.title}`}
                loading="lazy"
                decoding="async"
                width={1200}
                height={800}
              />
              <div className={styles.body}>
                <h3>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <dl className={styles.meta}>
                  <div>
                    <dt>Площадь</dt>
                    <dd>{project.area}</dd>
                  </div>
                  <div>
                    <dt>Срок реализации</dt>
                    <dd>{project.term}</dd>
                  </div>
                  <div>
                    <dt>Бюджет проекта</dt>
                    <dd>{project.price}</dd>
                  </div>
                </dl>
                <p className={styles.note}>{project.budgetNote}</p>
                <span className={styles.action}>Открыть подробный кейс</span>
              </div>
            </Link>
          ))}
        </div>
        <Link className={styles.allProjects} to="/projects/">
          Все проекты Анфас
        </Link>
      </PageWrapper>
    </section>
  )
}
