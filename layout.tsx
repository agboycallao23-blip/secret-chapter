import type { Metadata, Viewport } from 'next'
import { EB_Garamond, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _ebGaramond = EB_Garamond({ subsets: ['latin'], weight: ['400', '500', '600', '700'] })
const _playfairDisplay = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800', '900'] })

export const metadata: Metadata = {
  title: 'Secret Chapter | Send a Secret Chapter',
  description: 'Write a secret message to someone special, sealed within the pages of a vintage book.',
}

export const viewport: Viewport = {
  themeColor: '#8b4513',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
