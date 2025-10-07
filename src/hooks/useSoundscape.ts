/**
 * 🔊 Ambient Soundscape Hook
 * Manages optional background audio with accessibility toggle
 */

import { useState, useEffect, useRef } from 'react'

export function useSoundscape() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element (you can add your own ambient-pad.mp3 to /public/audio/)
    audioRef.current = new Audio('/audio/ambient-pad.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.3 // Gentle volume

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  function toggle() {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch((err) => {
        console.warn('Audio playback failed:', err)
      })
    }
    setIsPlaying(!isPlaying)
  }

  return { isPlaying, toggle }
}