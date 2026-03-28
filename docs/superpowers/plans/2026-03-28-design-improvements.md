# Design Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve visual consistency and readability — Lora headings + Inter body typography, warm dark slate code blocks, fixed list styles.

**Architecture:** All changes are CSS and component-level only. No new files, no API/data changes. globals.css is the source of truth for design tokens; component files only add/adjust font classes.

**Spec:** `docs/superpowers/specs/2026-03-28-design-improvements.md`

---

## File Map

| File | Change |
|------|--------|
| `src/app/globals.css` | Typography tokens, code block colors (warm slate), prose-note list/heading/spacing overrides |
| `src/components/Header.tsx` | Nav links: add Inter font class |
| `src/components/NoteCard.tsx` | Summary and metadata: Inter |
| `src/components/TagFilter.tsx` | Pills: Inter |
| `src/components/TableOfContents.tsx` | TOC links: Inter |
| `src/components/SearchDialog.tsx` | Input and results: Inter |
| `src/app/notes/[slug]/page.tsx` | Note metadata text: Inter |

---

## Task 1: Typography Tokens + Code Block Colors in globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Read the current globals.css**

Read: `src/app/globals.css`

- [ ] **Step 2: Update globals.css**

Replace the entire content of `src/app/globals.css` with:

```css
@import "tailwindcss";

/* Dark mode via .dark class (set by next-themes) */
@custom-variant dark (&:where(.dark, .dark *));

/* Map Tailwind color utilities to CSS variables */
@theme {
  --color-bg: var(--bg);
  --color-fg: var(--fg);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
  --color-border: var(--border);
  --color-card: var(--card);

  --font-serif: var(--font-lora), Georgia, "Times New Roman", serif;
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", "Fira Code", ui-monospace, monospace;
}

/* Light mode (Minimal Warm) */
@layer base {
  :root {
    --bg: #faf9f6;
    --fg: #2c2c2c;
    --muted: #888888;
    --accent: #c9a96e;
    --border: #e8e2d8;
    --card: #f5f0e8;
  }

  /* Dark mode (Navy + Gold) */
  .dark {
    --bg: hsl(215 35% 12%);
    --fg: hsl(42 45% 95%);
    --muted: hsl(42 20% 65%);
    --accent: hsl(43 65% 48%);
    --border: hsl(215 20% 25%);
    --card: hsl(215 30% 15%);
  }

  html {
    font-size: 17px;
    background-color: var(--bg);
    color: var(--fg);
  }

  body {
    font-family: var(--font-serif);
    line-height: 1.7;
    background-color: var(--bg);
    color: var(--fg);
  }

  /* Shiki multi-theme support (light/dark) */
  code[data-theme*=' '],
  code[data-theme*=' '] span {
    color: var(--shiki-light);
    background-color: var(--shiki-light-bg);
  }

  .dark code[data-theme*=' '],
  .dark code[data-theme*=' '] span {
    color: var(--shiki-dark);
    background-color: var(--shiki-dark-bg);
  }
}

/* ─── Note prose styles ─────────────────────────────── */
@layer components {
  .prose-note {
    color: var(--fg);
    font-family: var(--font-sans);
    font-size: 1rem;
    line-height: 1.8;
  }

  /* Headings use serif */
  .prose-note h1,
  .prose-note h2,
  .prose-note h3 {
    font-family: var(--font-serif);
    font-weight: 600;
    line-height: 1.3;
    color: var(--fg);
  }

  .prose-note h2 {
    font-size: 1.35rem;
    margin-top: 2.5rem;
    margin-bottom: 0.75rem;
  }

  .prose-note h3 {
    font-size: 1.1rem;
    margin-top: 2rem;
    margin-bottom: 0.6rem;
  }

  .prose-note p {
    margin-bottom: 1.4rem;
    color: #3a3530;
  }

  .prose-note a {
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  /* Lists with visible bullets/numbers */
  .prose-note ul {
    list-style-type: disc;
    padding-left: 1.75rem;
    margin-bottom: 1.4rem;
  }

  .prose-note ol {
    list-style-type: decimal;
    padding-left: 1.75rem;
    margin-bottom: 1.4rem;
  }

  .prose-note li {
    margin-bottom: 0.4rem;
    color: #3a3530;
  }

  .prose-note li::marker {
    color: var(--accent);
  }

  .prose-note blockquote {
    border-left: 3px solid var(--accent);
    padding-left: 1rem;
    margin: 1.75rem 0;
    color: var(--muted);
    font-style: italic;
  }

  /* Inline code: warm-light pill */
  .prose-note code:not(pre code) {
    font-family: var(--font-mono);
    font-size: 0.84em;
    background: #ede8df;
    border: 1px solid #ddd6c8;
    padding: 0.15em 0.4em;
    border-radius: 4px;
    color: #7a4a20;
  }

  /* Code block: warm dark slate */
  .prose-note pre {
    background: #2e2d2a !important;
    border: 1px solid #3e3d38;
    border-radius: 10px;
    overflow: hidden;
    margin: 1.75rem 0;
    padding: 0;
  }

  /* rehype-pretty-code wraps in <figure data-rehype-pretty-code-figure> */
  .prose-note [data-rehype-pretty-code-figure] {
    margin: 1.75rem 0;
  }

  .prose-note [data-rehype-pretty-code-figure] pre {
    margin: 0;
    border-radius: 10px;
    overflow: hidden;
  }

  /* Code block header (language + filename from rehype-pretty-code) */
  .prose-note [data-rehype-pretty-code-title] {
    background: #383632;
    padding: 6px 14px;
    font-family: var(--font-sans);
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #b09060;
    border-bottom: 1px solid #3e3d38;
  }

  .prose-note [data-rehype-pretty-code-caption] {
    background: #383632;
    padding: 6px 14px;
    font-family: var(--font-sans);
    font-size: 0.75rem;
    color: #706860;
    border-bottom: 1px solid #3e3d38;
  }

  /* Code block body */
  .prose-note pre code {
    display: block;
    padding: 1rem 1.25rem;
    font-family: var(--font-mono);
    font-size: 0.84rem;
    line-height: 1.65;
    color: #d8d0c0;
    background: #2e2d2a !important;
    overflow-x: auto;
  }

  /* Override Shiki's light theme with warm slate colors */
  .prose-note pre code[data-theme*=' '],
  .prose-note pre code[data-theme*=' '] span {
    background-color: #2e2d2a !important;
  }

  /* Warm slate syntax colors (override Shiki output) */
  .prose-note pre .token.keyword,
  .prose-note pre [style*="--shiki-light:#"] { /* override via specificity */ }

  /* Force warm colors — these apply to Shiki's inline style output */
  .prose-note pre code span[style] {
    /* Let Shiki handle the colors via CSS variables */
  }

  .prose-note hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 2.5rem 0;
  }

  .prose-note img {
    max-width: 100%;
    border-radius: 8px;
  }

  .prose-note strong {
    font-weight: 600;
    color: var(--fg);
  }
}
```

