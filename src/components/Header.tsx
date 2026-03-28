import Link from 'next/link'
import { siteConfig } from '../../site.config'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="py-6 border-b border-border mb-12">
      <div className="max-w-3xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-lg font-semibold text-fg hover:text-accent transition-colors duration-200"
        >
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-6">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-sans text-muted hover:text-fg transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
