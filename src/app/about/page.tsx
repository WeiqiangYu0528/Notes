import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  const filePath = path.join(process.cwd(), 'content', 'about.md')
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { content } = matter(raw)

  return (
    <article className="prose-note">
      <MDXRemote source={content} />
    </article>
  )
}
