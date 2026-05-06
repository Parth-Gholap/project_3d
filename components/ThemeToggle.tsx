'use client'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="
        pointer-events-auto
        w-10 h-5 rounded-full relative
        border transition-all duration-500
        border-copper bg-transparent
        focus:outline-none
      "
      title={isDark ? 'Switch to Light' : 'Switch to Dark'}
    >
      {/* Track fill */}
      <span
        className="absolute inset-0 rounded-full transition-all duration-500"
        style={{ background: isDark ? 'rgba(184,115,51,0.15)' : 'rgba(184,115,51,0.3)' }}
      />
      {/* Knob */}
      <span
        className="absolute top-0.5 w-4 h-4 rounded-full bg-copper transition-all duration-500"
        style={{ left: isDark ? '2px' : 'calc(100% - 18px)' }}
      />
    </button>
  )
}
