/**
 * ✨ Animation Helpers & GSAP Timelines
 * Shared animation configurations for consistent motion design
 */

import gsap from 'gsap'

/**
 * Standard easing for organic, breathing motion
 */
export const breathingEase = 'power2.inOut'

/**
 * Page transition timeline - light wash effect
 * @param onComplete - Callback when transition finishes
 */
export function pageTransitionTimeline(onComplete?: () => void) {
  const tl = gsap.timeline({ onComplete })
  
  tl.to('.page-transition-overlay', {
    opacity: 1,
    duration: 0.4,
    ease: breathingEase,
  })
  .to('.page-transition-overlay', {
    opacity: 0,
    duration: 0.4,
    ease: breathingEase,
    delay: 0.1,
  })
  
  return tl
}

/**
 * Glow pulse animation for interactive elements
 */
export function glowPulse(element: HTMLElement, color: string) {
  gsap.to(element, {
    boxShadow: `0 0 40px ${color}, 0 0 80px ${color}`,
    duration: 1.5,
    ease: breathingEase,
    yoyo: true,
    repeat: -1,
  })
}

/**
 * Typing effect animation config for Framer Motion
 */
export const typingAnimation = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.02,
    },
  },
}

export const letterAnimation = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ease: breathingEase },
  },
}