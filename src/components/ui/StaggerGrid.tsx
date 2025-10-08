/**
 * 🎬 Stagger Grid — Children animate in sequence
 */

'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface StaggerGridProps {
  children: ReactNode
  className?: string
  staggerDelay?: number
}

export default function StaggerGrid({ children, className = '', staggerDelay = 0.1 }: StaggerGridProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      className={className}
    >
      {Array.isArray(children) ? (
        children.map((child, i) => (
          <motion.div key={i} variants={item}>
            {child}
          </motion.div>
        ))
      ) : (
        <motion.div variants={item}>{children}</motion.div>
      )}
    </motion.div>
  )
}