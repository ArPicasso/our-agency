import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/i18n'

// ── FONTS — change here ───────────────────────────────────────────────────────
const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

// ── SEO META — change here ────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: 'Jorabek — Цифровые решения без границ',
    template: '%s | Jorabek Agency',
  },
  description:
    'Международное агентство веб-разработки и автоматизации. Команда из Узбекистана, России, Грузии и Германии. Создаём премиум сайты, SaaS-платформы и умную автоматизацию.',
  keywords: [
    'веб-разработка', 'web development', 'автоматизация', 'automation',
    'Next.js', 'агентство', 'agency', 'Jorabek', 'SaaS', 'Telegram бот',
    'международное агентство', 'international agency',
  ],
  authors: [{ name: 'Jorabek Agency' }],
  creator: 'Jorabek Agency',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    alternateLocale: 'en_US',
    url: 'https://jorabek.agency', // ← change to your domain
    siteName: 'Jorabek Agency',
    title: 'Jorabek — Цифровые решения без границ',
    description:
      'Международное агентство веб-разработки и автоматизации. Команда из 4 стран.',
    images: [
      {
        url: '/og-image.png', // ← add og-image.png to /public
        width: 1200,
        height: 630,
        alt: 'Jorabek Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jorabek — Цифровые решения без границ',
    description: 'Международное агентство веб-разработки и автоматизации.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0F0F0F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased overflow-x-hidden">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
