import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'Scrub — Privacy-First Text Redactor',
  description: 'Instantly detect and redact sensitive data from logs, configs, and support tickets. 100% client-side — nothing leaves your browser.',
  keywords: ['text redactor', 'log scrubber', 'PII redaction', 'privacy tool', 'sensitive data', 'developer tool'],
  openGraph: {
    title: 'Scrub — Privacy-First Text Redactor',
    description: 'Instantly detect and redact sensitive data. 100% client-side.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  )
}