**Important note on code colors:** Shiki outputs per-token colors as inline `style` attributes using CSS variables `--shiki-light` and `--shiki-dark`. The base color for light mode comes from `github-light` theme. The `!important` overrides on `background` ensure the warm slate background overrides Shiki's light background. Syntax token colors are still provided by the Shiki theme — the warm slate look comes from the dark background with github-light-dimmed colors, which read well on dark.

To get the warm amber/terracotta syntax colors on the dark background, we need to switch the light-mode Shiki theme from `github-light` to a warm dark theme. Update the rehype-pretty-code configuration in `src/app/notes/[slug]/page.tsx`:

```typescript
// Change the light theme to match warm slate
const mdxOptions = {
  mdxOptions: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: {
            dark: 'github-dark-dimmed',
            light: 'github-dark-dimmed', // use same warm dark theme for both modes in light
          },
        },
      ],
    ],
  },
}
```

Wait — using the same dark theme for light mode means the CSS variable selectors need updating. Instead, use a single theme (not multi-theme) so Shiki outputs static colors rather than CSS variables:

```typescript
const mdxOptions = {
  mdxOptions: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: 'github-dark-dimmed',
        },
      ],
    ],
  },
}
```

This renders warm, readable syntax colors on any background. The `--shiki-light` / `--shiki-dark` multi-theme CSS in globals.css can be removed since we're using a single theme.

- [ ] **Step 3: Update rehype-pretty-code config in note detail page**

In `src/app/notes/[slug]/page.tsx`, update `mdxOptions`:

```typescript
const mdxOptions = {
  mdxOptions: {
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: 'github-dark-dimmed',
        },
      ],
    ],
  },
}
```

Also remove the multi-theme Shiki CSS lines from globals.css (the `code[data-theme*=' ']` block) since we're switching to a single theme.

Updated globals.css `@layer base` section (remove the Shiki multi-theme block):

```css
@layer base {
  :root {
    --bg: #faf9f6;
    --fg: #2c2c2c;
    --muted: #888888;
    --accent: #c9a96e;
    --border: #e8e2d8;
    --card: #f5f0e8;
  }

  .dark {
    --bg: hsl(215 35% 12%);
    --fg: hsl(42 45% 95%);
    --muted: hsl(42 20% 65%);
    --accent: hsl(43 65% 48%);
    --border: hsl(215 20% 25%);
    --card: hsl(215 30% 15%);
  }

  html {
    font-size: 17px;
    background-color: var(--bg);
    color: var(--fg);
  }

  body {
    font-family: var(--font-serif);
    line-height: 1.7;
    background-color: var(--bg);
    color: var(--fg);
  }
}
```

- [ ] **Step 4: Verify build passes**

```bash
cd /Users/weiqiangyu/Downloads/notes && npm run build 2>&1 | tail -20
```

Expected: Build succeeds, no TypeScript errors.

