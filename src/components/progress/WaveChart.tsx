/**
 * 📈 Wave Chart
 * GSAP-animated progress visualization
 */

'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useProgress } from '@/hooks/useProgress'

export default function WaveChart() {
  const { progress, loading } = useProgress()
  const waveRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!waveRef.current || loading) return

    // Animate wave on mount
    gsap.fromTo(
      waveRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 1.5, ease: 'power2.out' }
    )

    // Continuous gentle wave motion
    gsap.to(waveRef.current, {
      y: -10,
      duration: 2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    })
  }, [loading])

  if (loading) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <div className="text-cosmic-lavender/50">Loading your progress...</div>
      </div>
    )
  }

  return (
    <div className="w-full space-y-12">
      {/* Streak Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div className="inline-block relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cosmic-teal to-cosmic-neon blur-3xl opacity-40 animate-glow-pulse" />
          <div className="relative text-8xl font-bold bg-gradient-to-r from-cosmic-teal to-cosmic-neon bg-clip-text text-transparent">
            {progress.current_streak}
          </div>
        </div>
        <p className="mt-4 text-cosmic-lavender/70">day streak 🔥</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          label="Total Entries"
          value={progress.total_entries}
          color="#0d9488"
        />
        <StatCard
          label="This Week"
          value={progress.weekly_count}
          color="#06b6d4"
        />
        <StatCard
          label="Positive Reflections"
          value={progress.sentiment_distribution.positive}
          color="#a78bfa"
        />
      </div>

      {/* Animated Wave Visualization */}
      <div className="relative h-32 overflow-hidden rounded-2xl bg-cosmic-void/50 border border-cosmic-lavender/20">
        <div ref={waveRef} className="absolute inset-0">
          <svg viewBox="0 0 1200 100" className="w-full h-full">
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0d9488" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <path
              d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z"
              fill="url(#waveGradient)"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

// Stat Card Component
function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-6 rounded-xl bg-cosmic-void/30 border border-cosmic-lavender/10 backdrop-blur-sm"
    >
      <div className="text-4xl font-bold" style={{ color }}>
        {value}
      </div>
      <div className="mt-2 text-sm text-cosmic-lavender/60">{label}</div>
    </motion.div>
  )
}