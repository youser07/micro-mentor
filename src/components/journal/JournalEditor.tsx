/**
 * ✍️ Journal Editor
 * Main text area for writing reflections
 */

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import AIResponse from './AIResponse'
import { generateAIResponse } from '@/lib/ai'
import { useJournalEntries } from '@/hooks/useJournalEntries'
import { AIResponseData } from '@/types'

export default function JournalEditor() {
  const [entry, setEntry] = useState('')
  const [aiResponse, setAiResponse] = useState<AIResponseData | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const { createEntry } = useJournalEntries()

  async function handleSubmit() {
    if (!entry.trim() || isGenerating) return

    setIsGenerating(true)
    
    try {
      // Generate AI response
      const response = await generateAIResponse(entry)
      setAiResponse(response)
      
      // Save to database
      await createEntry(entry, response.text, response.sentiment)
      
      // Clear editor after short delay
      setTimeout(() => {
        setEntry('')
      }, 2000)
    } catch (error) {
      console.error('Failed to process journal entry:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      {/* Editor area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <textarea
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          placeholder="What's on your mind? Share your thoughts, feelings, or reflections..."
          className="w-full h-64 bg-cosmic-void/50 border border-cosmic-lavender/20 rounded-2xl p-6 text-cosmic-lavender placeholder:text-cosmic-lavender/30 focus:outline-none focus:border-cosmic-neon/50 focus:ring-2 focus:ring-cosmic-neon/20 transition-all resize-none backdrop-blur-sm"
          disabled={isGenerating}
        />
        
        {/* Character count */}
        <div className="absolute bottom-4 right-4 text-xs text-cosmic-lavender/40">
          {entry.length} characters
        </div>
      </motion.div>

      {/* Submit button */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          disabled={!entry.trim() || isGenerating}
          variant="primary"
        >
          {isGenerating ? 'Reflecting...' : 'Share with Mentor'}
        </Button>
      </div>

      {/* AI Response */}
      {aiResponse && <AIResponse response={aiResponse} />}
    </div>
  )
}