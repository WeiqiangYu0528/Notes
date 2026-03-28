# Notes Website — Design Spec

## Context

A personal notes website to organize technical notes, study material, blog posts, and personal knowledge — polished enough to share publicly. The design is inspired by [thariq.io](https://www.thariq.io), with a "Minimal Warm" aesthetic: serif typography, warm cream palette, gold accents, generous whitespace.

## Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Content:** Markdown files with YAML frontmatter
- **Content pipeline:** `gray-matter` (frontmatter) + `next-mdx-remote` (rendering) + `rehype-pretty-code` / Shiki (syntax highlighting) + `reading-time`
- **Search:** `fuse.js` (client-side fuzzy search, index built at compile time)

## Content Model

Notes are `.md` files in a `content/` directory at project root.

**Frontmatter schema:**

```yaml
---
title: "Understanding React Server Components"
date: "2026-03-25"
tags: ["dev", "react"]
summary: "A deep dive into RSC architecture"
draft: false
---
```

- `title` (required): Display title
- `date` (required): Publication date, ISO format
- `tags` (required): Array of tag strings
- `summary` (required): 1-2 sentence description shown in listings
- `draft` (optional, default false): Drafts are excluded from production builds

## Pages

### Homepage (`/`)

1. **Header** — site name (left), nav links ["notes", "tags", "about"] + theme toggle (right)
2. **Intro** — brief paragraph about the site/author, configurable in `site.config.ts`
3. **Tag filter pills** — "all" + dynamic tags from all notes. Client-side filtering, no page reload. Active tag highlighted with gold accent.
4. **Note list** — chronological (newest first), each item shows: title, date, reading time, tags. Subtle hover effect (opacity + translateY, 200ms ease).
5. **Search** — Cmd+K (or Ctrl+K) opens a modal search dialog. Fuzzy search across title, summary, tags, and content.

### Note page (`/notes/[slug]`)

1. **Header** — same as homepage
2. **Note meta** — title (large serif heading), date, reading time, tag pills
3. **Table of contents** — sticky sidebar on desktop (extracted from h2/h3 headings), collapses to expandable section on mobile
4. **Content** — rendered markdown with serif body text, syntax-highlighted code blocks (Shiki, theme matched to light/dark)
5. **Max content width** — ~680px for reading, ~960px total with TOC sidebar

### Tags page (`/tags`)

- List of all tags with note counts
- Click a tag to filter homepage by that tag (navigates to `/?tag=dev`)

### About page (`/about`)

- Static page rendered from `content/about.md` (same markdown pipeline as notes, but without date/tags metadata)

## Site Configuration

`site.config.ts` at project root:

```ts
export const siteConfig = {
  name: "Your Name",
  title: "Notes",
  description: "A place for my notes on software, learning, and everything in between.",
  url: "https://yoursite.com",
  nav: [
    { label: "notes", href: "/" },
    { label: "tags", href: "/tags" },
    { label: "about", href: "/about" },
  ],
}
```

## Visual Design System

### Light mode (Minimal Warm)

| Token           | Value      | Usage                     |
|-----------------|------------|---------------------------|
| `background`    | `#faf9f6`  | Page background           |
| `foreground`    | `#2c2c2c`  | Primary text              |
| `muted`         | `#888888`  | Secondary text, dates     |
| `accent`        | `#c9a96e`  | Gold — links, active tags |
| `border`        | `#e8e2d8`  | Dividers, card borders    |
| `card`          | `#f5f0e8`  | Hover backgrounds, pills  |

### Dark mode (Navy + Gold, ref: thariq.io professional)

| Token           | Value                  | Usage                     |
|-----------------|------------------------|---------------------------|
| `background`    | `hsl(215 35% 12%)`    | Page background (~#1a2634)|
| `foreground`    | `hsl(42 45% 95%)`     | Primary text (~#f5f1e8)   |
| `muted`         | `hsl(42 20% 65%)`     | Secondary text (~#a89e8a) |
| `accent`        | `hsl(43 65% 48%)`     | Gold (~#c4a847)           |
| `border`        | `hsl(215 20% 25%)`    | Dividers, card borders    |
| `card`          | `hsl(215 30% 15%)`    | Hover backgrounds         |

### Typography

- **Headings:** Serif — Lora or Playfair Display (Google Fonts)
- **Body:** Georgia, serif fallback stack
- **Code:** JetBrains Mono or system monospace
- **Base size:** 18px
- **Line height:** 1.7 (body), 1.3 (headings)

### Spacing & Motion

- Max content width: 680px (reading), 960px (with TOC)
- Generous vertical rhythm: 2rem+ between sections
- Note card hover: opacity 0.8 → 1, translateY(-1px), 200ms ease
- Theme toggle: smooth color transition, 300ms
- No flashy animations — refinement over flair

## File Structure

```
notes/
├── content/                    # Markdown notes
│   ├── react-server-components.md
│   ├── distributed-systems.md
│   └── about.md
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, theme provider
│   │   ├── page.tsx            # Homepage
│   │   ├── notes/[slug]/
│   │   │   └── page.tsx        # Note detail page
│   │   ├── tags/
│   │   │   └── page.tsx        # Tags listing
│   │   └── about/
│   │       └── page.tsx        # About page
│   ├── components/
│   │   ├── Header.tsx          # Site header + nav
│   │   ├── NoteCard.tsx        # Note list item
│   │   ├── TagFilter.tsx       # Tag pill filter bar
│   │   ├── SearchDialog.tsx    # Cmd+K search modal
│   │   ├── TableOfContents.tsx # Sticky TOC sidebar
│   │   ├── ThemeToggle.tsx     # Light/dark toggle
│   │   └── ThemeProvider.tsx   # next-themes provider
│   └── lib/
│       ├── notes.ts            # Content loading, parsing, sorting
│       └── search.ts           # Fuse.js search index builder
├── site.config.ts              # Site metadata & nav config
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Key Libraries

| Package              | Purpose                          |
|----------------------|----------------------------------|
| `next`               | Framework (v15, App Router)      |
| `tailwindcss`        | Utility-first CSS                |
| `gray-matter`        | Frontmatter parsing              |
| `next-mdx-remote`    | Markdown/MDX rendering in RSC    |
| `rehype-pretty-code` | Syntax highlighting (Shiki)      |
| `reading-time`       | Estimated read time              |
| `fuse.js`            | Client-side fuzzy search         |
| `next-themes`        | Theme management (dark/light)    |
| `@next/font` or `next/font` | Google Fonts (Lora)       |

## Verification Plan

1. **Build & run:** `npm run dev` — homepage loads with sample notes
2. **Content pipeline:** Add a `.md` file to `content/`, verify it appears in the note list and renders correctly at `/notes/[slug]`
3. **Tag filtering:** Click tag pills on homepage, verify list filters correctly
4. **Search:** Press Cmd+K, type a query, verify fuzzy matching works
5. **Theme toggle:** Switch between light/dark, verify colors match the design tokens above
6. **TOC:** Open a note with multiple headings, verify sticky TOC highlights current section on scroll
7. **Code highlighting:** Add a note with code blocks, verify syntax highlighting renders with correct theme
8. **Responsive:** Check mobile layout — TOC collapses, content reflows, tag pills wrap
9. **Draft filtering:** Set `draft: true` on a note, verify it's excluded from `npm run build` output
