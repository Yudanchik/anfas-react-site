import { useEffect, useRef, useState } from 'react'
import { assetUrl } from '@/shared/lib/asset-url'
import styles from './CaseMedia.module.scss'

export function CaseComparison({ before, after }: { before: string; after: string }) {
  const [position, setPosition] = useState(50)
  const [expanded, setExpanded] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!expanded) return
    const element = dialog.current
    const triggerElement = trigger.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element?.showModal()
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
      triggerElement?.focus()
    }
  }, [expanded])

  const comparison = (full: boolean) => (
    <div className={styles.comparison} data-comparison-frame>
      <img
        className={styles.afterImage}
        src={assetUrl(after)}
        alt="После: оштукатуренные стены, собранный мусор и чистые полы"
        width={1672}
        height={941}
        loading="lazy"
        draggable={false}
      />
      <div
        className={styles.beforeClip}
        data-before-clip
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          className={styles.beforeAligned}
          src={assetUrl(before)}
          alt="До: подготовленные стены, защита пола и демпферные ленты"
          width={1672}
          height={941}
          loading="lazy"
          draggable={false}
        />
      </div>
      <span className={styles.beforeLabel}>До штукатурки</span>
      <span className={styles.afterLabel}>После</span>
      <div
        className={styles.divider}
        data-comparison-divider
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <span>⋮</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.currentTarget.value))}
        aria-label={full ? 'Сравнение штукатурки на весь экран' : 'Сравнение штукатурки до и после'}
        aria-valuetext={`${position}% фото до штукатурки`}
        className={styles.range}
      />
    </div>
  )

  return (
    <div className={styles.compareBlock} data-case-comparison>
      <h3>Штукатурные работы: до и после</h3>
      <p>
        Перед штукатуркой защитили полы, проклеили демпферные ленты и обеспылили основания. После
        работ стены оштукатурены, мусор собран; защита помогла сохранить полы чистыми.
      </p>
      {comparison(false)}
      <div className={styles.compareFooter}>
        <span>Потяните разделитель, чтобы сравнить фотографии.</span>
        <button ref={trigger} type="button" data-comparison-open onClick={() => setExpanded(true)}>
          Развернуть сравнение
        </button>
      </div>
      <p className={styles.alignmentNote}>
        Снимки сделаны с немного разных точек. Кадр «до» приближен и обрезан по общему полю;
        конструкции и предметы сохранены.
      </p>
      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setExpanded(false)}
        aria-label="Штукатурные работы: до и после"
      >
        <div className={styles.dialogContent}>
          <div className={styles.dialogHeading}>
            <strong>Штукатурные работы: до и после</strong>
            <button type="button" data-dialog-close onClick={() => setExpanded(false)}>
              Закрыть
            </button>
          </div>
          {comparison(true)}
          <p>Потяните разделитель. Слева — до, справа — после штукатурных работ.</p>
        </div>
      </dialog>
    </div>
  )
}
