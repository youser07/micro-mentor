/**
 * 🧩 Central type definitions for Micro-Mentor
 * All shared TypeScript interfaces live here
 */

export interface JournalEntry {
    id: string
    user_id?: string
    content: string
    ai_response?: string
    sentiment?: 'positive' | 'neutral' | 'challenging' | null
    created_at: string
  }
  
  export interface ProgressData {
    current_streak: number
    total_entries: number
    weekly_count: number
    sentiment_distribution: {
      positive: number
      neutral: number
      challenging: number
    }
  }
  
  export interface AIResponseData {
    text: string
    sentiment: 'positive' | 'neutral' | 'challenging'
    color: string // hex color based on sentiment
  }
  
  export interface CursorPosition {
    x: number
    y: number
  }