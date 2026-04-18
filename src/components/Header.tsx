import Link from 'next/link'
import { Feather } from 'lucide-react'
import { siteConfig } from '../../site.config'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="pt-6 pb-5 border-b border-border/50 mb-12">
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-serif text-lg font-semibold italic text-fg hover:text-accent transition-colors duration-200"
          >
            <Feather size={14} className="text-accent shrink-0" />
            {siteConfig.name}
          </Link>
          <nav className="flex items-center gap-1">
            {siteConfig.nav.map((item, index) => (
              <span key={item.href} className="flex items-center">
                {index > 0 && (
                  <span className="text-border/70 mx-2.5 select-none text-xs">✦</span>
                )}
                <Link
                  href={item.href}
                  className="font-serif italic text-sm text-muted hover:text-accent transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </span>
            ))}
            <span className="text-border/70 mx-2.5 select-none text-xs">✦</span>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  )
}
