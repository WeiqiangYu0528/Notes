import type { Metadata } from 'next'
import { Lora } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Header } from '@/components/Header'
import { SearchDialog } from '@/components/SearchDialog'
import { buildSearchIndex } from '@/lib/search'
import { siteConfig } from '../../site.config'

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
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
    <html lang="en" suppressHydrationWarning className={lora.variable}>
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
