import {
  primorskiyBudget,
  primorskiyBudgetLabel,
  primorskiyBudgetTotalKopecks,
  primorskiyStages,
  primorskiyPreparationPhotos,
  primorskiyPlasterPhotos,
  primorskiyPlans,
  primorskiyEngineeringPhotos,
  primorskiyFloorPreparationPhotos,
  primorskiyPlasterComparison,
} from '@/entities/project/model/primorskiy-case.data'
import { CaseGallery } from '@/entities/project/ui/case-media/CaseGallery'
import { CaseComparison } from '@/entities/project/ui/case-media/CaseComparison'
import { PageWrapper } from '@/shared/ui/page-wrapper'
import base from '@/entities/project/ui/murinskiy-case-draft/MurinskiyCaseDraft.module.scss'
import styles from './PrimorskiyPreview.module.scss'

export function meta() {
  return [
    { title: 'ЖК «Приморский Квартал» — черновик проекта | Анфас' },
    { name: 'robots', content: 'noindex, nofollow' },
    {
      name: 'description',
      content:
        'Ремонт квартиры 100 м² под ключ в ЖК «Приморский Квартал». 12 месяцев: от полного демонтажа до декоративной отделки и финишной покраски после монтажа мебели.',
    },
  ]
}

const roubles = (kopecks: number) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 2,
  }).format(kopecks / 100)

function MediaSlot({ title, children }: { title: string; children: string }) {
  return (
    <aside className={styles.mediaSlot}>
      <span>Материал для страницы</span>
      <h3>{title}</h3>
      <p>{children}</p>
    </aside>
  )
}

