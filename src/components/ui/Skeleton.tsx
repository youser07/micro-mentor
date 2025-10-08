/**
 * 💫 Loading Skeleton — Shimmer placeholder
 */

'use client'

import { motion } from 'framer-motion'

interface SkeletonProps {
  className?: string
  variant?: 'text' | 'rectangular' | 'circular'
}

export default function Skeleton({ className = '', variant = 'rectangular' }: SkeletonProps) {
  const baseClass = variant === 'circular' ? 'rounded-full' : variant === 'text' ? 'rounded h-4' : 'rounded-xl'
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${baseClass} bg-gradient-to-r from-dark-50 via-dark-100 to-dark-50 bg-[length:200%_100%] animate-shimmer ${className}`}
    />
  )
}