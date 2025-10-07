/**
 * ✨ Page Transition Wrapper
 * GSAP-powered light wash effect between routes
 */

'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { pageTransitionTimeline } from '@/lib/animations'
import { motion } from 'framer-motion'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    // Trigger transition on route change
    pageTransitionTimeline()
  }, [pathname])

  return (
    <>
      {/* Transition overlay */}
      <div className="page-transition-overlay fixed inset-0 bg-gradient-to-br from-cosmic-indigo via-cosmic-purple to-cosmic-teal opacity-0 pointer-events-none z-50" />
      
      {/* Page content with fade-in */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </>
  )
}