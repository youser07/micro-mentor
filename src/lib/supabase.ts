/**
 * 🗄️ Supabase Client Configuration
 * Handles database connection with validation
 */

import { createClient } from '@supabase/supabase-js'

// Validate that environment variables exist
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    '❌ Missing Supabase credentials. Please check your .env.local file and ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.'
  )
}

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * 📝 Database Setup Instructions:
 * 
 * Run this SQL in your Supabase SQL Editor to create the journal_entries table:
 * 
 * CREATE TABLE journal_entries (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   user_id UUID,
 *   content TEXT NOT NULL,
 *   ai_response TEXT,
 *   sentiment TEXT CHECK (sentiment IN ('positive', 'neutral', 'challenging')),
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 * 
 * CREATE INDEX idx_created_at ON journal_entries(created_at DESC);
 */