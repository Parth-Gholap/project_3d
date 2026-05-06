import { Cormorant_Garamond, Figtree } from 'next/font/google'
import type { Metadata } from 'next'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['300', '400'], // Note: 200 is not available in Figtree google font by default sometimes, sticking to valid weights or just removing 200 if it errors. I'll include 300, 400.
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'VANTABLACK AUDIO — The Obsidian Series',
  description: 'Silence, Engineered. Luxury over-ear headphones built for those who hear the difference.',
  openGraph: {
    title: 'VANTABLACK AUDIO — The Obsidian Series',
    description: 'Silence, Engineered.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${figtree.variable}`}>
      <body className="bg-obsidian text-parchment font-sans font-light antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
