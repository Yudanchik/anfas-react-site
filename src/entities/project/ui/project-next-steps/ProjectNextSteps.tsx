import { Link } from 'react-router'

import styles from './ProjectNextSteps.module.scss'

export function ProjectNextSteps({ slug }: { slug: string }) {
  const links =
    slug === '2-murinskiy-37'
      ? [
          { to: '/services/individual/', label: 'Индивидуальный ремонт квартиры' },
          { to: '/services/design/', label: 'Заказать дизайн-проект отдельно' },
        ]
      : slug === 'zhk-grafika'
        ? [{ to: '/services/individual/', label: 'Ремонт по индивидуальному проекту' }]
        : slug === 'verkhnekamenskaya'
          ? [{ to: '/contacts/', label: 'Обсудить ремонт коммерческого помещения' }]
          : [{ to: '/services/', label: 'Сравнить форматы ремонта и дизайна' }]

  return (
    <nav className={styles.nav} aria-label="Услуги и другие проекты">
      <p className={styles.label}>Услуги и другие проекты</p>
      <div className={styles.links}>
        {links.map(({ to, label }) => (
          <Link className={styles.link} key={to} to={to}>
            {label}
          </Link>
        ))}
        <Link className={styles.link} to="/projects/">
          Все проекты Анфас
        </Link>
      </div>
    </nav>
  )
}
