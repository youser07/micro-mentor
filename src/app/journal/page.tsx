/**
 * ✍️ Journal Page
 * Main journaling interface with AI responses
 */

'use client'

import { motion } from 'framer-motion'
import JournalEditor from '@/components/journal/JournalEditor'

export default function JournalPage() {
  return (
    <div className="container mx-auto px-6 py-16 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cosmic-teal to-cosmic-lavender bg-clip-text text-transparent mb-4">
            Your Journal
          </h1>
          <p className="text-cosmic-lavender/60 text-lg">
            Write freely. Your mentor is listening with compassion.
          </p>
        </div>

        {/* Editor Component */}
        <JournalEditor />

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 p-6 rounded-xl bg-cosmic-purple/10 border border-cosmic-lavender/20"
        >
          <h3 className="text-sm font-semibold text-cosmic-lavender mb-3">✨ Journaling Tips</h3>
          <ul className="space-y-2 text-sm text-cosmic-lavender/60">
            <li>• Be honest with yourself — this is your safe space</li>
            <li>• Focus on feelings, not just events</li>
            <li>• Even a few sentences can create meaningful clarity</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  )
}