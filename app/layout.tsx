import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lifestyle Matcher - Pyrénées-Orientales',
  description: 'Ontdek welke regio in de Pyrénées-Orientales het beste bij jou past',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  )
}

