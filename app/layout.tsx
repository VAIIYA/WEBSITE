import type { Metadata } from 'next'
import { getLocale, getDictionary } from '@/lib/i18n/server'
import { ogLocales } from '@/lib/i18n/config'
import { Instrument_Sans, Source_Serif_4 } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const sans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const serif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  axes: ['opsz'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vaiiya.vercel.app'

export function generateMetadata(): Metadata {
  const t = getDictionary()
  return {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'VAIIYA - We. As One.',
    template: '%s | VAIIYA',
  },
  description: t.meta.siteDescription,
  keywords: ['digital studio', 'Android apps', 'Android games', 'Google Play', 'mobile games', 'VAIIYA'],
  authors: [{ name: 'VAIIYA', url: siteUrl }],
  creator: 'VAIIYA',
  openGraph: {
    type: 'website',
    locale: ogLocales[getLocale()],
    url: siteUrl,
    siteName: 'VAIIYA',
    title: 'VAIIYA - We. As One.',
    description: t.meta.ogDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VAIIYA - We. As One.',
    description: t.meta.ogDescription,
    site: '@VAIIYA_MEDIA',
    creator: '@VAIIYA_MEDIA',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = getLocale()
  const t = getDictionary()
  return (
    <html lang={locale} className={`${sans.variable} ${serif.variable} ${GeistMono.variable}`}>
      <body className="bg-ivory text-ink m-0 p-0 antialiased flex flex-col min-h-screen">
        <Header locale={locale} t={t.nav} />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
