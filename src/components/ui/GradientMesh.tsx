/**
 * 🌈 Gradient Mesh — Linear's animated background
 */

'use client'

import { motion } from 'framer-motion'

export default function GradientMesh() {
  return (
    <div className="fixed inset-0 -z-30 overflow-hidden">
      {/* Base dark background */}
      <div className="absolute inset-0 bg-dark-200" />

      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.8, 1],
          rotate: [0, 90, 180, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-radial from-primary-500/20 via-primary-600/10 to-transparent rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -80, 100, 0],
          y: [0, 100, -80, 0],
          scale: [1, 0.8, 1.3, 1],
          rotate: [0, -90, -180, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 right-1/4 w-[900px] h-[900px] bg-radial from-accent-purple/20 via-accent-cyan/10 to-transparent rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, 60, -60, 0],
          y: [0, -60, 60, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-accent-teal/15 to-transparent rounded-full blur-3xl"
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-20" />
    </div>
  )
}