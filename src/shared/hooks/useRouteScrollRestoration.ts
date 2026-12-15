import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function useRouteScrollRestoration() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const savedPositionsRef = useRef<Map<string, number>>(new Map())
  const hydratedPathRef = useRef<string | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.history.scrollRestoration) {
      return
    }

    const previousValue = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousValue
    }
  }, [])

  // Capture before the next page's layout effect moves the viewport.
  useIsomorphicLayoutEffect(() => {
    const savedPositions = savedPositionsRef.current

    return () => {
      if (typeof window === 'undefined') {
        return
      }

      savedPositions.set(location.pathname, window.scrollY)
    }
  }, [location.pathname])

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const previousPath = hydratedPathRef.current
    hydratedPathRef.current = location.pathname
    const saved = savedPositionsRef.current.get(location.pathname)
    if (navigationType === 'POP' && saved !== undefined && previousPath !== location.pathname) {
      window.scrollTo({ top: saved, left: 0, behavior: 'instant' })
      return
    }

    // React Router renders another document's content without a native fragment jump.
    // Wait for that route's styles and layout before resolving the target position.
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        const frame = window.requestAnimationFrame(() => {
          target.scrollIntoView({ block: 'start', behavior: 'instant' })
        })
        return () => window.cancelAnimationFrame(frame)
      }
    }

    if (previousPath !== null && previousPath !== location.pathname) window.scrollTo(0, 0)
  }, [location.pathname, location.hash, navigationType])
}
