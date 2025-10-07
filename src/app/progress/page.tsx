/**
 * 📊 Progress Page
 * Visualize streaks and growth metrics
 */

'use client'

import { motion } from 'framer-motion'
import WaveChart from '@/components/progress/WaveChart'

export default function ProgressPage() {
  return (
    <div className="container mx-auto px-6 py-16 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cosmic-neon to-cosmic-lavender bg-clip-text text-transparent mb-4">
            Your Progress
          </h1>
          <p className="text-cosmic-lavender/60 text-lg">
            Celebrate your journey of growth and reflection.
          </p>
        </div>

        {/* Wave Chart */}
        <WaveChart />

        {/* Encouragement Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-cosmic-lavender/70 italic">
            "Growth isn't linear — it's a wave. You're doing beautifully."
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}