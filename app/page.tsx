'use client'
import Navbar          from '@/components/Navbar'
import HeroCanvas      from '@/components/HeroCanvas'
import ContentSections from '@/components/ContentSections'
import CursorFollower  from '@/components/CursorFollower'
import { useTheme }    from '@/hooks/useTheme'
export default function Page() {
  return (
    <main className="bg-obsidian light:bg-ivory min-h-screen transition-colors duration-500">
      {/* Cinematic overlays — always on top */}
      <div className="fixed inset-0 z-10 pointer-events-none opacity-[0.035] light:opacity-[0.025] transition-opacity duration-500">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch"/>
            <feColorMatrix type="saturate" values="0"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)"/>
        </svg>
      </div>
      <VignetteOverlay />

      <CursorFollower />
      <Navbar />
      <HeroCanvas />
      <ContentSections />
    </main>
  )
}

function VignetteOverlay() {
  const { theme } = useTheme()
  const vignetteColor = theme === 'dark' ? '#0a0a0a' : '#F7F3EE'

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none transition-all duration-500"
      style={{ background: `radial-gradient(ellipse at center, transparent 38%, ${vignetteColor} 100%)` }}
    />
  )
}
