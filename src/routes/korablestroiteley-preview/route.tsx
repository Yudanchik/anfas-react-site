import {
  korablestroiteleyFacts as facts,
  korablestroiteleyStages,
  korablestroiteleyBudget,
  korablestroiteleyBudgetTotalKopecks,
  korablestroiteleyBudgetLabel,
  korablestroiteleyQuestions,
  type KorablestroiteleyPhotoRequest,
} from '@/entities/project/model/korablestroiteley-case.data'
import {
  korablestroiteleyCaseMeta,
  korablestroiteleyStructuredData,
} from '@/entities/project/model/korablestroiteley-case.seo'
import { PageWrapper } from '@/shared/ui/page-wrapper'
import { CaseGallery, type CaseMedia } from '@/entities/project/ui/case-media/CaseGallery'
import base from '@/entities/project/ui/murinskiy-case-draft/MurinskiyCaseDraft.module.scss'
import skin from '../primorskiy-preview/PrimorskiyPreview.module.scss'
import styles from './KorablestroiteleyPreview.module.scss'

export function meta() {
  return korablestroiteleyCaseMeta(true)
}

// Original photos will replace the review slots without changing the page layout.
const stageMedia: Readonly<Record<string, readonly CaseMedia[]>> = {}
const roubles = (kopecks: number) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 2,
  }).format(kopecks / 100)

