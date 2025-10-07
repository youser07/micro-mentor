/**
 * 🏠 Home Page
 * Landing page with aurora background and cursor halo
 */

'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import AuroraBackground from '@/components/home/AuroraBackground'
import CursorHalo from '@/components/home/CursorHalo'
import Button from '@/components/ui/Button'

export default function HomePage() {
  return (
    <>
      <AuroraBackground />
      <CursorHalo />
      
      <div className="container mx-auto px-6 min-h-[calc(100vh-180px)] flex items-center justify-center">
        <div className="max-w-4xl text-center space-y-8">
          {/* Hero Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-bold leading-tight"
          >
            <span className="bg-gradient-to-r from-cosmic-teal via-cosmic-neon to-cosmic-lavender bg-clip-text text-transparent animate-float">
              Your Inner World,
            </span>
            <br />
            <span className="text-cosmic-lavender text-glow">Illuminated</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cosmic-lavender/70 max-w-2xl mx-auto"
          >
            An AI-powered companion for mindful reflection, gentle guidance, and meaningful growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <Link href="/journal">
              <Button variant="primary">Start Journaling</Button>
            </Link>
            <Link href="/about">
              <Button variant="secondary">Learn More</Button>
            </Link>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center pt-12"
          >
            {['AI Insights', 'Progress Tracking', 'Calm Design', 'Private & Secure'].map((feature, i) => (
              <div
                key={i}
                className="px-6 py-2 rounded-full bg-cosmic-purple/20 border border-cosmic-lavender/30 text-sm text-cosmic-lavender/80 backdrop-blur-sm"
              >
                {feature}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}