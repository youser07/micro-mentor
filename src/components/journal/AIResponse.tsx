/**
 * 🤖 AI Response Display
 * Animated typing effect with sentiment-based color shift
 */

'use client'

import { motion } from 'framer-motion'
import { AIResponseData } from '@/types'
import { typingAnimation, letterAnimation } from '@/lib/animations'
import { useEffect, useState } from 'react'

interface AIResponseProps {
  response: AIResponseData
}

export default function AIResponse({ response }: AIResponseProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  // Typing effect
  useEffect(() => {
    if (currentIndex < response.text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + response.text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 30) // 30ms per character

      return () => clearTimeout(timeout)
    }
  }, [currentIndex, response.text])

  // Reset on new response
  useEffect(() => {
    setDisplayedText('')
    setCurrentIndex(0)
  }, [response])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative p-8 rounded-2xl border backdrop-blur-sm"
      style={{
        borderColor: `${response.color}40`,
        backgroundColor: `${response.color}10`,
      }}
    >
      {/* Sentiment indicator glow */}
      <div
        className="absolute -inset-1 rounded-2xl blur-xl opacity-30 -z-10 animate-glow-pulse"
        style={{ backgroundColor: response.color }}
      />

      {/* Response text */}
      <p className="text-lg text-cosmic-lavender leading-relaxed">
        {displayedText}
        {currentIndex < response.text.length && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="inline-block w-1 h-5 ml-1 bg-cosmic-neon"
          />
        )}
      </p>

      {/* Sentiment badge */}
      <div className="mt-6 flex items-center gap-2">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: response.color }}
        />
        <span className="text-xs text-cosmic-lavender/60 capitalize">
          {response.sentiment} reflection
        </span>
      </div>
    </motion.div>
  )
}