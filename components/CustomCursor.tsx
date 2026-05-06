'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  
  const mouse = useRef({ x: -100, y: -100 })
  const delayedMouse = useRef({ x: -100, y: -100 })
  
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    // Hide default cursor on body
    document.body.style.cursor = 'none'

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      
      const target = e.target as HTMLElement
      const clickable = 
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
        
      setIsPointer(clickable)
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animationFrameId: number
    const render = () => {
      // Smooth lag for the ring
      delayedMouse.current.x += (mouse.current.x - delayedMouse.current.x) * 0.15
      delayedMouse.current.y += (mouse.current.y - delayedMouse.current.y) * 0.15

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x - 4}px, ${mouse.current.y - 4}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${delayedMouse.current.x - 16}px, ${delayedMouse.current.y - 16}px, 0)`
      }

      animationFrameId = requestAnimationFrame(render)
    }
    render()

    return () => {
      document.body.style.cursor = 'auto'
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="hidden md:block">
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-copper rounded-full pointer-events-none z-[100] transition-opacity duration-200"
        style={{ transform: 'translate3d(-100px, -100px, 0)', opacity: isPointer ? 0 : 1 }}
      />
      <div 
        ref={ringRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[99] transition-all duration-300 border border-copper/50 backdrop-blur-[2px] flex items-center justify-center ${
          isPointer ? 'bg-copper/10 scale-[1.5]' : 'bg-transparent scale-100'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <div className={`w-1 h-1 bg-copper rounded-full transition-opacity duration-300 ${isPointer ? 'opacity-100' : 'opacity-0'}`} />
      </div>
    </div>
  )
}
