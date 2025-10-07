/**
 * 🌌 Aurora Background
 * Animated gradient background with parallax layers
 */

'use client'

import { motion } from 'framer-motion'

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cosmic-void via-cosmic-indigo to-cosmic-purple" />
      
      {/* Animated aurora layer 1 */}
      <motion.div
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-cosmic-teal/40 to-transparent rounded-full blur-3xl animate-aurora-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 2 }}
      />
      
      {/* Animated aurora layer 2 */}
      <motion.div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-cosmic-lavender/50 to-transparent rounded-full blur-3xl animate-aurora-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 2, delay: 0.3 }}
      />
      
      {/* Glow accent */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-radial from-cosmic-neon/30 to-transparent rounded-full blur-3xl animate-glow-pulse"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 2, delay: 0.6 }}
      />
    </div>
  )
}