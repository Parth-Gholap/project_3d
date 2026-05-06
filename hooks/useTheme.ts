'use client'
import { useState, useEffect } from 'react'

type Theme = 'dark' | 'light'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    // Read saved preference on mount
    const saved = localStorage.getItem('vb-theme') as Theme | null
    const preferred = saved ?? 'dark'
    setTheme(preferred)
    applyTheme(preferred)
  }, [])

  function applyTheme(t: Theme) {
    const html = document.documentElement
    if (t === 'dark') {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.remove('dark')
      html.classList.add('light')
    }
  }

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
    localStorage.setItem('vb-theme', next)
  }

  return { theme, toggleTheme }
}
