/**
 * 🏗️ Root Layout — Complete Linear Experience
 */

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import CommandPalette from '@/components/ui/CommandPalette'
import CustomCursor from '@/components/ui/CustomCursor'
import LenisScroll from '@/components/ui/LenisScroll'
import ScrollProgress from '@/components/ui/ScrollProgress'
import NoiseTexture from '@/components/ui/NoiseTexture'
import GradientMesh from '@/components/ui/GradientMesh'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Micro-Mentor | AI-Powered Journaling Reimagined',
  description: 'Experience the future of journaling with AI-powered insights, beautiful design, and meaningful growth tracking.',
  keywords: ['journaling', 'AI', 'mindfulness', 'personal growth', 'mental health'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen">
        <LenisScroll>
          <GradientMesh />
          <NoiseTexture />
          <ScrollProgress />
          <CustomCursor />
          <CommandPalette />
          <Header />
          <main className="pt-20">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </LenisScroll>
      </body>
    </html>
  )
}