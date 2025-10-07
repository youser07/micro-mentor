/**
 * 🏗️ Root Layout
 * Shared layout wrapper for all pages
 */

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Micro-Mentor | AI-Powered Habit Growth Companion',
  description: 'A cosmic, immersive journaling experience that helps you grow one reflection at a time.',
  keywords: ['journaling', 'AI', 'habit tracking', 'mindfulness', 'personal growth'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-20">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  )
}