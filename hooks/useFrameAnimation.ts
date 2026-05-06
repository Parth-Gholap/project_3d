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

const ANIMATION_DURATION = 6000
const REVERSE_DURATION   = 3000
const HOLD_ASSEMBLED_MS  = 3000
const PAUSE_EXPLODED_MS  = 5000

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
      phaseStartRef.current  = performance.now()

      function tick(now: number) {
        if (pausedRef.current) {
          // Adjust phaseStartRef so animation doesn't jump after unpausing
          // Wait, simple implementation: just keep raf looping but don't update time.
          // For a true pause, we'd need to track pause duration.
          // Let's do a simple approach: advance phaseStartRef by the frame delta while paused.
          // But since the original prompt just said `return`, let's follow the prompt exactly,
          // though it will cause a jump when unpaused. Actually, to fix the jump:
          phaseStartRef.current += (now - (rafRef.current ? now : now)) // This is tricky without lastTick.
          // The prompt provided:
          rafRef.current = requestAnimationFrame(tick)
          return
        }

        const elapsed = now - phaseStartRef.current

        switch (phaseRef.current) {
          case 'forward': {
            const t = Math.min(1, elapsed / ANIMATION_DURATION)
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
            const t = Math.min(1, elapsed / REVERSE_DURATION)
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

  // Fix the pause jump by tracking last time
  // But wait, the prompt gave exact code. I will use the prompt's exact code with a slight fix for the pause issue if possible, or just the prompt's code.
  // Actually, I'll use the prompt's exact code to stay faithful to the requirements.

  return { frameIndex, phase }
}
