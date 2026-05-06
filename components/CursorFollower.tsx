'use client'
import { useEffect, useRef, useState } from 'react'

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -100, y: -100 })
  const delayedMouse = useRef({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      
      const target = e.target as HTMLElement
      const clickable = 
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
        
      setIsHovering(clickable)
    }

    window.addEventListener('mousemove', handleMouseMove)

    let animationFrameId: number
    const render = () => {
      // Lerp for smooth lag
      delayedMouse.current.x += (mouse.current.x - delayedMouse.current.x) * 0.15
      delayedMouse.current.y += (mouse.current.y - delayedMouse.current.y) * 0.15

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${delayedMouse.current.x - 3}px, ${delayedMouse.current.y - 3}px, 0)`
      }

      animationFrameId = requestAnimationFrame(render)
    }
    render()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="hidden md:block">
      <div 
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-copper rounded-full pointer-events-none z-[10000] mix-blend-difference transition-transform duration-300 ease-out ${
          isHovering ? 'scale-[2.5]' : 'scale-100'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </div>
  )
}
