'use client'
import { fadeRange } from '../lib/fadeRange'

interface Props { progress: number }

export default function ScrollOverlay({ progress }: Props) {
  // ── Opacity for each overlay
  const opHeadline  = fadeRange(progress, 0,    0.04, 0.15, 0.22)
  const opTagline   = fadeRange(progress, 0.23, 0.30, 0.40, 0.47)
  const opSpecs     = fadeRange(progress, 0.67, 0.73, 0.87, 0.93)
  const opCta       = fadeRange(progress, 0.86, 0.92, 0.97, 1.00)
  const opScroll    = Math.max(0, 1 - progress / 0.03)

  return (
    <>
      {/* ── HEADLINE (0–22%) */}
      <div
        className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pt-16 pointer-events-none"
        style={{ opacity: opHeadline }}
      >
        <h1 className="font-serif text-parchment font-light uppercase leading-[0.88] text-[clamp(3.5rem,10vw,8rem)] tracking-tight">
          Vantablack
        </h1>
        <p className="font-sans text-copper font-light tracking-[0.6em] uppercase text-[clamp(0.55rem,1.2vw,0.8rem)] mt-3 mb-4">
          Audio
        </p>
        <p className="font-serif italic text-parchment/50 text-[clamp(0.9rem,2vw,1.3rem)] tracking-wide font-light">
          The Obsidian Series
        </p>
        <div className="w-px h-12 bg-copper/40 mt-6" />
      </div>

      {/* ── TAGLINE (23–47%) */}
      <div
        className="absolute inset-0 z-20 flex items-center justify-center text-center px-6 pointer-events-none"
        style={{ opacity: opTagline }}
      >
        <p className="font-serif italic text-parchment text-[clamp(1.8rem,4.5vw,4rem)] font-light leading-tight max-w-2xl">
          Every component.<br />Considered.
        </p>
      </div>

      {/* ── SPECS LABELS (67–93%) — desktop only */}
      <div
        className="absolute inset-0 z-20 hidden md:flex items-center justify-between px-[3vw] pointer-events-none"
        style={{ opacity: opSpecs }}
      >
        {/* Left column */}
        <div className="flex flex-col gap-5 max-w-[200px]">
          {[
            ['Outer Earcup Shell',    'Brushed Titanium'],
            ['Acoustic Mesh Grille',  'Burnt Copper Ring Accent'],
            ['Dynamic Driver',        'Exposed Copper Voice Coil'],
          ].map(([name, desc]) => (
            <div key={name} className="border-l border-copper pl-3">
              <p className="font-sans text-copper text-[0.5rem] tracking-[0.45em] uppercase font-light mb-1">{name}</p>
              <p className="font-serif text-parchment/80 text-sm font-light leading-snug">{desc}</p>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-5 max-w-[200px] items-end">
          {[
            ['Internal Chamber',   'Acoustic Housing'],
            ['Ear Cushion',        'Memory-Foam Alcantara'],
            ['Yoke Arms',          'Magnesium Alloy'],
            ['Headband Frame',     'Padded Leather Arc'],
          ].map(([name, desc]) => (
            <div key={name} className="border-r border-copper pr-3 text-right">
              <p className="font-sans text-copper text-[0.5rem] tracking-[0.45em] uppercase font-light mb-1">{name}</p>
              <p className="font-serif text-parchment/80 text-sm font-light leading-snug">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA (86–100%) */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center pb-[8vh] pointer-events-none"
        style={{ opacity: opCta }}
      >
        <p className="font-sans text-parchment/40 text-[0.55rem] tracking-[0.5em] uppercase font-light mb-4">
          Limited Production · Uncompromising Sound
        </p>
        <a
          href="#heritage"
          className="pointer-events-auto font-sans text-[0.65rem] tracking-[0.5em] uppercase font-light
                     text-parchment border border-copper px-10 py-4
                     backdrop-blur-md bg-copper/10
                     hover:bg-copper/25 hover:text-white
                     transition-all duration-500 ease-luxury"
        >
          Discover Obsidian
        </a>
      </div>

      {/* ── SCROLL INDICATOR */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
        style={{ opacity: opScroll }}
      >
        <p className="font-sans text-parchment/40 text-[0.5rem] tracking-[0.5em] uppercase font-light">
          Scroll to Explore
        </p>
        <div className="w-px h-8 bg-gradient-to-b from-copper to-transparent animate-pulse" />
      </div>
    </>
  )
}
