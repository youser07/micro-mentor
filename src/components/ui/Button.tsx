/**
 * 🔘 Reusable Button Component
 * Cosmic-styled button with glow effects
 */

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { motion, MotionProps } from 'framer-motion'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof MotionProps> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', children, className = '', ...props }, ref) => {
    const baseClasses =
      'px-6 py-3 rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary:
        'bg-gradient-to-r from-cosmic-teal to-cosmic-neon text-white hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]',
      secondary:
        'bg-cosmic-purple/30 text-cosmic-lavender border border-cosmic-lavender/50 hover:bg-cosmic-purple/50',
      ghost: 'text-cosmic-lavender hover:text-cosmic-neon',
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${baseClasses} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export default Button