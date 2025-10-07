/**
 * 📔 Journal Entries Hook
 * Manages fetching and creating journal entries from Supabase
 */

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { JournalEntry } from '@/types'

export function useJournalEntries() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch all entries on mount
  useEffect(() => {
    fetchEntries()
  }, [])

  async function fetchEntries() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('journal_entries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20)

      if (error) throw error
      setEntries(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load entries')
    } finally {
      setLoading(false)
    }
  }

  // Create new journal entry
  async function createEntry(content: string, aiResponse: string, sentiment: string) {
    try {
      const { data, error } = await supabase
        .from('journal_entries')
        .insert([
          {
            content,
            ai_response: aiResponse,
            sentiment,
          },
        ])
        .select()
        .single()

      if (error) throw error
      
      // Add new entry to local state
      setEntries((prev) => [data, ...prev])
      return data
    } catch (err) {
      console.error('Failed to create entry:', err)
      throw err
    }
  }

  return {
    entries,
    loading,
    error,
    createEntry,
    refresh: fetchEntries,
  }
}