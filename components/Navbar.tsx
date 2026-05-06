'use client'

const links = ['Obsidian', 'Craft', 'Sound', 'Atelier']

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-30 mix-blend-difference px-6 md:px-10 py-5 flex justify-between items-center pointer-events-none">
      <span className="font-serif text-white tracking-luxury uppercase text-sm md:text-base font-light pointer-events-auto">
        Vantablack
      </span>
      <ul className="hidden md:flex gap-8 pointer-events-auto">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="font-sans text-white text-[0.6rem] tracking-widest uppercase font-light copper-hover"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
