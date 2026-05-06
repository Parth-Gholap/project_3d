'use client'
import { useEffect, useRef, useState, useCallback } from 'react'

type Phase = 'forward' | 'hold-assembled' | 'reverse' | 'pause-exploded'

interface Options {
  frameCount:     number
  loaded:         boolean
  paused:         boolean
  entranceDelay?: number
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

const ANIMATION_DURATION = 8000
const REVERSE_DURATION   = 5000
const HOLD_ASSEMBLED_MS  = 1500
const PAUSE_EXPLODED_MS  = 2000

export function useFrameAnimation({
  frameCount,
  loaded,
  paused,
  entranceDelay = 800,
}: Options): { frameIndex: number; phase: Phase } {
  const [frameIndex, setFrameIndex] = useState(0)
  const [phase, setPhase]           = useState<Phase>('forward')

  const pausedRef       = useRef(false)
  const phaseRef        = useRef<Phase>('forward')
  const phaseStartRef   = useRef(0)
  const rafRef          = useRef<number | null>(null)
  const hasStartedRef   = useRef(false)

  // Keep pausedRef in sync
  useEffect(() => { pausedRef.current = paused }, [paused])

  const computeIndex = useCallback(
    (progress: number) =>
      Math.min(frameCount - 1, Math.max(0, Math.floor(progress * (frameCount - 1)))),
    [frameCount]
  )

  useEffect(() => {
    if (!loaded || hasStartedRef.current) return

    const timer = setTimeout(() => {
      hasStartedRef.current  = true
      phaseRef.current       = 'forward'
      
      let lastTick = performance.now()
      phaseStartRef.current = lastTick

      function tick() {
        const now = performance.now()
        const delta = now - lastTick
        lastTick = now

        if (pausedRef.current) {
          // Advance the start time by the delta so elapsed time doesn't grow while paused
          phaseStartRef.current += delta
          rafRef.current = requestAnimationFrame(tick)
          return
        }

        const elapsed = now - phaseStartRef.current

        switch (phaseRef.current) {
          case 'forward': {
            const t = Math.min(1, Math.max(0, elapsed / ANIMATION_DURATION))
            setFrameIndex(computeIndex(easeInOutCubic(t)))
            if (t >= 1) {
              phaseRef.current     = 'hold-assembled'
              phaseStartRef.current = now
              setPhase('hold-assembled')
            }
            break
          }
          case 'hold-assembled': {
            setFrameIndex(frameCount - 1)
            if (elapsed >= HOLD_ASSEMBLED_MS) {
              phaseRef.current      = 'reverse'
              phaseStartRef.current = now
              setPhase('reverse')
            }
            break
          }
          case 'reverse': {
            const t = Math.min(1, Math.max(0, elapsed / REVERSE_DURATION))
            setFrameIndex(computeIndex(1 - easeInOutCubic(t)))
            if (t >= 1) {
              phaseRef.current      = 'pause-exploded'
              phaseStartRef.current = now
              setPhase('pause-exploded')
            }
            break
          }
          case 'pause-exploded': {
            setFrameIndex(0)
            if (elapsed >= PAUSE_EXPLODED_MS) {
              phaseRef.current      = 'forward'
              phaseStartRef.current = now
              setPhase('forward')
            }
            break
          }
        }

        rafRef.current = requestAnimationFrame(tick)
      }

      rafRef.current = requestAnimationFrame(tick)
    }, entranceDelay)

    return () => {
      clearTimeout(timer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [loaded, frameCount, entranceDelay, computeIndex])

  return { frameIndex, phase }
}
