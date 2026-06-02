
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Mac Senior Assist | Aide instantanée pour seniors sur Mac et Windows',
  description: 'Une solution simple et rassurante pour aider les seniors à utiliser leur ordinateur sans stress ni jargon technique. Assistance immédiate, sans rendez-vous.',
  openGraph: {
    title: 'Mac Senior Assist | Aide instantanée pour seniors',
    description: 'Une solution simple et rassurante pour aider les seniors à utiliser leur ordinateur sans stress ni jargon technique.',
    type: 'website'
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.className}>
      <body>{children}</body>
    </html>
  )
}
