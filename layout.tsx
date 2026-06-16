import type { Metadata, Viewport } from 'next'
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { SITE } from '@/lib/constants'

/* ─── Google Fonts ─── */
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jakarta',
  display: 'swap',
})

/* ─── Viewport ─── */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07090E',
}

/* ─── Root metadata ─── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Yazılım, Web Tasarım & Dijital Reklam Ajansı`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'web tasarım ankara',
    'yazılım geliştirme ankara',
    'mobil uygulama geliştirme',
    'dijital reklam yönetimi',
    'SEO hizmetleri ankara',
    'sosyal medya yönetimi',
    'telekomünikasyon çözümleri',
    'dijital dönüşüm danışmanlığı',
    'neksus dijital',
    'kurumsal web sitesi',
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Yazılım, Web Tasarım & Dijital Reklam`,
    description: SITE.description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Premium Dijital Ajans`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Premium Dijital Çözümler`,
    description: SITE.description,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: SITE.url,
  },
}

/* ─── Layout ─── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="tr"
      className={`${outfit.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head />
      <body>{children}</body>
    </html>
  )
}
