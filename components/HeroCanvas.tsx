'use client'
import { useRef, useEffect, useLayoutEffect, useState, useCallback } from 'react'
import LoadingScreen from './LoadingScreen'
import ScrollOverlay from './ScrollOverlay'
import { useScrollProgress } from '../hooks/useScrollProgress'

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
  const heroScrollRef  = useRef<HTMLDivElement>(null)

  const [loaded, setLoaded]   = useState(false)
  const [started, setStarted] = useState(false)

  const progress = useScrollProgress(heroScrollRef)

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

    // Clear with obsidian background
    ctx.fillStyle = '#0a0a0a'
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

  // ── Scroll-driven frame rendering
  useEffect(() => {
    if (!loaded) return
    // Force play forward: progress 0 (top) -> frame 0, progress 1 (bottom) -> frame 201
    const frameIdx = Math.floor(progress * (FRAME_COUNT - 1))
    if (frameIdx !== lastDrawnRef.current) {
      drawFrame(frameIdx)
      lastDrawnRef.current = frameIdx
    }
  }, [progress, loaded, drawFrame])

  // ── Preload all frames
  useEffect(() => {
    const imgs: HTMLImageElement[] = []
    let loadedCount = 0
    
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

      {/* 500vh scroll container */}
      <div ref={heroScrollRef} style={{ height: '500vh' }} className="relative z-0">
        {/* Sticky canvas wrapper */}
        <div className="sticky top-0 w-screen h-screen overflow-hidden">
          <canvas 
            ref={canvasRef} 
            className="absolute inset-0 z-0 bg-obsidian"
          />

          {/* Overlays rendered on top */}
          {started && (
            <ScrollOverlay progress={progress} />
          )}
        </div>
      </div>
    </>
  )
}
