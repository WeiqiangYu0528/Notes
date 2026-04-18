import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Header } from '@/components/Header'
import { SearchDialog } from '@/components/SearchDialog'
import { buildSearchIndex } from '@/lib/search'
import { siteConfig } from '../../site.config'

export const dynamic = 'force-dynamic'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.title}`,
  },
  description: siteConfig.description,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const searchIndex = buildSearchIndex()

  return (
    <html lang="en" suppressHydrationWarning className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body>
        <ThemeProvider>
          <Header />
          <main className="max-w-3xl mx-auto px-6 pb-20">{children}</main>
          <SearchDialog index={searchIndex} />
        </ThemeProvider>
      </body>
    </html>
  )
}
