'use client'

import { useRef, useState, MouseEvent as ReactMouseEvent, ReactNode } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export default function MagneticButton({ children, className = '', onClick }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return

    const { left, top, width, height } = buttonRef.current.getBoundingClientRect()
    
    // Calculate distance from center of the button
    const x = (e.clientX - (left + width / 2)) * 0.3
    const y = (e.clientY - (top + height / 2)) * 0.3
    
    setPosition({ x, y })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative inline-block transition-transform duration-300 ease-out cursor-pointer ${className}`}
      style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
    >
      <div 
        className="absolute inset-0 bg-copper/5 rounded-none transition-opacity duration-300 opacity-0 hover:opacity-100 pointer-events-none"
        style={{ transform: `translate3d(${position.x * 0.5}px, ${position.y * 0.5}px, 0)` }}
      />
      {children}
    </div>
  )
}
