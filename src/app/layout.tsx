import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Deep Ghosh — AI Engineer & Agentic AI Developer',
  description:
    'Engineering the Future with AI, LLMs & Agentic Systems. Personal digital workspace of Deep Ghosh, an AI Engineer and Agentic AI Developer based in Kolkata, India.',
  keywords: [
    'Deep Ghosh',
    'AI Engineer',
    'Agentic AI Developer',
    'LLM Applications',
    'RAG Systems',
    'Full-Stack Developer',
    'Kolkata',
    'Machine Learning',
  ],
  authors: [{ name: 'Deep Ghosh' }],
  creator: 'Deep Ghosh',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Deep Ghosh — AI Engineer & Agentic AI Developer',
    description: 'Engineering the Future with AI, LLMs & Agentic Systems.',
    siteName: 'Deep Ghosh — The Developer Dimension',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deep Ghosh — AI Engineer & Agentic AI Developer',
    description: 'Engineering the Future with AI, LLMs & Agentic Systems.',
  },
}

export const viewport: Viewport = {
  themeColor: '#08090D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg-primary text-text-primary antialiased font-body">
        {children}
      </body>
    </html>
  )
}
