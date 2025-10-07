/**
 * 🎯 Global Header
 * Navigation with logo Easter egg (spectrum burst on hover)
 */

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import SoundToggle from '@/components/ui/SoundToggle'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [logoHovered, setLogoHovered] = useState(false)

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/journal', label: 'Journal' },
    { href: '/progress', label: 'Progress' },
    { href: '/about', label: 'About' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cosmic-void/80 backdrop-blur-lg border-b border-cosmic-lavender/10">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo with Easter Egg */}
        <Link href="/">
          <motion.div
            className="relative"
            onMouseEnter={() => setLogoHovered(true)}
            onMouseLeave={() => setLogoHovered(false)}
            whileHover={{ scale: 1.05 }}
          >
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cosmic-teal to-cosmic-lavender bg-clip-text text-transparent">
              Micro‑Mentor
            </h1>
            
            {/* Spectrum burst canvas on hover */}
            {logoHovered && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -inset-4 bg-gradient-to-r from-cosmic-teal via-cosmic-neon to-cosmic-lavender rounded-full blur-xl opacity-50 -z-10"
              />
            )}
          </motion.div>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <motion.span
                className={`text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-cosmic-neon'
                    : 'text-cosmic-lavender/70 hover:text-cosmic-lavender'
                }`}
                whileHover={{ y: -2 }}
              >
                {item.label}
              </motion.span>
            </Link>
          ))}
          
          {/* Sound Toggle */}
          <SoundToggle />
        </div>
      </nav>
    </header>
  )
}