export default function PrimorskiyPreview() {
  return (
    <main className={`${base.case} ${styles.page}`}>
      <header className={styles.hero}>
        <PageWrapper>
          <p className={styles.eyebrow}>Санкт-Петербург · ЖК «Приморский Квартал»</p>
          <h1>
            От полного демонтажа
            <br />
            до <em>готового интерьера</em>
          </h1>
          <p className={styles.lead}>
            Квартира 100 м² под ключ: новая геометрия стен, инженерные системы, французская ёлка и
            многослойная декоративная отделка.
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Площадь</dt>
              <dd>100 м²</dd>
            </div>
            <div>
              <dt>Реализация под ключ</dt>
              <dd>12 месяцев</dd>
            </div>
            <div>
              <dt>Работы, материалы и мебель</dt>
              <dd>{primorskiyBudgetLabel}</dd>
            </div>
          </dl>
        </PageWrapper>
      </header>
      <PageWrapper>
        <aside className={base.notice}>
          <strong>Черновик для согласования</strong>
          <p>
            Добавлены планировка, расстановка мебели, 3D и 21 фотография подготовки, штукатурки, инженерных работ и подготовки пола.
            Другие этапы и готовый интерьер дополняются по мере получения материалов. Дополнительные
            расходы 32 137,50 ₽ пока исключены по вашему указанию. Страница доступна только в сборке
            предпросмотра.
          </p>
        </aside>
        <nav className={base.contents} aria-label="Содержание проекта">
          <a href="#task">Задача</a>
          <a href="#plans">Планировка и 3D</a>
          <a href="#work">Этапы работ</a>
          <a href="#result">Результат</a>
          <a href="#budget">Срок и бюджет</a>
        </nav>
        <section className={base.split} id="task">
          <div>
            <p className={styles.eyebrow}>О проекте</p>
            <h2>
              Цельный интерьер
              <br />с вниманием к деталям
            </h2>
          </div>
          <div className={base.copy}>
            <p>
              В квартире в ЖК «Приморский Квартал» выполнили полный ремонт под ключ. Работы охватили
              демонтаж, подготовку оснований, новые перегородки, электрику, сантехнику и чистовую
              отделку.
            </p>
            <p>
              Особая часть проекта — работа с декором: молдинги и карнизы, гипсовая лепнина, панно и
              текстурные обои. Завершающую покраску выполняли уже после монтажа мебели, прорабатывая
              мелкие детали и примыкания.
            </p>
          </div>
        </section>
        <section className={base.section} id="plans">
          <p className={styles.eyebrow}>Пространство</p>
          <h2>Планировка, мебель и объём</h2>
          <CaseGallery items={primorskiyPlans} label="Планировка и 3D" contain />
          <p className={base.budgetNote}>
            Дизайн-проект: Наталия Ставратий. Из листов убраны внешние рамки, штампы и служебные
            поля. 3D-визуализация показана отдельно от фотографий реализации.
          </p>
        </section>
        <section className={base.section} id="work">
          <p className={styles.eyebrow}>Ход реализации</p>
          <h2>От основания к финишным деталям</h2>
          <div className={styles.stages}>
            {primorskiyStages.map((stage, index) => (
              <article className={styles.stage} key={stage.title}>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                </div>
                {index === 0 ? (
                  <CaseGallery items={primorskiyPreparationPhotos} label="Демонтаж и подготовка" />
                ) : index === 1 ? (
                  <CaseGallery items={primorskiyPlasterPhotos} label="Штукатурные работы" />
                ) : index === 2 ? (
                  <CaseGallery items={primorskiyEngineeringPhotos} label="Перегородки и инженерные системы" />
                ) : index === 3 ? (
                  <CaseGallery items={primorskiyFloorPreparationPhotos} label="Подготовка пола" contain portrait />
                ) : (
                  <MediaSlot title="Фотографии этапа">{stage.mediaBrief}</MediaSlot>
                )}
                {index === 1 ? <CaseComparison {...primorskiyPlasterComparison} /> : null}
              </article>
            ))}
          </div>
        </section>
        <section className={base.section} id="result">
          <p className={styles.eyebrow}>Готовая квартира</p>
          <h2>
            Разные фактуры.
            <br />
            Единый характер.
          </h2>
          <p className={base.intro}>
            Рисунок пола, рельеф лепнины, панно и текстурные обои собрали в единую композицию.
            Многочисленные детали отделки поддерживают общий характер интерьера.
          </p>
          <div className={styles.mediaGrid}>
            <MediaSlot title="Общие планы интерьера">
              Фотографии готовых помещений. По ним выберем обложку страницы.
            </MediaSlot>
            <MediaSlot title="Декор крупным планом">
              Молдинги, карнизы, лепнина, панно и текстурные обои.
            </MediaSlot>
            <MediaSlot title="Точность исполнения">
              Укладка французской ёлкой, простенки и примыкания отделки к мебели.
            </MediaSlot>
          </div>
        </section>
        <section className={base.section} id="budget">
          <p className={styles.eyebrow}>Сроки и стоимость</p>
          <h2>
            12 месяцев.
            <br />
            Полностью под ключ.
          </h2>
          <p className={base.intro}>
            Бюджет квартиры 100 м² с разделением на работы, материалы и мебель. Чистовые материалы и
            мебель указаны приблизительно.
          </p>
          <div className={base.budget}>
            <table>
              <caption>Бюджет по выбранным категориям</caption>
              <thead>
                <tr>
                  <th scope="col">Раздел</th>
                  <th scope="col">Сумма</th>
                  <th scope="col">Точность</th>
                </tr>
              </thead>
              <tbody>
                {primorskiyBudget.map((row) => (
                  <tr key={row.title}>
                    <th scope="row">{row.title}</th>
                    <td>
                      {row.estimated ? '≈ ' : ''}
                      {roubles(row.amountKopecks)}
                      <span className={base.mobileBudgetStatus}>
                        {row.estimated ? 'Приблизительно' : 'По учёту проекта'}
                      </span>
                    </td>
                    <td>{row.estimated ? 'Приблизительная оценка' : 'По учёту проекта'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Итого по указанному составу</th>
                  <td colSpan={2}>{primorskiyBudgetLabel}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className={base.budgetNote}>
            Итог округлён, поскольку две категории оценочные. Это бюджет конкретного проекта;
            стоимость ремонта другой квартиры рассчитывается отдельно.
          </p>
          <details className={styles.editorial}>
            <summary>Примечания к бюджету для согласования</summary>
            <p>
              Арифметическая сумма шести строк: {roubles(primorskiyBudgetTotalKopecks)}. Четыре
              категории сверены с клиентскими суммами 101; вывоз мусора и грузоподъёмные работы
              объединены. Сумма чистовых материалов в 101 отражена частично и заменена общей оценкой
              1,9 млн ₽, а не прибавлена к ней. Мебель — оценка 2 млн ₽.
            </p>
            <p>
              Вне текущего итога: дополнительные работы 1 162 ₽, доработки и две записи по 1 ₽ — 30
              002 ₽, печать проекта — 973,50 ₽. Распределение уточняется. Расходы на дизайн и
              технику отдельно не заявлены.
            </p>
          </details>
        </section>
        <section className={styles.next}>
          <h2>Обсудим вашу квартиру?</h2>
          <p>
            Расскажите о площади, состоянии квартиры и пожеланиях к интерьеру — определим состав
            работ и подход к реализации.
          </p>
          <a href="/contacts/">Связаться с «Анфас»</a>
        </section>
      </PageWrapper>
    </main>
  )
}
