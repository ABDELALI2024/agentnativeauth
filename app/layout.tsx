import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://agentnativeauth.com'),
  title: 'AgentNativeAuth.com — AI Agent Identity Domain for Acquisition',
  description: 'AgentNativeAuth.com is a domain name offered for acquisition, suited to a brand or product focused on AI agent identity, authentication, authorization, or security. The domain itself is not an authentication service.',
  keywords: ['AI agent identity', 'AI agent authentication', 'agent authorization', 'agentic AI security', 'domain acquisition'],
  category: 'Domain name acquisition',
  applicationName: 'AgentNativeAuth.com',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'AgentNativeAuth.com — AI Agent Identity Domain',
    description: 'AgentNativeAuth.com is a domain name offered for acquisition, suited to a brand or product focused on AI agent identity, authentication, authorization, or security.',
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
    title: 'AgentNativeAuth.com — AI Agent Identity Domain',
    description: 'Domain name offered for acquisition. Suited to a brand focused on AI agent identity, authentication, authorization, or security.',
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
