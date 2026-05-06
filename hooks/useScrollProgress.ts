'use client'
import { useState, useEffect, useRef } from 'react'

/**
 * Returns scroll progress 0–1 scoped to a specific container element.
 * Pass a ref to the scroll container (heroScroll div).
 */
export function useScrollProgress(
  containerRef: React.RefObject<HTMLDivElement | null>
): number {
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const handler = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null
        if (!containerRef.current) return
        const { top, height } = containerRef.current.getBoundingClientRect()
        const scrollable = height - window.innerHeight
        const scrolled   = -top
        setProgress(Math.max(0, Math.min(1, scrolled / scrollable)))
      })
    }

    window.addEventListener('scroll', handler, { passive: true })
    // Initialize progress on mount
    handler()
    return () => {
      window.removeEventListener('scroll', handler)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [containerRef])

  return progress
}
