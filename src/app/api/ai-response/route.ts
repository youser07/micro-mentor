/**
 * 🤖 AI Response API Route
 * Server-side AI integration (OpenAI or Anthropic)
 */

import { NextRequest, NextResponse } from 'next/server'
import { getSentimentColor } from '@/lib/ai'

// Choose your AI provider based on env
const AI_PROVIDER = process.env.AI_PROVIDER || 'openai'
const AI_API_KEY = process.env.AI_API_KEY

export async function POST(request: NextRequest) {
  try {
    const { entry } = await request.json()

    if (!entry || typeof entry !== 'string') {
      return NextResponse.json(
        { error: 'Invalid entry text' },
        { status: 400 }
      )
    }

    if (!AI_API_KEY) {
      // Return fallback if no API key is configured
      return NextResponse.json({
        text: "Thank you for sharing. I'm here to support you on your journey. 🌟",
        sentiment: 'neutral',
        color: getSentimentColor('neutral'),
      })
    }

    let aiText = ''
    let sentiment = 'neutral'

    // OpenAI Integration
    if (AI_PROVIDER === 'openai') {
      const OpenAI = (await import('openai')).default
      const openai = new OpenAI({ apiKey: AI_API_KEY })

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: `You are a compassionate, empathetic AI mentor for personal growth and journaling. 
            Respond with warmth, insight, and encouragement. Keep responses under 100 words. 
            After your response, on a new line, add "SENTIMENT:" followed by one word: positive, neutral, or challenging.`,
          },
          {
            role: 'user',
            content: entry,
          },
        ],
        temperature: 0.7,
        max_tokens: 150,
      })

      const fullResponse = completion.choices[0]?.message?.content || ''
      const parts = fullResponse.split('SENTIMENT:')
      aiText = parts[0].trim()
      sentiment = parts[1]?.trim().toLowerCase() || 'neutral'
    }

    // Anthropic Claude Integration
    else if (AI_PROVIDER === 'anthropic') {
      const Anthropic = (await import('@anthropic-ai/sdk')).default
      const anthropic = new Anthropic({ apiKey: AI_API_KEY })

      const message = await anthropic.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 150,
        messages: [
          {
            role: 'user',
            content: `You are a compassionate AI mentor. Respond warmly to this journal entry in under 100 words. 
            Then add "SENTIMENT:" followed by positive, neutral, or challenging.\n\n${entry}`,
          },
        ],
      })

      const fullResponse = message.content[0].type === 'text' ? message.content[0].text : ''
      const parts = fullResponse.split('SENTIMENT:')
      aiText = parts[0].trim()
      sentiment = parts[1]?.trim().toLowerCase() || 'neutral'
    }

    // Normalize sentiment
    if (!['positive', 'neutral', 'challenging'].includes(sentiment)) {
      sentiment = 'neutral'
    }

    return NextResponse.json({
      text: aiText,
      sentiment,
      color: getSentimentColor(sentiment),
    })
  } catch (error) {
    console.error('AI API Error:', error)
    return NextResponse.json(
      {
        text: "I'm here for you, even when words are hard to find. 💜",
        sentiment: 'neutral',
        color: getSentimentColor('neutral'),
      },
      { status: 500 }
    )
  }
}