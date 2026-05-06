'use client'
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll'
import { useEffect, useState } from 'react'

function Divider() {
  return <div className="w-px h-20 bg-gradient-to-b from-transparent via-copper/25 to-transparent mx-auto" />
}

function Marquee() {
  return (
    <div className="w-full overflow-hidden bg-graphite2 light:bg-ivory-surface border-y border-copper/10 py-3">
      <div className="whitespace-nowrap flex animate-marquee">
        <span className="font-sans text-[0.65rem] tracking-[0.45em] uppercase text-copper/60 mr-8">
          BRUSHED TITANIUM · OBSIDIAN SERIES · SILENCE ENGINEERED · ANTWERP ATELIER · HAND ASSEMBLED · COPPER VOICE COIL · BRUSHED TITANIUM · OBSIDIAN SERIES · SILENCE ENGINEERED · ANTWERP ATELIER · HAND ASSEMBLED · COPPER VOICE COIL ·
        </span>
        <span className="font-sans text-[0.65rem] tracking-[0.45em] uppercase text-copper/60 mr-8">
          BRUSHED TITANIUM · OBSIDIAN SERIES · SILENCE ENGINEERED · ANTWERP ATELIER · HAND ASSEMBLED · COPPER VOICE COIL · BRUSHED TITANIUM · OBSIDIAN SERIES · SILENCE ENGINEERED · ANTWERP ATELIER · HAND ASSEMBLED · COPPER VOICE COIL ·
        </span>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}} />
    </div>
  )
}

function NumberCounter({ target, suffix = '', visible }: { target: number, suffix?: string, visible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!visible) return
    let start = 0
    const duration = 1200
    const startTime = performance.now()

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * target))

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(updateCounter)
  }, [visible, target])

  return <span>{count.toLocaleString()}{suffix}</span>
}

