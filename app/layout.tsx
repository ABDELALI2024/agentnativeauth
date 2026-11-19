import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://agentnativeauth.com'),
  title: 'AgentNativeAuth.com — Premium AI Agent Identity Domain',
  description: 'AgentNativeAuth.com is available for acquisition. A premium domain for the future of AI agent identity, authentication, and security.',
  applicationName: 'AgentNativeAuth.com',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AgentNativeAuth.com — The Future of AI Agent Authentication',
    description: 'A premium domain for the future of AI agent identity, authentication, and security. Available for acquisition.',
    url: 'https://agentnativeauth.com',
    siteName: 'AgentNativeAuth.com',
    type: 'website',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'AgentNativeAuth.com — AI agent identity and authentication domain',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentNativeAuth.com — Premium AI Agent Identity Domain',
    description: 'A premium domain for the future of AI agent identity, authentication, and security.',
    images: ['/opengraph-image'],
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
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
  colorScheme: 'dark',
  themeColor: '#080c19',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
