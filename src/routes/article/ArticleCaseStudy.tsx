import { Link } from 'react-router'
import { grafikaBudget, grafikaBudgetLabel } from '@/entities/project/model/grafika-case.data'
import { murinskiyBudget, murinskiyBudgetLabel } from '@/entities/project/model/murinskiy-case.data'
import styles from './ArticleCaseStudy.module.scss'

export const budgetArticleSlug = 'smeta-na-remont-kvartiry-iz-chego-skladyvaetsya'
const fire = '/projects/2-murinskiy-37/'
const rent = '/projects/zhk-grafika/'

type Note = { title: string; text: string; href: string; link: string }
export const projectNotes: Partial<Record<string, Note>> = {
  'elektrika-v-kvartire-pri-remonte': {
    title: 'Как выглядит разводка до отделки',
    text: 'В квартире 59 м² на 2-м Муринском после пожара мы полностью заменили электрику. На фотографиях видны щит, кабельные трассы и коробки на потолке до закрытия конструкций.',
    href: fire + '#case-work',
    link: 'Посмотреть монтаж электрики',
  },
  'ventilyaciya-i-vytyazhka-v-kvartire-pri-remonte': {
    title: 'Приток воздуха и вытяжка в квартире 59 м²',
    text: 'На 2-м Муринском мы заменили окна и установили бризеры для притока воздуха. На кухне, в санузле и гардеробной предусмотрели вентиляцию со скрытыми вентиляторами.',
    href: fire + '#case-solutions',
    link: 'Изучить инженерные решения',
  },
  'shtukaturka-sten-pri-remonte': {
    title: 'Стены в старом фонде после пожара',
    text: 'В квартире на 2-м Муринском после демонтажа открылись старые кирпичные стены. Основные перегородки мы возвели из газобетона. В проекте можно сравнить состояние стен сразу после демонтажа и после штукатурки.',
    href: fire + '#case-work',
    link: 'Сравнить этапы подготовки стен',
  },
  'laminat-kvartsvinil-ili-parket': {
    title: 'Плитка и кварцвинил в квартире под аренду',
    text: 'В ЖК «Графика» у входа мы уложили плитку, а в жилых зонах — кварцвинил. Покрытия состыковали в одном уровне и герметизировали примыкание.',
    href: rent + '#grafika-solutions',
    link: 'Посмотреть отделку в ЖК «Графика»',
  },
  'kak-vybrat-santehniku-dlya-remonta': {
    title: 'Где разместить стиральную машину в квартире 29,2 м²',
    text: 'В ванной ЖК «Графика» стиральную машину поставили под столешницей. Для хранения предусмотрели нишу с подсвеченными полками.',
    href: rent + '#grafika-solutions',
    link: 'Посмотреть ванную и планировку',
  },
  'etapy-remonta-kvartiry-poryadok-rabot': {
    title: 'Как восстановили квартиру за восемь месяцев',
    text: 'На 2-м Муринском мы восстановили квартиру 59 м² после пожара. В проекте показаны демонтаж, возведение перегородок, штукатурка, стяжка и новая электрика. В общий срок вошли также меблировка и подготовка к проживанию.',
    href: fire + '#case-work',
    link: 'Пройти по этапам ремонта',
  },
  'plitka-v-vannoj-i-na-kuhne-pri-remonte': {
    title: 'Плитка и встроенное хранение в ванной',
    text: 'В квартире под аренду в Мурино мы облицевали ванную плиткой и сделали нишу с подсветкой для хранения. Под столешницей поместилась стиральная машина.',
    href: rent + '#grafika-solutions',
    link: 'Посмотреть ванную в ЖК «Графика»',
  },
}

const examples = [
  {
    title: '2-й Муринский, Петербург',
    description: 'Восстановление после пожара · 59 м² · 8 месяцев',
    budget: murinskiyBudget,
    total: murinskiyBudgetLabel,
    href: fire + '#case-budget',
    link: 'Фото и бюджет на Муринском',
  },
  {
    title: 'ЖК «Графика», Мурино',
    description: 'Ремонт под аренду · 29,2 м² · 7 месяцев · 2024 год',
    budget: grafikaBudget,
    total: grafikaBudgetLabel,
    href: rent + '#grafika-budget',
    link: 'Фото и бюджет в ЖК «Графика»',
  },
] as const
const rub = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })

export function ArticleCaseStudy({ slug }: { slug: string }) {
  const note = projectNotes[slug]
  if (note)
    return (
      <aside className={styles.example} aria-label="Пример из портфолио Анфас">
        <span className={styles.label}>Из практики «Анфас»</span>
        <h3>{note.title}</h3>
        <p>{note.text}</p>
        <Link to={note.href}>{note.link}</Link>
      </aside>
    )
  if (slug !== budgetArticleSlug) return null
  return (
    <aside className={styles.example} id="project-budgets" aria-labelledby="budgets-title">
      <span className={styles.label}>Два проекта «Анфас»</span>
      <h3 id="budgets-title">Сколько стоили работы и весь проект</h3>
      <p>
        В обоих проектах мы учли дизайн, ремонт, материалы и обстановку. Знак ≈ отмечает
        приблизительные суммы. Это расходы на конкретные объекты.
      </p>
      {examples.map((item) => (
        <div key={item.href} className={styles.budget}>
          <h4>{item.title}</h4>
          <p>{item.description}</p>
          <dl>
            {item.budget.map((row) => (
              <div key={row.title}>
                <dt>{row.title}</dt>
                <dd>
                  {row.estimated ? '≈ ' : ''}
                  {rub.format(row.amountRub)} ₽
                </dd>
              </div>
            ))}
            <div className={styles.total}>
              <dt>Общий бюджет</dt>
              <dd>{item.total}</dd>
            </div>
          </dl>
          <Link to={item.href}>{item.link}</Link>
        </div>
      ))}
      <p className={styles.tip}>
        На Муринском бытовая техника учтена вместе с чистовыми материалами, в «Графике» — с мебелью.
        При сравнении смет проверьте, где учтена каждая покупка.
      </p>
      <a className={styles.button} href="#article-consultation">
        Обсудить смету своей квартиры
      </a>
    </aside>
  )
}
