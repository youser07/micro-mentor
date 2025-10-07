/**
 * ✨ Cursor Halo Effect
 * Glowing particle halo that follows cursor
 */

'use client'

import { useEffect, useRef } from 'react'
import { useCursorPosition } from '@/hooks/useCursorPosition'
import gsap from 'gsap'

export default function CursorHalo() {
  const { x, y } = useCursorPosition()
  const haloRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!haloRef.current) return

    gsap.to(haloRef.current, {
      x: x - 50, // Center the 100px circle
      y: y - 50,
      duration: 0.6,
      ease: 'power2.out',
    })
  }, [x, y])

  return (
    <div
      ref={haloRef}
      className="fixed w-24 h-24 pointer-events-none z-40 mix-blend-screen"
      style={{ top: 0, left: 0 }}
    >
      <div className="w-full h-full rounded-full bg-gradient-radial from-cosmic-neon/40 to-transparent blur-xl animate-glow-pulse" />
    </div>
  )
}