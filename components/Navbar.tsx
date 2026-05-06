'use client'

import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

const links = ['Obsidian', 'Craft', 'Sound', 'Atelier']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-40 px-6 md:px-10 py-5 flex justify-between items-center backdrop-blur-sm bg-black/10 dark:bg-black/10 light:bg-white/10 pointer-events-none transition-colors duration-500">
      <span className="font-serif text-white light:text-ink tracking-luxury uppercase text-sm md:text-base font-light pointer-events-auto transition-colors duration-500 z-50">
        Vantablack
      </span>
      
      <div className="flex items-center gap-6 md:gap-8 pointer-events-auto z-50">
        <ThemeToggle />
        
        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-sans text-white light:text-ink text-[0.6rem] tracking-widest uppercase font-light copper-hover transition-colors duration-500"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-6 h-6 gap-1.5 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span className={`w-full h-px bg-white light:bg-ink transition-transform duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`w-full h-px bg-white light:bg-ink transition-opacity duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`w-full h-px bg-white light:bg-ink transition-transform duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-obsidian light:bg-ivory flex flex-col items-center justify-center transition-all duration-500 ease-in-out pointer-events-auto md:hidden ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        <ul className="flex flex-col gap-10 text-center">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-parchment light:text-ink text-3xl tracking-widest uppercase font-light transition-colors duration-500"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
