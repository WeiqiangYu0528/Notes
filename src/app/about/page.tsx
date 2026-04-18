import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { User } from 'lucide-react'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  const filePath = path.join(process.cwd(), 'content', 'about.md')
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { content } = matter(raw)

  return (
    <>
      <div className="text-center mb-8">
        <div className="ornament mb-4 animate-fade-in animate-pulse-glow">✦</div>
        <h1 className="font-serif italic text-3xl text-fg mb-4 flex items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <User size={20} className="text-accent shrink-0" />
          About
        </h1>
        <div className="brush-divider w-24 mx-auto animate-line-grow origin-center" style={{ animationDelay: '200ms' }} />
      </div>
      <article className="prose-note animate-fade-up" style={{ animationDelay: '300ms' }}>
        <MDXRemote source={content} />
      </article>
    </>
  )
}
