import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DEVISUAL - Creative Design Agency',
  description: 'Professional design agency specializing in logo design, branding, social media design, print design, and UI/UX. Transform your vision into stunning visuals.',
  keywords: ['design agency', 'logo design', 'branding', 'social media design', 'print design', 'UI design', 'web design', 'graphic design'],
  authors: [{ name: 'DEVISUAL' }],
  openGraph: {
    title: 'DEVISUAL - Creative Design Agency',
    description: 'Professional design agency specializing in logo design, branding, social media design, print design, and UI/UX.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DEVISUAL - Creative Design Agency',
    description: 'Professional design agency specializing in logo design, branding, social media design, print design, and UI/UX.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
