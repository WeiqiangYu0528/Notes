# Notes Website — Design Improvements Spec

## Context

The notes website is built and functional. This spec covers visual improvements to make the site more comfortable to read, with better typographic hierarchy and a code block treatment that integrates cleanly with the warm cream palette.

## Problems to Solve

1. **Code blocks lack visual integration** — the current light beige code background (`#ede8df`) is too close to the page background, providing no clear visual separation. Syntax highlighting exists but looks flat.
2. **Typography monotony** — all text uses Lora serif, making it hard to distinguish headings from body text and UI elements from content.
3. **Missing list styles** — `.prose-note ul/ol` don't show bullet points or numbers.
4. **Heading sizes feel uniform** — h2/h3 in prose need more size contrast.

## Design Decisions

### Typography System

**Lora serif** — headings only (note title, h2, h3, site name)
**Inter sans-serif** — body text, metadata, nav links, tag labels, search input, table of contents

This creates clear visual hierarchy: serif for structure/titles, sans-serif for readable body content. The contrast between the two typefaces makes the page easier to scan.

| Element | Font | Size | Weight | Color |
|---------|------|------|--------|-------|
| Site name | Lora | 18px | 600 | `--fg` |
| Nav links | Inter | 13px | 400 | `--muted` |
| Note title (h1) | Lora | 30px | 600 | `--fg` |
| Metadata (date, time, tags) | Inter | 13px | 400 | `--muted` |
| Section heading (h2) | Lora | 22px | 600 | `--fg` |
| Sub-heading (h3) | Lora | 18px | 600 | `--fg` |
| Body text | Inter | 17px | 400 | `#3a3530` (slightly warmer than `--fg`) |
| Inline code | JetBrains Mono | 14px | 400 | `#7a4a20` on `#ede8df` bg |
| TOC links | Inter | 13px | 400 | `--muted` |
| Note list title | Lora | 15px | 600 | `--fg` |
| Note list summary | Inter | 13px | 400 | `--muted` |
| Tag pills | Inter | 12px | 400 | — |

### Code Block Treatment

**Warm Dark Slate** — background `#2e2d2a` (warm charcoal, not cold black)

| Element | Light mode | Dark mode |
|---------|-----------|-----------|
| Block background | `#2e2d2a` | `#1e1d1a` |
| Block border | `#3e3d38` | `#2e2d28` |
| Header background | `#383632` | `#282724` |
| Header lang label | `#b09060` | `#a08050` |
| Header filename | `#706860` | `#605850` |
| Code text | `#d8d0c0` | `#e0d8c8` |
| Keywords | `#c8a858` (warm amber) | same |
| Functions | `#d4886a` (terracotta) | same |
| Strings | `#8ab878` (sage green) | same |
| Comments | `#706858` italic | same |
| Numbers | `#c8a858` | same |

The warm charcoal `#2e2d2a` is warm-toned (slightly brown undertone), distinct from cool gray or blue-black code blocks. The syntax colors stay in the warm palette: amber, terracotta, sage.

**Note:** Shiki (via rehype-pretty-code) handles the actual per-language syntax highlighting. The custom theme overrides the Shiki output colors in globals.css using `--shiki-light` / `--shiki-dark` CSS variable injection. Since the design uses a unified "warm slate" theme for light mode (not the default Shiki light theme), we'll use a Shiki theme as a base and override the key colors.

### Inline Code

Stays warm-light: background `#ede8df`, border `1px solid #ddd6c8`, text `#7a4a20`. Small radius (4px), `0.85em` size. This differentiates it from block code.

### List Styles

```css
.prose-note ul { list-style-type: disc; padding-left: 1.75rem; }
.prose-note ol { list-style-type: decimal; padding-left: 1.75rem; }
.prose-note li::marker { color: var(--accent); }
```

### Spacing & Rhythm

- Body font-size: `17px` (slightly smaller than current 18px on `html` root — keeps lines from feeling too heavy)
- Line-height: `1.8` for body (Inter at 17px needs a touch more breathing room than Lora)
- H2 margin-top: `2.5rem`, H3 margin-top: `2rem`
- Paragraph margin-bottom: `1.4rem`
- Code block margin: `1.75rem 0`

## Files to Modify

| File | Change |
|------|--------|
| `src/app/globals.css` | Typography system, code block colors, prose-note overrides, list styles |
| `src/components/Header.tsx` | Nav links → Inter font |
| `src/components/NoteCard.tsx` | Summary text → Inter; date/tags → Inter |
| `src/components/TagFilter.tsx` | Pills → Inter |
| `src/components/TableOfContents.tsx` | TOC text → Inter |
| `src/components/SearchDialog.tsx` | Search input/results → Inter |
| `src/app/notes/[slug]/page.tsx` | Note metadata → Inter; body font class update |

## Non-Goals

- No layout changes (max-width, sidebar, TOC behavior remain the same)
- No color palette changes (warm cream + gold accent stays)
- No dark mode changes (dark mode tokens already good)
- No new components
