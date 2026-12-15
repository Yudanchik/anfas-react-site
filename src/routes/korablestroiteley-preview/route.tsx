import {
  korablestroiteleyFacts as facts,
  korablestroiteleyStages,
  korablestroiteleyBudget,
  korablestroiteleyBudgetTotalKopecks,
  korablestroiteleyBudgetLabel,
  korablestroiteleyQuestions,
} from '@/entities/project/model/korablestroiteley-case.data'
import {
  korablestroiteleyCaseMeta,
  korablestroiteleyStructuredData,
} from '@/entities/project/model/korablestroiteley-case.seo'
import { PageWrapper } from '@/shared/ui/page-wrapper'
import { casePhotos, cover, stageMedia, toneCurves } from './photos'
import { CaseGallery } from '@/entities/project/ui/case-media/CaseGallery'
import base from '@/entities/project/ui/murinskiy-case-draft/MurinskiyCaseDraft.module.scss'
import skin from '../primorskiy-preview/PrimorskiyPreview.module.scss'
import styles from './KorablestroiteleyPreview.module.scss'

export function meta() {
  return korablestroiteleyCaseMeta(true, cover)
}

function PhotoTones() {
  return (
    <svg aria-hidden="true" width="0" height="0" className={styles.curves}>
      <defs>
        {Object.entries(toneCurves).map(([name, [red, green, blue]]) => (
          <filter id={`korablestroiteley-${name}`} key={name} colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="gamma" amplitude="1" exponent={red} offset="0" />
              <feFuncG type="gamma" amplitude="1" exponent={green} offset="0" />
              <feFuncB type="gamma" amplitude="1" exponent={blue} offset="0" />
            </feComponentTransfer>
          </filter>
        ))}
      </defs>
    </svg>
  )
}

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(korablestroiteleyStructuredData(casePhotos)),
        }}
      />
      <PhotoTones />
      <header className={`${skin.hero} ${styles.hero}`}>
        <PageWrapper>
          <div className={styles.opening}>
            <div>
              <p className={skin.eyebrow}>Санкт-Петербург · Василеостровский район</p>
              <h1>
                Капитальный ремонт квартиры <em>на Кораблестроителей, 19к2</em>
              </h1>
              <p className={skin.lead}>
                За 7 месяцев мы изменили планировку квартиры площадью 65 м², выровняли пол с
                перепадом до 17 см и перевели квартиру с газа на электричество.
              </p>
              <div className={base.heroActions}>
                <a className={base.heroContact} href="#work">
                  Смотреть этапы
                </a>
                <a className={base.heroLink} href="#budget">
                  Что входит в 6,15 млн ₽
                </a>
              </div>
            </div>
            <a href="#result" className={styles.cover}>
              <img
                src={cover.src}
                alt={cover.caption}
                width={cover.width}
                height={cover.height}
                fetchPriority="high"
                style={{ filter: `url(#${cover.filterId})` }}
              />
              <span>Результат ремонта ↓</span>
            </a>
          </div>
          <dl className={`${skin.facts} ${styles.facts}`}>
            <div>
              <dt>Площадь</dt>
              <dd>{facts.areaM2} м²</dd>
            </div>
            <div>
              <dt>Срок ремонта</dt>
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
        <aside className={styles.review}>
          Предпросмотр · {casePhotos.length} фото из общего альбома.{' '}
          <a href="#photo-selection">Список кадров с датами</a>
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
            <h2>Квартира в доме начала 1970-х</h2>
          </div>
          <div className={base.copy}>
            <p>
              На улице Кораблестроителей нам предстояло полностью переделать квартиру площадью 65
              м². Стены были неровными, а старое основание пола пришлось разобрать. От высоты нового
              пола зависели и дверные проёмы, и стыки покрытий в соседних помещениях.
            </p>
            <p>
              У заказчика уже были проект перепланировки и дизайн-проект сторонней организации.
              Команда «Анфас» выполнила ремонт от демонтажа до установки чистовой сантехники и
              освещения.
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
                <CaseGallery items={stageMedia[stage.id]} label={stage.title} contain portrait />
              </article>
            ))}
          </div>
        </section>
        <section className={base.section} id="engineering">
          <p className={skin.eyebrow}>Ключевые решения</p>
          <h2>Три решения для этой квартиры</h2>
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
          <div className={`${skin.stage} ${styles.result}`}>
            <div>
              <h2>Коридор и санузел</h2>
              <p>
                В коридоре свет идёт вдоль тёмных стеновых панелей. В санузле оттенок дерева
                повторяется за подвесным унитазом, а зону ванны выделяет зелёная плитка.
              </p>
              <p className={styles.detail}>
                Работы завершены. На части фотографий ещё видна защита, которую оставляли на время
                монтажа.
              </p>
            </div>
            <CaseGallery items={stageMedia.result} label="Коридор и санузел" contain portrait />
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
          <h2>Фотографии на странице</h2>
          <p>
            Здесь указаны имена файлов и даты публикации в общем альбоме. Чтобы проверить кадр,
            нажмите на имя файла. В галерее откроется нужный кадр. Нажмите на фото для увеличения.
          </p>
          <ol className={styles.photoRequests}>
            {Object.entries(stageMedia).flatMap(([stage, photos]) =>
              photos.map((photo, index) => (
                <li key={photo.file}>
                  <a
                    href={stage === 'result' ? '#result' : `#stage-${stage}`}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                      const section = document.getElementById(event.currentTarget.hash.slice(1))
                      const track = section?.querySelector<HTMLElement>('[data-gallery-track]')
                      if (track) track.scrollLeft = index * track.clientWidth
                    }}
                  >
                    <strong>{photo.file}</strong> · кадр {index + 1}
                  </a>
                  <span>{photo.albumGroup}</span>
                  <p>{photo.caption}</p>
                </li>
              )),
            )}
          </ol>
          <p>
            Подборку можно дополнить общими планами готовых комнат, снимком открытого электрощита,
            фотографией замера перепада и планами до и после перепланировки. Имя автора
            дизайн-проекта уточняется.
          </p>
          <details>
            <summary>Сведения о доме и точность формулировок</summary>
            <p>
              ЦИАН указывает 1972 год, OpenAddress — 1970 год в карточке и 1972 в подробных
              сведениях. До сверки с техническим паспортом используем период «начало 1970-х».
              Этажность, материал стен и серия в текст не включены из-за противоречий источников.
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
