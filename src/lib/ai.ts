/**
 * 🤖 AI Integration Layer
 * Connects to OpenAI or Anthropic for journal responses
 */

import { AIResponseData } from '@/types'

/**
 * Analyzes journal entry sentiment and generates empathetic AI response
 * @param userEntry - The user's journal reflection text
 * @returns AI-generated response with sentiment analysis
 */
export async function generateAIResponse(userEntry: string): Promise<AIResponseData> {
  try {
    const response = await fetch('/api/ai-response', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entry: userEntry }),
    })

    if (!response.ok) {
      throw new Error('AI response failed')
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('AI generation error:', error)
    
    // Fallback response if AI fails
    return {
      text: "Thank you for sharing. I'm here to listen and support your growth journey. 🌱",
      sentiment: 'neutral',
      color: '#a78bfa',
    }
  }
}

/**
 * Maps sentiment to color palette
 */
export function getSentimentColor(sentiment: string): string {
  const colorMap: Record<string, string> = {
    positive: '#0d9488', // teal
    neutral: '#a78bfa',  // lavender
    challenging: '#06b6d4', // cyan
  }
  return colorMap[sentiment] || colorMap.neutral
}