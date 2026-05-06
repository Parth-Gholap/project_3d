'use client'
import { useEffect, useState } from 'react'

interface Props {
  frames: HTMLImageElement[]
  frameCount: number
  onComplete: () => void
}

export default function LoadingScreen({ frames, frameCount, onComplete }: Props) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let loaded = 0
    if (frames.length === 0) return

    frames.forEach((img) => {
      // Check if already loaded from cache
      if (img.complete && img.naturalWidth) {
        loaded++
        setProgress(Math.round((loaded / frameCount) * 100))
        if (loaded === frameCount) {
          setTimeout(() => {
            setExiting(true)
            setTimeout(onComplete, 600) // Match exit transition duration
          }, 300)
        }
      } else {
        img.onload = img.onerror = () => {
          loaded++
          setProgress(Math.round((loaded / frameCount) * 100))
          if (loaded === frameCount) {
            setTimeout(() => {
              setExiting(true)
              setTimeout(onComplete, 600)
            }, 300)
          }
        }
      }
    })
  }, [frames, frameCount, onComplete])

  return (
    <div className={`fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center gap-6 transition-opacity duration-600 ease-in-out ${exiting ? 'opacity-0' : 'opacity-100'}`}>
      {/* Logo */}
      <p className="font-serif text-parchment tracking-luxury uppercase text-2xl md:text-4xl font-light">
        Vantablack
      </p>
      <p className="font-sans text-copper text-[0.6rem] tracking-[0.5em] uppercase font-light -mt-4">
        Audio — The Obsidian Series
      </p>

      {/* Progress bar */}
      <div className="w-[280px] h-px bg-white/10 mt-8 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-copper transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Percentage */}
      <p className="font-sans text-[0.55rem] tracking-[0.4em] uppercase text-parchment/30 font-light">
        {progress}%
      </p>
    </div>
  )
}
