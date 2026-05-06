'use client'
import { useRef, useEffect, useState, useCallback } from 'react'
import LoadingScreen from './LoadingScreen'
import ScrollOverlay from './ScrollOverlay'
import { useFrameAnimation } from '../hooks/useFrameAnimation'

const FRAME_COUNT  = 202
const FRAME_PREFIX = '/frames/frame-'
const FRAME_EXT    = '.png'

function padNum(n: number, digits = 3) {
  return String(n).padStart(digits, '0')
}

export default function HeroCanvas() {
  const canvasRef      = useRef<HTMLCanvasElement>(null)
  const [frames, setFrames] = useState<HTMLImageElement[]>([])
  const lastDrawnRef   = useRef<number>(-1)

  const [loaded, setLoaded]   = useState(false)
  const [started, setStarted] = useState(false)

  // Playback controls state
  const [paused, setPaused] = useState(false)
  const [showControls, setShowControls] = useState(false)
  const controlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const { frameIndex, phase } = useFrameAnimation({
    frameCount: FRAME_COUNT,
    loaded: started, // start animation only after loader is fully gone
    paused,
  })

  // Calculate animProgress for ScrollOverlay
  const animProgress: number = (() => {
    if (phase === 'forward')        return frameIndex / (FRAME_COUNT - 1)
    if (phase === 'hold-assembled') return 1
    if (phase === 'reverse')        return 1 - (frameIndex / (FRAME_COUNT - 1))
    return 0  // pause-exploded
  })()

  // ── Draw a single frame
  const drawFrame = useCallback((idx: number) => {
    const canvas = canvasRef.current
    if (!canvas || frames.length === 0) return
    
    const img = frames[idx]
    if (!img) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Ensure canvas internal size matches displayed size for sharp rendering
    const dpr = window.devicePixelRatio || 1
    const W = window.innerWidth
    const H = window.innerHeight
    
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr
      canvas.height = H * dpr
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
    }

    // Theme-aware canvas fill
    const isDark = document.documentElement.classList.contains('dark')
    ctx.fillStyle = isDark ? '#0a0a0a' : '#F7F3EE'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    if (!img.complete || img.naturalWidth === 0) return

    // Calculate scaling to fill screen (cover fit)
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
    const sw = img.naturalWidth * scale
    const sh = img.naturalHeight * scale
    const dx = (canvas.width - sw) / 2
    const dy = (canvas.height - sh) / 2

    ctx.drawImage(img, dx, dy, sw, sh)
  }, [frames])

  // Draw on every frameIndex change
  useEffect(() => {
    if (!started) return
    if (frameIndex !== lastDrawnRef.current) {
      drawFrame(frameIndex)
      lastDrawnRef.current = frameIndex
    }
  }, [frameIndex, started, drawFrame])

  // ── Preload all frames
  useEffect(() => {
    const imgs: HTMLImageElement[] = []
    
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image()
      img.src = FRAME_PREFIX + padNum(i) + FRAME_EXT
      imgs.push(img)
    }
    setFrames(imgs)
  }, [])

  const handleLoadComplete = useCallback(() => {
    setLoaded(true)
    // Draw first frame immediately
    drawFrame(0)
    lastDrawnRef.current = 0
    // Small delay for smooth transition from loader
    setTimeout(() => setStarted(true), 100)
  }, [drawFrame])

  return (
    <>
      {/* Loading screen */}
      {!started && (
        <LoadingScreen
          frames={frames}
          frameCount={FRAME_COUNT}
          onComplete={handleLoadComplete}
        />
      )}

      {/* Hero container */}
      <div className="relative w-screen h-screen">
        {/* Sticky canvas wrapper */}
        <div className="sticky top-0 w-screen h-screen overflow-hidden">
          <canvas 
            ref={canvasRef} 
            className="absolute inset-0 z-0 bg-obsidian light:bg-ivory transition-colors duration-500"
          />

          {/* Overlays rendered on top */}
          {started && (
            <ScrollOverlay progress={animProgress} />
          )}

          {/* Hover-reveal playback controls */}
          <div
            className="absolute inset-0 z-20 flex items-end justify-center pb-10 pointer-events-none"
            onMouseEnter={() => {
              setShowControls(true)
              if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current)
            }}
            onMouseLeave={() => {
              controlsTimerRef.current = setTimeout(() => setShowControls(false), 2000)
            }}
            style={{ pointerEvents: 'all' }}
          >
            <div
              className="flex items-center gap-4 transition-all duration-500 ease-in-out pointer-events-auto"
              style={{ opacity: showControls ? 1 : 0, transform: showControls ? 'translateY(0)' : 'translateY(8px)' }}
            >
              {/* Pause / Play */}
              <button
                onClick={() => setPaused(p => !p)}
                className="font-sans text-[0.55rem] tracking-[0.4em] uppercase
                           border border-copper text-parchment light:text-ink light:bg-white/30
                           px-5 py-2.5 backdrop-blur-md bg-black/30
                           hover:bg-copper/20 light:hover:bg-copper/10 transition-all duration-300"
              >
                {paused ? 'Play' : 'Pause'}
              </button>

              {/* Phase indicator */}
              <span className="font-sans text-[0.5rem] tracking-[0.35em] uppercase text-parchment/30 light:text-ink-muted">
                {phase === 'forward'         && 'Assembling'}
                {phase === 'hold-assembled'  && 'Assembled'}
                {phase === 'reverse'         && 'Deconstructing'}
                {phase === 'pause-exploded'  && 'Deconstructed'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
