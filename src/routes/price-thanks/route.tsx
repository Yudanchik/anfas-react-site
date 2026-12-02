import { useEffect } from 'react'
import { Link, useLoaderData, useLocation } from 'react-router'

import { projectRepository } from '@/entities/project/api'
import { ModalTriggerButton } from '@/features/brief/ui/ModalTriggerButton'
import { company } from '@/shared/config/company'
import { createSeoMeta } from '@/shared/config/seo'
import { assetUrl } from '@/shared/lib/asset-url'
import { reachGoal } from '@/shared/lib/yandex-metrika/reach-goal'
import { ArrowIcon } from '@/shared/ui/icons/ArrowIcon'
import { PageWrapper } from '@/shared/ui/page-wrapper'
import { SectionHeader } from '@/widgets/home/ui'
import { PricesHero, PricesSeoNote } from '@/widgets/prices'

import styles from './PriceThanksRoute.module.scss'
import { priceThanksContent } from './content'

export async function loader() {
  const projects = await projectRepository.getAll()

  return { projects: projects.slice(0, 3) }
}

export const meta = () =>
  createSeoMeta({
    title: 'Прайс-лист: статус заявки и доставка — Анфас',
    description:
      'Запрос полного прайс-листа на ремонт квартир и помощь с доставкой письма со ссылкой на скачивание.',
    path: '/prices/thanks',
    robots: 'noindex, follow',
  })

const secondaryLinks = [
  {
    to: '/services/',
    label: 'Услуги',
    text: 'Индивидуальный и пакетный формат ремонта — команда и понятный график от старта до сдачи.',
  },
  {
    to: '/prices/',
    label: 'Прайс-лист',
    text: 'Все категории работ с ориентировочными ценами «от» и превью популярных позиций.',
  },
  {
    to: '/blog/',
    label: 'Журнал',
    text: 'Практические статьи об этапах ремонта, инженерии и комплектации без лишней воды.',
  },
] as const

export default function PriceThanksRoute() {
  const { projects } = useLoaderData<typeof loader>()
  const { state } = useLocation()
  const content = priceThanksContent(state)

  useEffect(() => {
    reachGoal('prices_thanks_view')
  }, [])

  return (
    <main className={styles.page}>
      <PricesHero
        eyebrow="Прайс-лист Анфас"
        title={content.title}
        titleAccent={content.titleAccent}
        lead={content.lead}
      />

      <section className={styles.section}>
        <PageWrapper>
          <SectionHeader
            className={styles.sectionHeader}
            label="Что дальше"
            title={content.stepsTitle}
          />

          <div className={styles.stepsGrid}>
            {content.steps.map((step) => (
              <article className={styles.stepCard} key={step.title} data-reveal>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>

          {content.canRequest ? (
            <div className={styles.noteSpacing}>
              <ModalTriggerButton intent="price-list" source="prices-thanks">
                Запросить полный прайс
              </ModalTriggerButton>
            </div>
          ) : null}

          <div className={styles.noteSpacing}>
            <PricesSeoNote
              title={content.noteTitle}
              text={`Свяжитесь с нами по телефону ${company.phone} или на почту ${company.email} — уточним заявку и отправим прайс повторно.`}
            />
          </div>
        </PageWrapper>
      </section>

      <section className={styles.section}>
        <PageWrapper>
          <div className={styles.consultationCard}>
            <div>
              <strong>Хотите обсудить смету прямо сейчас?</strong>
              <p>
                Расскажите о квартире и задачах на короткой консультации — предложим формат ремонта и
                ориентир по бюджету.
              </p>
            </div>
            <ModalTriggerButton intent="consultation" variant="outline" source="prices-thanks">
              Обсудить смету
            </ModalTriggerButton>
          </div>
        </PageWrapper>
      </section>

      {projects.length > 0 ? (
        <section className={styles.section}>
          <PageWrapper>
            <SectionHeader
              className={styles.sectionHeader}
              label={content.projectsLabel}
              title="Посмотрите реализованные проекты"
              lead="Реальные квартиры и интерьеры: площадь, срок, бюджет и фотографии готового результата."
            />

            <div className={styles.projectsGrid}>
              {projects.map((project) => (
                <Link className={styles.projectCard} key={project.slug} to={`/projects/${project.slug}/`}>
                  <div className={styles.projectCardImage}>
                    <img src={assetUrl(project.image)} alt={project.title} />
                  </div>
                  <div className={styles.projectCardBody}>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span>
                      Смотреть проект
                      <ArrowIcon size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </PageWrapper>
        </section>
      ) : null}

      <section className={`${styles.section} ${styles.linksSection}`}>
        <PageWrapper>
          <h2 className={styles.linksTitle}>Смотрите также</h2>
          <div className={styles.links}>
            {secondaryLinks.map((link) => (
              <Link className={styles.linkCard} key={link.to} to={link.to}>
                <strong>{link.label}</strong>
                <p>{link.text}</p>
                <span>
                  Перейти
                  <ArrowIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </PageWrapper>
      </section>
    </main>
  )
}
