/**
 * 📊 Progress Tracking Hook
 * Calculates user progress metrics from journal entries
 */

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { ProgressData, JournalEntry } from '@/types'

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>({
    current_streak: 0,
    total_entries: 0,
    weekly_count: 0,
    sentiment_distribution: {
      positive: 0,
      neutral: 0,
      challenging: 0,
    },
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    calculateProgress()
  }, [])

  async function calculateProgress() {
    try {
      setLoading(true)

      // Fetch all entries
      const { data: entries, error } = await supabase
        .from('journal_entries')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      if (!entries || entries.length === 0) {
        setLoading(false)
        return
      }

      // Calculate total entries
      const total_entries = entries.length

      // Calculate weekly count (last 7 days)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      const weekly_count = entries.filter(
        (entry: JournalEntry) => new Date(entry.created_at) >= weekAgo
      ).length

      // Calculate current streak (consecutive days)
      const current_streak = calculateStreak(entries)

      // Calculate sentiment distribution
      const sentiment_distribution = {
        positive: entries.filter((entry: JournalEntry) => entry.sentiment === 'positive').length,
        neutral: entries.filter((entry: JournalEntry) => entry.sentiment === 'neutral').length,
        challenging: entries.filter((entry: JournalEntry) => entry.sentiment === 'challenging').length,
      }

      setProgress({
        current_streak,
        total_entries,
        weekly_count,
        sentiment_distribution,
      })
    } catch (err) {
      console.error('Progress calculation error:', err)
    } finally {
      setLoading(false)
    }
  }

  function calculateStreak(entries: JournalEntry[]): number {
    if (entries.length === 0) return 0

    let streak = 1
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Check if there's an entry today or yesterday
    const latestEntry = new Date(entries[0].created_at)
    latestEntry.setHours(0, 0, 0, 0)
    
    const daysDiff = Math.floor((today.getTime() - latestEntry.getTime()) / (1000 * 60 * 60 * 24))
    
    if (daysDiff > 1) return 0 // Streak broken
    
    // Count consecutive days
    for (let i = 1; i < entries.length; i++) {
      const current = new Date(entries[i - 1].created_at)
      const previous = new Date(entries[i].created_at)
      current.setHours(0, 0, 0, 0)
      previous.setHours(0, 0, 0, 0)
      
      const diff = Math.floor((current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24))
      
      if (diff === 1) {
        streak++
      } else {
        break
      }
    }

    return streak
  }

  return { progress, loading, refresh: calculateProgress }
}