/**
 * 🎨 Noise Texture Overlay — Subtle film grain effect
 */

'use client'

import { useEffect, useRef } from 'react'

export default function NoiseTexture() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = 300
    canvas.height = 300

    const imageData = ctx.createImageData(canvas.width, canvas.height)
    const buffer = new Uint32Array(imageData.data.buffer)

    const noise = () => {
      const len = buffer.length
      for (let i = 0; i < len; i++) {
        buffer[i] = ((Math.random() * 255) | 0) << 24
      }
      ctx.putImageData(imageData, 0, 0)
    }

    const interval = setInterval(noise, 50)
    noise()

    return () => clearInterval(interval)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-50 opacity-[0.03] mix-blend-overlay"
      style={{
        imageRendering: 'pixelated',
        filter: 'contrast(200%)',
      }}
    />
  )
}