export default function KorablestroiteleyPreview() {
  return (
    <main
      className={`${base.case} ${skin.page} ${styles.page}`}
      data-project-case="korablestroiteley-19-2"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(korablestroiteleyStructuredData) }}
      />
      <header className={skin.hero}>
        <PageWrapper>
          <p className={skin.eyebrow}>Санкт-Петербург · Кораблестроителей, 19к2</p>
          <h1>
            Капитальный ремонт квартиры
            <br />
            <em>со сложными основаниями</em>
          </h1>
          <p className={skin.lead}>
            Перепады пола до 17 см, неровные стены и полная замена инженерных систем. Квартира 65 м²
            прошла путь от демонтажа до готовой отделки за 7 месяцев работ.
          </p>
          <dl className={`${skin.facts} ${styles.facts}`}>
            <div>
              <dt>Площадь</dt>
              <dd>{facts.areaM2} м²</dd>
            </div>
            <div>
              <dt>Продолжительность работ</dt>
              <dd>{facts.durationMonths} месяцев</dd>
            </div>
            <div>
              <dt>Перепад исходного пола</dt>
              <dd>до {facts.floorDifferenceCm} см</dd>
            </div>
            <div>
              <dt>Новое электроснабжение</dt>
              <dd>{facts.electricAfterKw} кВт · 3 фазы</dd>
            </div>
          </dl>
        </PageWrapper>
      </header>
      <PageWrapper>
        <aside className={base.notice}>
          <strong>Кейс подготовлен для согласования</strong>
          <p>
            Работы на объекте завершены. Текст и бюджет собраны по вашему описанию и учёту 101. В
            альбоме предварительно отобраны фотографии этапов; ждём оригиналы для обработки и
            размещения. <a href="#photo-selection">Посмотреть список кадров</a>.
          </p>
        </aside>
        <nav className={base.contents} aria-label="Содержание проекта">
          <a href="#task">Исходная задача</a>
          <a href="#work">История ремонта</a>
          <a href="#engineering">Инженерные решения</a>
          <a href="#result">Результат</a>
          <a href="#budget">Состав бюджета</a>
          <a href="#questions">Вопросы о проекте</a>
        </nav>
        <section className={base.split} id="task">
          <div>
            <p className={skin.eyebrow}>Исходная квартира</p>
            <h2>
              Сначала основания.
              <br />
              Потом интерьер.
            </h2>
          </div>
          <div className={base.copy}>
            <p>
              Это квартира во вторичном жилом фонде Василеостровского района. Дом на улице
              Кораблестроителей, 19, корпус 2 относится к началу 1970-х. Главные сложности ремонта —
              неудовлетворительное состояние оснований пола и стен, неровная геометрия и перепады
              пола до 17 см.
            </p>
            <p>
              Задача охватывала весь путь: полный демонтаж, подготовку оснований, новую стяжку,
              перегородки, потолки, электрику, сантехнику и чистовую отделку. Планировочные решения
              задавал проект перепланировки; интерьер — дизайн-проект сторонней организации.
            </p>
            <p>
              Роль «Анфас» — реализация ремонта. Авторство стороннего дизайн-проекта сохраняется.
            </p>
          </div>
        </section>
        <section className={base.section} id="work">
          <p className={skin.eyebrow}>История реализации</p>
          <h2>Как менялась квартира</h2>
          <div className={skin.stages}>
            {korablestroiteleyStages.map((stage) => (
              <article className={skin.stage} key={stage.id} id={`stage-${stage.id}`}>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.text}</p>
                  {'detail' in stage ? <p className={styles.detail}>{stage.detail}</p> : null}
                </div>
                {stageMedia[stage.id]?.length ? (
                  <CaseGallery items={stageMedia[stage.id]} label={stage.title} contain />
                ) : (
                  <aside className={styles.photoSlot} aria-label={`Фотографии: ${stage.title}`}>
                    <span>Фотографии этапа</span>
                    <strong>{stage.photos[0].use}</strong>
                  </aside>
                )}
              </article>
            ))}
          </div>
        </section>
        <section className={base.section} id="engineering">
          <p className={skin.eyebrow}>Ключевые решения</p>
          <h2>
            Основания и инженерия
            <br />
            определили весь ремонт
          </h2>
          <div className={styles.solutions}>
            <article>
              <span>до 17 см</span>
              <h3>Перепад исходного пола</h3>
              <p>
                Подготовили основание, выполнили звукоизоляцию, полусухую стяжку и последующее
                выравнивание. После этого перешли к напольному покрытию.
              </p>
            </article>
            <article>
              <span>3 → 15 кВт</span>
              <h3>Новая электрическая мощность</h3>
              <p>
                Трёхфазное питание, новые кабельные линии и распределительный щит. Квартира перешла
                на использование электричества вместо газа.
              </p>
            </article>
            <article>
              <span>До обшивки</span>
              <h3>Фиксация скрытых труб</h3>
              <p>
                Трассы водоснабжения в перегородках сфотографировали с рулеткой. Эти привязки
                помогают учитывать коммуникации при последующем монтаже.
              </p>
            </article>
          </div>
        </section>
        <section className={base.section} id="result">
          <p className={skin.eyebrow}>Результат</p>
          <h2>
            Новая основа
            <br />
            для повседневной жизни
          </h2>
          <p className={base.intro}>
            За 7 месяцев работ квартира 65 м² получила новые основания, перегородки, потолки и
            инженерные системы. Ремонт завершён по стороннему дизайн-проекту. Качество реализации
            здесь раскрывают и готовый интерьер, и фотографии скрытых этапов.
          </p>
          <div className={styles.resultSlot}>
            <h3>Общие планы готовой квартиры</h3>
            <p>
              Для обложки и итоговой галереи нужны чистые общие планы кухни-гостиной и жилых комнат,
              санузел и коридор. Выберем их из оригиналов этого объекта.
            </p>
          </div>
        </section>
        <section className={base.section} id="budget">
          <p className={skin.eyebrow}>Стоимость реализации</p>
          <h2>
            {korablestroiteleyBudgetLabel}
            <br />
            по указанному составу
          </h2>
          <p className={base.intro}>
            Работы, черновые материалы и сопутствующие расходы квартиры 65 м². Чистовые материалы,
            мебель и техника приобретались заказчиком и в эту сумму не входят.
          </p>
          <div className={base.budget}>
            <table>
              <caption>Стоимость по учёту проекта на 9 декабря 2026 года</caption>
              <thead>
                <tr>
                  <th scope="col">Раздел</th>
                  <th scope="col">Сумма</th>
                </tr>
              </thead>
              <tbody>
                {korablestroiteleyBudget.map((row) => (
                  <tr key={row.title}>
                    <th scope="row">{row.title}</th>
                    <td>{roubles(row.amountKopecks)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row">Итого по указанному составу</th>
                  <td>{roubles(korablestroiteleyBudgetTotalKopecks)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className={base.budgetNote}>
            Это стоимость конкретного проекта. Для другой квартиры состав и бюджет определяются
            после обследования. Покупки заказчика и стоимость стороннего дизайн-проекта отдельно не
            оценивались.
          </p>
        </section>
        <section className={base.section} id="questions">
          <p className={skin.eyebrow}>Детали кейса</p>
          <h2>Вопросы о ремонте</h2>
          <div className={styles.questions}>
            {korablestroiteleyQuestions.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={`${base.section} ${styles.editorial}`} id="photo-selection">
          <p className={skin.eyebrow}>Для согласования материалов</p>
          <h2>Какие оригиналы прислать</h2>
          <p>
            Ниже — предварительный отбор по общему альбому. Дата обозначает группу публикации в
            альбоме, а не срок выполнения этапа. После получения файлов кадры будут обработаны в
            одном стиле и собраны в одинаковые галереи со свайпом, точками и увеличением.
          </p>
          <ol className={styles.photoRequests}>
            {korablestroiteleyStages
              .flatMap<KorablestroiteleyPhotoRequest>((stage) => stage.photos)
              .map((photo) => (
                <li key={photo.file}>
                  <strong>{photo.file}</strong>
                  <span>{photo.albumGroup}</span>
                  <p>{photo.use}</p>
                </li>
              ))}
          </ol>
          <p>
            Дополнительно: общий вид квартиры до демонтажа, замер перепада пола, процесс штукатурки,
            2–3 общих плана готовых жилых комнат и планы до/после. Для блока про отказ от газа и 15
            кВт пригодятся подтверждения с закрытыми личными данными. Имя автора дизайн-проекта
            добавим после уточнения.
          </p>
          <details>
            <summary>Сведения о доме и точность формулировок</summary>
            <p>
              Справочники расходятся: ЦИАН указывает 1972 год, OpenAddress — 1970 год в карточке и
              1972 в подробных сведениях. До сверки с техническим паспортом используем период
              «начало 1970-х». Этажность, материал стен и серия в текст не включены из-за
              противоречий источников.
            </p>
            <p>
              <a
                href="https://spb.cian.ru/dom/sankt-peterburg-ulica-korablestroiteley-dom-19k2-97310/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Карточка дома на ЦИАН
              </a>
              {' · '}
              <a
                href="https://openaddress.ru/houses/6bb377c4-e94c-4270-868b-14c41edf56f3"
                target="_blank"
                rel="noopener noreferrer"
              >
                Карточка OpenAddress
              </a>
            </p>
          </details>
        </section>
        <section className={skin.next}>
          <h2>Планируете капитальный ремонт?</h2>
          <p>
            Расскажите о состоянии квартиры, перепланировке и инженерных задачах. Обсудим
            обследование оснований, состав работ и подход к реализации.
          </p>
          <a href="/contacts/">Обсудить квартиру с «Анфас»</a>
        </section>
      </PageWrapper>
    </main>
  )
}
