import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Luxe & Co. Salon | Premium Hair & Beauty Studio',
  description:
    'Experience premium hair styling, coloring, and luxury beauty rituals at Luxe & Co. Salon. Award-winning stylists, 4.9★ rated. Book your appointment on WhatsApp today.',
  generator: 'v0.app',
  keywords: [
    'luxury salon',
    'hair salon',
    'hair coloring',
    'balayage',
    'haircuts',
    'beauty salon',
    'Ahmedabad salon',
  ],
  openGraph: {
    title: 'Luxe & Co. Salon | Premium Hair & Beauty Studio',
    description:
      'Premium hair styling, coloring, and luxury beauty rituals tailored exclusively for you.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1A1A1A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} bg-background scroll-smooth`}
    >
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
