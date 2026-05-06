import Navbar          from '@/components/Navbar'
import HeroCanvas      from '@/components/HeroCanvas'
import ContentSections from '@/components/ContentSections'
import CursorFollower  from '@/components/CursorFollower'

export default function Page() {
  return (
    <main className="bg-obsidian min-h-screen">
      {/* Cinematic overlays — always on top */}
      <div className="fixed inset-0 z-10 pointer-events-none opacity-[0.035]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch"/>
            <feColorMatrix type="saturate" values="0"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)"/>
        </svg>
      </div>
      <div
        className="fixed inset-0 z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 38%, #0a0a0a 100%)' }}
      />

      <CursorFollower />
      <Navbar />
      <HeroCanvas />
      <ContentSections />
    </main>
  )
}
