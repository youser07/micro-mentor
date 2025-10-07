/**
 * 📖 About Page
 * Scroll-reveal narrative story
 */

'use client'

import ScrollReveal from '@/components/about/ScrollReveal'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-6 py-16 min-h-screen">
      <div className="max-w-3xl mx-auto space-y-24">
        {/* Hero */}
        <ScrollReveal>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cosmic-teal to-cosmic-lavender bg-clip-text text-transparent">
            About Micro‑Mentor
          </h1>
        </ScrollReveal>

        {/* Story Section 1 */}
        <ScrollReveal delay={0.2}>
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-cosmic-lavender">
              A Space for Inner Growth
            </h2>
            <p className="text-lg text-cosmic-lavender/70 leading-relaxed">
              Micro-Mentor was created for anyone seeking a moment of calm reflection in a chaotic
              world. We believe that small, consistent acts of self-awareness lead to profound
              transformation.
            </p>
          </div>
        </ScrollReveal>

        {/* Story Section 2 */}
        <ScrollReveal delay={0.3}>
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-cosmic-lavender">
              How It Works
            </h2>
            <p className="text-lg text-cosmic-lavender/70 leading-relaxed">
              Write your thoughts in the Journal. Our AI companion reads between the lines,
              offering compassionate insights tailored to your emotional landscape. Track your
              progress, build streaks, and watch your inner world illuminate.
            </p>
          </div>
        </ScrollReveal>

        {/* Story Section 3 */}
        <ScrollReveal delay={0.4}>
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-cosmic-lavender">
              Privacy First
            </h2>
            <p className="text-lg text-cosmic-lavender/70 leading-relaxed">
              Your journal entries are stored securely and privately. We never share your data.
              This is your sanctuary — safe, encrypted, and entirely yours.
            </p>
          </div>
        </ScrollReveal>

        {/* Story Section 4 */}
        <ScrollReveal delay={0.5}>
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-cosmic-lavender">
              Built with Love
            </h2>
            <p className="text-lg text-cosmic-lavender/70 leading-relaxed">
              Micro-Mentor combines cutting-edge AI, thoughtful design, and a deep respect for
              your inner journey. Every color, animation, and word was crafted to feel like a
              warm embrace.
            </p>
          </div>
        </ScrollReveal>

        {/* Closing */}
        <ScrollReveal delay={0.6}>
          <div className="text-center pt-12">
            <p className="text-2xl text-cosmic-lavender/80 italic">
              Welcome home. 💜
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}