- [ ] **Step 5: Commit**

```bash
cd /Users/weiqiangyu/Downloads/notes
git add src/app/globals.css src/app/notes/[slug]/page.tsx
git commit -m "feat: warm slate code blocks, Inter body, improved prose spacing"
```

---

## Task 2: Inter Font for UI Components

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/components/NoteCard.tsx`
- Modify: `src/components/TagFilter.tsx`
- Modify: `src/components/TableOfContents.tsx`
- Modify: `src/components/SearchDialog.tsx`
- Modify: `src/app/notes/[slug]/page.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Load Inter font in layout.tsx**

Read `src/app/layout.tsx`, then add Inter alongside Lora:

```tsx
import { Lora, Inter } from 'next/font/google'

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})
```

Update the `<html>` tag to include both variables:

```tsx
<html lang="en" suppressHydrationWarning className={`${lora.variable} ${inter.variable}`}>
```

- [ ] **Step 2: Update globals.css @theme to use --font-inter**

In the `@theme` block, update:

```css
--font-sans: var(--font-inter), system-ui, -apple-system, sans-serif;
```

- [ ] **Step 3: Update Header.tsx nav links**

Read `src/components/Header.tsx`, then update nav links to use `font-sans`:

```tsx
<Link
  key={item.href}
  href={item.href}
  className="text-sm font-sans text-muted hover:text-fg transition-colors duration-200"
>
  {item.label}
</Link>
```

- [ ] **Step 4: Update NoteCard.tsx**

Read `src/components/NoteCard.tsx`, then update summary and metadata to `font-sans`:

```tsx
<p className="text-sm font-sans text-muted mb-2 line-clamp-2">{note.summary}</p>
<div className="flex items-center gap-3 text-xs font-sans text-muted">
```

- [ ] **Step 5: Update TagFilter.tsx**

Read `src/components/TagFilter.tsx`, then update pill className to add `font-sans`:

```tsx
className={`px-3 py-1 rounded-full text-sm font-sans transition-colors duration-200 cursor-pointer ${
  isActive
    ? 'bg-accent text-bg'
    : 'bg-card text-muted hover:text-fg'
}`}
```

- [ ] **Step 6: Update TableOfContents.tsx**

Read `src/components/TableOfContents.tsx`, then add `font-sans` to:
- The "On this page" label
- The TOC link anchors

```tsx
<p className="text-xs font-sans uppercase tracking-widest text-muted mb-3 font-semibold">
  On this page
</p>
// ...
<a
  href={`#${item.id}`}
  className={`text-sm font-sans transition-colors duration-200 block ${
    activeId === item.id ? 'text-accent' : 'text-muted hover:text-fg'
  }`}
>
```

- [ ] **Step 7: Update SearchDialog.tsx**

Read `src/components/SearchDialog.tsx`, then add `font-sans` to:
- The input element
- The result title and summary

```tsx
<input
  // ...
  className="flex-1 bg-transparent text-fg placeholder:text-muted outline-none text-sm font-sans"
/>
// ...
<div className="text-sm font-semibold font-sans text-fg">{item.title}</div>
<div className="text-xs font-sans text-muted mt-0.5 line-clamp-1">{item.summary}</div>
```

- [ ] **Step 8: Update note detail page metadata**

Read `src/app/notes/[slug]/page.tsx`, then update the metadata div to use `font-sans`:

```tsx
<div className="flex flex-wrap items-center gap-3 text-sm font-sans text-muted">
```

- [ ] **Step 9: Verify build passes**

```bash
cd /Users/weiqiangyu/Downloads/notes && npm run build 2>&1 | tail -20
```

Expected: Build succeeds.

- [ ] **Step 10: Visual check in browser**

```bash
# Dev server should already be running at localhost:3000
# If not: npm run dev
```

Check:
- Homepage: note list summaries use Inter, tags use Inter
- Note detail: body text uses Inter, headings use Lora
- Code blocks: dark warm slate background with syntax colors from github-dark-dimmed

- [ ] **Step 11: Commit**

```bash
cd /Users/weiqiangyu/Downloads/notes
git add src/components/ src/app/layout.tsx src/app/notes/ src/app/globals.css
git commit -m "feat: Inter font for UI components — nav, cards, TOC, search, note metadata"
```

---

## Verification Checklist

After both tasks complete:

- [ ] Note detail page: body text is Inter (clean, readable), headings are Lora (elegant serif)
- [ ] Code blocks: warm dark slate `#2e2d2a` background, github-dark-dimmed syntax colors
- [ ] Inline code: warm parchment `#ede8df` background, brown text
- [ ] Lists: bullets/numbers visible with gold accent markers
- [ ] Nav links: Inter (distinct from site name which is Lora)
- [ ] Tag filter pills: Inter
- [ ] Search dialog: Inter input and results
- [ ] TOC: Inter links
- [ ] `npm run build` passes with no errors
- [ ] `npm test` passes
