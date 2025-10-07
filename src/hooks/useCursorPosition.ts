/**
 * 🖱️ Cursor Position Tracker
 * Tracks mouse position for interactive halo effects
 */

import { useState, useEffect } from 'react'
import { CursorPosition } from '@/types'

export function useCursorPosition(): CursorPosition {
  const [position, setPosition] = useState<CursorPosition>({ x: 0, y: 0 })

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', updatePosition)
    return () => window.removeEventListener('mousemove', updatePosition)
  }, [])

  return position
}