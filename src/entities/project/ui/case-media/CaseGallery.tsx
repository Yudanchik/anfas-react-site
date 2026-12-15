import { useEffect, useRef, useState, type RefObject, type UIEvent } from 'react'
import { assetUrl } from '@/shared/lib/asset-url'
import styles from './CaseMedia.module.scss'

export type CaseMedia = {
  src: string
  caption: string
  width?: number
  height?: number
  filterId?: string
}

export function CaseGallery({
  items,
  label,
  contain = false,
  portrait = false,
}: {
  items: readonly CaseMedia[]
  label: string
  contain?: boolean
  portrait?: boolean
}) {
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const activeRef = useRef(0)
  const track = useRef<HTMLDivElement>(null)
  const largeTrack = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const activate = (index: number) => {
    activeRef.current = index
    setActive(index)
  }

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      for (const element of [track.current, largeTrack.current]) {
        if (element?.clientWidth) element.scrollLeft = activeRef.current * element.clientWidth
      }
    })
    if (track.current) observer.observe(track.current)
    if (largeTrack.current) observer.observe(largeTrack.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!expanded) return
    const element = dialog.current
    const pageTrack = track.current
    const triggerElement = trigger.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element?.showModal()
    const frame = requestAnimationFrame(() => {
      if (largeTrack.current)
        largeTrack.current.scrollLeft = activeRef.current * largeTrack.current.clientWidth
    })
    return () => {
      cancelAnimationFrame(frame)
      element?.close()
      document.body.style.overflow = previousOverflow
      if (pageTrack) {
        pageTrack.scrollLeft = activeRef.current * pageTrack.clientWidth
        const current = pageTrack.querySelector<HTMLButtonElement>(
          `[data-gallery-open="${activeRef.current}"]`,
        )
        const focusTarget = current ?? triggerElement
        focusTarget?.focus({ preventScroll: true })
      }
    }
  }, [expanded])

  const scroll = (event: UIEvent<HTMLDivElement>) => {
    const element = event.currentTarget
    if (element !== (expanded ? largeTrack.current : track.current) || !element.clientWidth) return
    const index = Math.round(element.scrollLeft / element.clientWidth)
    activate(Math.max(0, Math.min(items.length - 1, index)))
  }
  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(items.length - 1, index))
    const element = expanded ? largeTrack.current : track.current
    element?.scrollTo({
      left: next * element.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }
  const slides = (ref: RefObject<HTMLDivElement | null>, full: boolean) => (
    <div
      ref={ref}
      className={styles.track}
      onScroll={scroll}
      role="region"
      aria-label={`${label}: листаемая галерея`}
      data-gallery-track
    >
      {items.map((item, index) => (
        <div className={styles.slide} key={item.src}>
          {full ? (
            <img
              src={assetUrl(item.src)}
              alt={item.caption}
              loading="lazy"
              style={item.filterId ? { filter: `url(#${item.filterId})` } : undefined}
              className={styles.contain}
              draggable={false}
            />
          ) : (
            <button
              type="button"
              className={styles.photoButton}
              data-gallery-open={index}
              aria-label={`Открыть фото ${index + 1}: ${item.caption}`}
              onClick={(event) => {
                trigger.current = event.currentTarget
                activate(index)
                setExpanded(true)
              }}
            >
              <img
                src={assetUrl(item.src)}
                alt={item.caption}
                style={item.filterId ? { filter: `url(#${item.filterId})` } : undefined}
                className={contain ? styles.contain : ''}
                loading="lazy"
                width={item.width ?? 1672}
                height={item.height ?? 941}
                draggable={false}
              />
              <span className={styles.zoom}>Увеличить</span>
            </button>
          )}
        </div>
      ))}
    </div>
  )
  const controls = () => (
    <div className={styles.controls}>
      <button
        type="button"
        data-gallery-step={-1}
        onClick={() => goTo(active - 1)}
        disabled={active === 0}
        aria-label={`${label}: предыдущее фото`}
      >
        Назад
      </button>
      <div className={styles.dots} role="group" aria-label={`${label}: выбор фотографии`}>
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            data-gallery-dot={index}
            onClick={() => goTo(index)}
            aria-label={`${label}: фото ${index + 1} из ${items.length}`}
            aria-current={index === active ? 'true' : undefined}
          >
            <span />
          </button>
        ))}
      </div>
      <button
        type="button"
        data-gallery-step={1}
        onClick={() => goTo(active + 1)}
        disabled={active === items.length - 1}
        aria-label={`${label}: следующее фото`}
      >
        Дальше
      </button>
    </div>
  )

  return (
    <figure
      className={styles.gallery}
      data-case-gallery={label}
      data-gallery-portrait={portrait || undefined}
    >
      {slides(track, false)}
      {controls()}
      <figcaption className={styles.caption} data-gallery-caption aria-live="polite">
        {active + 1} / {items.length} · {items[active]?.caption}
      </figcaption>
      <dialog
        ref={dialog}
        className={styles.dialog}
        onClose={() => setExpanded(false)}
        aria-label={label}
      >
        <div className={styles.dialogContent}>
          <div className={styles.dialogHeading}>
            <strong>{label}</strong>
            <button type="button" data-dialog-close onClick={() => setExpanded(false)}>
              Закрыть
            </button>
          </div>
          {slides(largeTrack, true)}
          {controls()}
          <p className={styles.caption} data-gallery-caption>
            {active + 1} / {items.length} · {items[active]?.caption}
          </p>
        </div>
      </dialog>
    </figure>
  )
}
