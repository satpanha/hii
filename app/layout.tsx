import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'

import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'] })
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Happy Valentine\'s Day',
  description: 'A special Valentine\'s Day message celebrating love and promises of flowers',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body style={{
        '--font-playfair': playfair.style.fontFamily,
        '--font-inter': inter.style.fontFamily,
      } as React.CSSProperties} className="font-sans antialiased">{children}</body>
    </html>
  )
}
