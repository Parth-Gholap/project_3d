'use client'

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-32 pb-12 px-8 border-t border-copper/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        
        {/* Brand Column */}
        <div className="md:col-span-2">
          <div className="font-serif text-3xl font-light text-parchment mb-6 tracking-luxury uppercase">
            Vantablack
          </div>
          <p className="text-parchment/50 text-sm max-w-sm leading-relaxed mb-8">
            Engineered for silence. Designed for the perfect acoustic environment. 
            The Obsidian Series represents the pinnacle of personal audio luxury.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-copper/70 hover:text-copper transition-colors text-xs tracking-widest uppercase">Instagram</a>
            <a href="#" className="text-copper/70 hover:text-copper transition-colors text-xs tracking-widest uppercase">Twitter</a>
            <a href="#" className="text-copper/70 hover:text-copper transition-colors text-xs tracking-widest uppercase">Journal</a>
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="text-copper text-xs uppercase tracking-widest mb-6">Explore</h4>
          <ul className="space-y-4">
            <li><a href="#obsidian" className="text-parchment/70 hover:text-parchment transition-colors text-sm font-light">The Obsidian Series</a></li>
            <li><a href="#craft" className="text-parchment/70 hover:text-parchment transition-colors text-sm font-light">Materials & Craft</a></li>
            <li><a href="#sound" className="text-parchment/70 hover:text-parchment transition-colors text-sm font-light">Acoustic Architecture</a></li>
            <li><a href="#atelier" className="text-parchment/70 hover:text-parchment transition-colors text-sm font-light">Our Atelier</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 className="text-copper text-xs uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-parchment/50 text-sm mb-6 font-light">
            Subscribe for exclusive access to limited runs and private listening events.
          </p>
          <form className="relative group" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-transparent border-b border-copper/30 pb-3 text-parchment text-sm focus:outline-none focus:border-copper transition-colors placeholder:text-parchment/30"
            />
            <button 
              type="submit" 
              className="absolute right-0 top-0 text-copper text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 py-1"
            >
              Submit
            </button>
          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-copper/10 text-xs text-parchment/30 font-light">
        <div>&copy; {new Date().getFullYear()} Vantablack Audio. All rights reserved.</div>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-parchment/70 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-parchment/70 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