export default function ContentSections() {
  const [heritageRef, heritageVisible] = useFadeInOnScroll()
  const [craftRef, craftVisible]       = useFadeInOnScroll()
  const [specsRef, specsVisible]       = useFadeInOnScroll()
  const [soundRef, soundVisible]       = useFadeInOnScroll()
  const [processRef, processVisible]   = useFadeInOnScroll()
  const [ctaRef, ctaVisible]           = useFadeInOnScroll()

  // Audio Easter Egg
  const [playedTone, setPlayedTone] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      if (!playedTone && window.scrollY > window.innerHeight * 5.5) {
        setPlayedTone(true)
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(220, ctx.currentTime) // A3 tone
        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1)
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 3)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 3)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [playedTone])

  // Smooth anchor scroll
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName.toLowerCase() === 'a' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault()
        const id = target.getAttribute('href')?.substring(1)
        if (!id) return
        const element = document.getElementById(id)
        if (element) {
          const targetY = element.getBoundingClientRect().top + window.scrollY
          window.scrollTo({ top: targetY, behavior: 'smooth' })
        }
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="relative bg-obsidian light:bg-ivory z-20">
      
      {/* SECTION 1: HERITAGE */}
      <section id="heritage" ref={heritageRef} className={`pt-32 pb-24 px-6 md:px-12 transition-all duration-1000 ease-luxury ${heritageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="border-l border-copper/20 pl-6 md:pl-10">
            <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-6">
              Founded in pursuit of perfection
            </p>
            <h2 className="font-serif text-parchment light:text-ink text-4xl md:text-5xl font-light leading-tight mb-8">
              "Sound is not heard.<br/>It is felt."
            </h2>
            <div className="font-serif text-parchment/70 light:text-ink-mid text-lg md:text-xl font-light leading-relaxed space-y-6 max-w-xl">
              <p>
                Vantablack Audio was founded by a group of acoustic engineers, material scientists, and former concert musicians who shared one frustration: that the pursuit of sonic fidelity had been abandoned in favour of wireless convenience and fashion-brand positioning.
              </p>
              <p>
                The Obsidian Series is the result of seven years of uncompromising research — 47 driver iterations, 12 headband materials, three rejected acoustic chamber geometries, and a partnership with a Swiss watchmaking atelier for the precision-machined titanium earcup shells.
              </p>
              <p>
                We are not anti-technology. We are anti-mediocrity. Every element of the Obsidian Series exists because it was the best possible answer to a specific acoustic or ergonomic problem. Nothing more. Nothing less.
              </p>
            </div>
          </div>
          {/* PREMIUM IMAGE 1 INSTEAD OF NUMERAL */}
          <div className="flex justify-center md:justify-end pr-0 md:pr-12 relative group">
            <div className="absolute -inset-4 bg-copper/5 rounded-sm blur-xl transition-all duration-1000 group-hover:bg-copper/20 opacity-0 group-hover:opacity-100" />
            <img 
              src="/headphone-1.jpeg" 
              alt="Vantablack Heritage" 
              className="w-full max-w-md h-auto object-cover grayscale opacity-80 mix-blend-lighten transition-all duration-1000 ease-luxury group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 border border-copper/10"
            />
          </div>
        </div>
      </section>

      <Marquee />

      {/* SECTION 2: CRAFT */}
      <section id="craft" ref={craftRef} className={`bg-graphite light:bg-ivory-deep py-32 px-6 md:px-12 transition-all duration-1000 ease-luxury ${craftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-6">
              The Craft of Silence
            </p>
            <h2 className="font-serif text-parchment light:text-ink text-4xl md:text-5xl font-light leading-tight">
              "Materials chosen for<br/>consequence, not convention."
            </h2>
          </div>

          <div className="space-y-32">
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-4">Grade 5 Titanium</p>
                <h3 className="font-serif text-parchment light:text-ink text-3xl font-light mb-6">The Shell</h3>
                <p className="font-serif text-parchment/70 light:text-ink-mid text-lg font-light leading-relaxed max-w-md">
                  The outer earcup is machined from a single billet of Grade 5 aerospace titanium — the same alloy used in surgical implants and jet turbine blades. Brushed in 32 linear passes using diamond-coated tooling, it develops a surface that absorbs light rather than reflecting it. The result is a finish that improves with time, acquiring the patina of its owner.
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end md:text-right">
                <div className="font-serif text-7xl md:text-8xl text-copper font-light mb-2">32</div>
                <div className="font-sans text-parchment/50 light:text-ink-muted text-[0.6rem] tracking-[0.3em] uppercase font-light">linear brushing passes</div>
              </div>
            </div>

            {/* Row 2 - PREMIUM IMAGE 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 flex justify-center md:justify-start relative group">
                <div className="absolute -inset-4 bg-copper/5 rounded-sm blur-xl transition-all duration-1000 group-hover:bg-copper/20 opacity-0 group-hover:opacity-100" />
                <img 
                  src="/headphone-2.jpeg" 
                  alt="Copper Voice Coil" 
                  className="w-full max-w-sm h-auto object-cover grayscale opacity-80 transition-all duration-1000 ease-luxury group-hover:grayscale-0 group-hover:opacity-100 group-hover:-translate-y-2 border border-copper/10"
                />
              </div>
              <div className="order-1 md:order-2 md:text-right">
                <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-4 md:ml-auto">Burnt Copper Voice Coil</p>
                <h3 className="font-serif text-parchment light:text-ink text-3xl font-light mb-6">The Engine</h3>
                <p className="font-serif text-parchment/70 light:text-ink-mid text-lg font-light leading-relaxed max-w-md md:ml-auto">
                  The exposed copper voice coil ring is not ornamentation — it is an aperture. The precision-cut circular opening in the earcup reveals the 50mm dynamic driver's voice coil winding directly, celebrating the mechanism of sound rather than concealing it. The copper is treated with a controlled oxidation process that locks its colour permanently at the exact tone you see.
                </p>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-4">Alcantara Microsuede</p>
                <h3 className="font-serif text-parchment light:text-ink text-3xl font-light mb-6">The Touch</h3>
                <p className="font-serif text-parchment/70 light:text-ink-mid text-lg font-light leading-relaxed max-w-md">
                  The ear cushions are cut from a single piece of Alcantara — the same microsuede used in Ferrari interiors and Lamborghini steering wheels. Beneath it, 28mm of slow-return memory foam calibrated at 22kg/m³ density. The fit is not tight. It is absolute. Noise isolation is achieved through geometry, not electronics.
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end md:text-right">
                <div className="font-serif text-7xl md:text-8xl text-copper font-light mb-2">28<span className="text-4xl">mm</span></div>
                <div className="font-sans text-parchment/50 light:text-ink-muted text-[0.6rem] tracking-[0.3em] uppercase font-light">memory foam depth</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* SECTION 3: SPECS */}
      <section id="specs" ref={specsRef} className={`py-24 px-6 md:px-12 transition-all duration-1000 ease-luxury ${specsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-4">
              Technical Specifications
            </p>
            <h2 className="font-serif text-parchment light:text-ink text-3xl font-light">
              The Obsidian Series
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-copper/15">
            {[
              ['FORM FACTOR', 'Large circular earcups · Slim arched headband · Low-profile pivoting yokes'],
              ['FINISH', 'Brushed Grade 5 Titanium · Satin graphite inner yoke'],
              ['DRIVER', '50mm dynamic · Exposed burnt copper voice coil ring'],
              ['FREQUENCY RESPONSE', '10 Hz – 50 kHz (–3dB)'],
              ['IMPEDANCE', '32Ω nominal'],
              ['SENSITIVITY', '110 dB/mW at 1kHz'],
              ['EAR CUSHION', 'Memory-foam Alcantara · 22 kg/m³ · 28mm depth'],
              ['CABLE', 'Detachable 1.8m OFC · 3.5mm + 6.35mm adaptors'],
              ['WEIGHT', '298g (without cable)']
            ].map(([label, value], idx) => (
              <div key={label} className="border-r border-b border-copper/15 p-8 hover:bg-copper/[0.04] light:hover:bg-copper/[0.06] transition-colors duration-300">
                <p className="font-sans text-copper text-[0.55rem] tracking-[0.35em] uppercase font-light mb-3">
                  {label}
                </p>
                <p className="font-serif text-parchment/80 light:text-ink-mid text-sm font-light leading-relaxed">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-graphite2 light:bg-ivory-surface p-8 border border-copper/10">
              <p className="font-sans text-copper text-[0.6rem] tracking-[0.3em] uppercase font-light mb-4">Aperture Design</p>
              <p className="font-serif text-parchment/70 light:text-ink-mid text-sm font-light leading-relaxed">
                A precision-cut circular aperture on the earcup face reveals the internal copper voice coil ring — engineering exposed as jewellery.
              </p>
            </div>
            <div className="bg-graphite2 light:bg-ivory-surface p-8 border border-copper/10">
              <p className="font-sans text-copper text-[0.6rem] tracking-[0.3em] uppercase font-light mb-4">Acoustic Chamber</p>
              <p className="font-serif text-parchment/70 light:text-ink-mid text-sm font-light leading-relaxed">
                The internal acoustic chamber housing is CNC-milled from magnesium alloy to a wall thickness of 1.2mm — minimising resonant mass while maximising structural rigidity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SOUND */}
      <section id="sound" ref={soundRef} className={`relative py-32 px-6 md:px-12 bg-graphite light:bg-ivory-deep transition-all duration-1000 ease-luxury ${soundVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="w-16 h-px bg-copper/40 mx-auto mb-12" />
          <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-16">
            The Philosophy of Sound
          </p>
          <blockquote className="font-serif italic text-parchment light:text-ink text-4xl md:text-6xl font-light leading-tight mb-20">
            "Not built to impress.<br/>Built to disappear —<br/>leaving only music."
          </blockquote>
          
          <div className="font-serif text-parchment/70 light:text-ink-mid text-lg md:text-xl font-light leading-relaxed space-y-8 text-left max-w-2xl mx-auto relative">
            <span className="absolute -left-4 md:-left-12 top-0 font-serif text-6xl text-copper/20 leading-none">T</span>
            <p className="pl-8 md:pl-2">
              he Obsidian Series does not colour sound. Most high-end audio equipment imposes a signature — a warmth, a brightness, a crispness that becomes part of the product's identity. We consider this a flaw.
            </p>
            <p>
              The frequency response of the Obsidian driver was tuned against a reference library of 3,400 hours of uncompressed studio master recordings, targeting a reproduction curve that neither adds nor subtracts from the original performance. The goal was a headphone that presents music exactly as the recording engineer intended it to be heard — at the precise moment the artist approved the master.
            </p>
            <p>
              We call this zero-character sound. It is the hardest thing to engineer. It is the only thing we were interested in building.
            </p>
            <p className="text-sm text-copper/80 italic pt-6 text-right">
              — Vantablack Audio, Design Manifesto 2025
            </p>
          </div>
          <div className="w-16 h-px bg-copper/40 mx-auto mt-24" />
        </div>
      </section>

      {/* SECTION 5: PROCESS */}
      <section id="process" ref={processRef} className={`py-32 px-6 md:px-12 transition-all duration-1000 ease-luxury ${processVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light">
              Seven years in the making
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-y border-copper/15">
            {[
              { num: 47, desc: 'Driver iterations before the Obsidian prototype was approved' },
              { num: 12, desc: 'Headband materials tested and rejected before Grade 5 Titanium' },
              { num: 3400, suffix: 'h', desc: 'Studio master recordings used to calibrate driver frequency response' },
              { num: 1, desc: 'Pair produced per 72 hours of manufacturing time' }
            ].map((stat, idx) => {
              const borderClasses = 
                idx === 0 ? 'border-b border-r md:border-b-0' :
                idx === 1 ? 'border-b md:border-b-0 md:border-r' :
                idx === 2 ? 'border-r' : '';
              
              return (
                <div key={idx} className={`p-6 md:p-8 border-copper/15 ${borderClasses} text-center flex flex-col items-center justify-center`}>
                  <div className="font-serif text-5xl md:text-7xl text-copper font-light mb-6">
                    <NumberCounter target={stat.num} suffix={stat.suffix} visible={processVisible} />
                  </div>
                  <p className="font-serif text-parchment/60 light:text-ink-mid text-sm font-light leading-relaxed max-w-[180px]">
                    {stat.desc}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="max-w-2xl mx-auto mt-20 text-center font-serif text-parchment/70 light:text-ink-mid text-lg font-light leading-relaxed">
            The Obsidian Series is not mass-produced. Each unit is assembled by a single technician in our Antwerp atelier, measured against our acoustic reference standard, and individually serialised. Current lead time is 6–8 weeks from order confirmation.
          </div>
        </div>
      </section>

      {/* SECTION 6: FINAL CTA & FOOTER */}
      <section id="atelier" ref={ctaRef} className={`bg-graphite light:bg-ivory-deep pt-32 transition-all duration-1000 ease-luxury ${ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-4xl mx-auto text-center px-6 mb-32">
          <p className="font-sans text-copper text-[0.6rem] tracking-[0.45em] uppercase font-light mb-8">
            The Obsidian Series
          </p>
          <h2 className="font-serif text-parchment light:text-ink text-6xl md:text-8xl font-light leading-tight mb-6">
            Silence,<br/>Engineered.
          </h2>
          <p className="font-sans text-parchment/60 light:text-ink-mid text-[0.7rem] tracking-[0.2em] uppercase font-light mb-16">
            Limited production. Individually serialised. Six to eight weeks.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-20">
            <button className="w-full md:w-auto border border-copper text-copper font-sans text-[0.65rem] tracking-[0.4em] uppercase font-light px-10 py-5 backdrop-blur-md bg-copper/[0.03] light:bg-copper/[0.05] hover:bg-copper hover:text-obsidian transition-colors duration-500 ease-luxury">
              Reserve Yours
            </button>
            <button className="w-full md:w-auto border border-parchment/20 text-parchment/40 light:text-ink-muted font-sans text-[0.65rem] tracking-[0.4em] uppercase font-light px-10 py-5 hover:text-parchment/80 light:text-ink-mid hover:border-parchment/40 transition-colors duration-500 ease-luxury">
              Download Specs
            </button>
          </div>

          <div className="font-serif text-parchment/30 light:text-ink-muted text-xs font-light leading-relaxed">
            Vantablack Audio · Antwerp Atelier · Est. 2018<br/>
            All units hand-assembled and individually acoustically verified.<br/>
            Pricing from ₹1,20,000. Includes 3.5mm and 6.35mm cables, leather travel case, and certificate of authenticity.
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-copper/10 py-12 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="font-serif text-parchment/80 light:text-ink-mid tracking-luxury uppercase text-sm font-light">
              Vantablack Audio
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 font-sans text-parchment/50 light:text-ink-muted text-[0.6rem] tracking-widest uppercase font-light">
              <a href="#obsidian" className="hover:text-copper transition-colors duration-300">Obsidian</a>
              <a href="#craft" className="hover:text-copper transition-colors duration-300">Craft</a>
              <a href="#sound" className="hover:text-copper transition-colors duration-300">Sound</a>
              <a href="#atelier" className="hover:text-copper transition-colors duration-300">Atelier</a>
            </div>
            <div className="font-sans text-parchment/30 light:text-ink-muted text-[0.55rem] tracking-widest uppercase font-light">
              © 2025 Vantablack Audio. All rights reserved.
            </div>
          </div>
          <div className="text-center font-sans text-parchment/20 light:text-ink-muted text-[0.5rem] tracking-[0.3em] uppercase font-light">
            Made in Antwerp · Materials sourced from verified sustainable suppliers
          </div>
        </footer>
      </section>
    </div>
  )
}
