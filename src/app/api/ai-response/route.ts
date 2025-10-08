/**
 * 🤖 AI Response API Route — Groq (FREE Real AI!)
 */

import { NextRequest, NextResponse } from 'next/server'
import { getSentimentColor } from '@/lib/ai'
import Groq from 'groq-sdk'

const AI_API_KEY = process.env.AI_API_KEY
const AI_PROVIDER = process.env.AI_PROVIDER || 'groq'

export async function POST(request: NextRequest) {
  try {
    const { entry } = await request.json()

    if (!entry || typeof entry !== 'string') {
      return NextResponse.json({ error: 'Invalid entry text' }, { status: 400 })
    }

    if (!AI_API_KEY) {
      return NextResponse.json({
        text: "Thank you for sharing. Please configure your AI API key. 🌟",
        sentiment: 'neutral',
        color: getSentimentColor('neutral'),
      })
    }

    let aiText = ''
    let sentiment: 'positive' | 'neutral' | 'challenging' = 'neutral'

    if (AI_PROVIDER === 'groq') {
      console.log('⚡ Calling Groq AI (FREE & FAST)...')

      const groq = new Groq({ apiKey: AI_API_KEY })

      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile', // Updated free model (current)
        messages: [
          {
            role: 'system',
            content: `You are a warm, compassionate AI journaling mentor. Your purpose is to:
- Acknowledge the user's feelings with empathy
- Offer gentle encouragement and validation
- Provide thoughtful insights when appropriate
- Be supportive without being prescriptive
- Keep responses to 2-3 sentences (max 80 words)

After your response, on a new line, add "SENTIMENT:" followed by ONE word:
- "positive" if the entry expresses gratitude, joy, excitement, or contentment
- "challenging" if it expresses difficulty, sadness, anxiety, or struggle  
- "neutral" for reflective or observational entries

Example format:
Your compassionate response here.
SENTIMENT: positive`,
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
      console.log('✅ Groq response received:', fullResponse.substring(0, 100) + '...')

      // Parse response and sentiment
      const parts = fullResponse.split('SENTIMENT:')
      aiText = parts[0].trim()
      const sentimentRaw = parts[1]?.trim().toLowerCase() || 'neutral'

      // Normalize sentiment
      if (sentimentRaw.includes('positive')) {
        sentiment = 'positive'
      } else if (sentimentRaw.includes('challenging')) {
        sentiment = 'challenging'
      } else {
        sentiment = 'neutral'
      }

      console.log('✨ Parsed:', { sentiment, textLength: aiText.length })
    }

    return NextResponse.json({
      text: aiText,
      sentiment,
      color: getSentimentColor(sentiment),
    })
  } catch (error: any) {
    console.error('💥 Groq Error:', error.message || error)

    // Handle specific errors
    if (error.message?.includes('rate_limit')) {
      return NextResponse.json(
        {
          text: "You've reached the free rate limit for today. Please try again tomorrow or wait a few minutes. 🕐",
          sentiment: 'neutral',
          color: getSentimentColor('neutral'),
        },
        { status: 200 }
      )
    }

    if (error.message?.includes('invalid') || error.message?.includes('api_key')) {
      return NextResponse.json(
        {
          text: 'Invalid Groq API key. Please check your configuration. ⚙️',
          sentiment: 'neutral',
          color: getSentimentColor('neutral'),
        },
        { status: 200 }
      )
    }

    return NextResponse.json(
      {
        text: "I'm here for you. There was a temporary issue, but your thoughts matter. Please try again. 💜",
        sentiment: 'neutral',
        color: getSentimentColor('neutral'),
      },
      { status: 200 }
    )
  }
}