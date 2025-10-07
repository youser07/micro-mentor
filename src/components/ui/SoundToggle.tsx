/**
 * 🔊 Sound Toggle Button
 * Accessible toggle for ambient soundscape
 */

'use client'

import { motion } from 'framer-motion'
import { useSoundscape } from '@/hooks/useSoundscape'

export default function SoundToggle() {
  const { isPlaying, toggle } = useSoundscape()

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggle}
      className="w-10 h-10 rounded-full bg-cosmic-purple/30 border border-cosmic-lavender/30 flex items-center justify-center hover:border-cosmic-neon/50 transition-colors"
      aria-label={isPlaying ? 'Mute soundscape' : 'Play soundscape'}
      title={isPlaying ? 'Mute ambient sound' : 'Play ambient sound'}
    >
      {isPlaying ? (
        <svg className="w-5 h-5 text-cosmic-neon" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 3.75a.75.75 0 00-1.264-.546L4.703 7H3.167a.75.75 0 00-.7.48A6.985 6.985 0 002 10c0 .887.165 1.737.468 2.52.111.29.39.48.7.48h1.535l4.033 3.796A.75.75 0 0010 16.25V3.75zM15.95 5.05a.75.75 0 00-1.06 1.06 5.5 5.5 0 010 7.78.75.75 0 001.06 1.06 7 7 0 000-9.9z" />
          <path d="M13.829 7.172a.75.75 0 00-1.061 1.06 2.5 2.5 0 010 3.536.75.75 0 001.06 1.06 4 4 0 000-5.656z" />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-cosmic-lavender" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 3.75a.75.75 0 00-1.264-.546L4.703 7H3.167a.75.75 0 00-.7.48A6.985 6.985 0 002 10c0 .887.165 1.737.468 2.52.111.29.39.48.7.48h1.535l4.033 3.796A.75.75 0 0010 16.25V3.75zM15.25 10a.75.75 0 01.75-.75h2a.75.75 0 010 1.5h-2a.75.75 0 01-.75-.75zM14.47 6.22a.75.75 0 011.06 0l1.5 1.5a.75.75 0 11-1.06 1.06l-1.5-1.5a.75.75 0 010-1.06zM14.47 13.78a.75.75 0 001.06 0l1.5-1.5a.75.75 0 10-1.06-1.06l-1.5 1.5a.75.75 0 000 1.06z" />
        </svg>
      )}
    </motion.button>
  )
}