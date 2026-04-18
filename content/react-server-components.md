---
title: Understanding React Server Components
date: '2026-03-25'
tags:
  - dev
  - react
summary: >-
  A deep dive into RSC architecture and how it changes the mental model for data
  fetching.
draft: true
---

## What Are Server Components?

React Server Components (RSC) run exclusively on the server — they are never sent to the client as JavaScript. This is fundamentally different from SSR, where components render on the server *and* hydrate on the client.

## The Mental Model Shift

In traditional React, components always hydrate client-side. With RSC:

- Server Components: render to HTML + RSC payload, zero client JS
- Client Components (`'use client'`): hydrate on the client as before

## Data Fetching

You can fetch data directly in a Server Component:

```tsx
async function NoteList() {
  const notes = await db.getNotes() // runs on server only
  return <ul>{notes.map(n => <li key={n.id}>{n.title}</li>)}</ul>
}
```

## Key Rules

- Server Components cannot use `useState`, `useEffect`, or event handlers
- Client Components can import Server Components as `children` but not vice versa
- The boundary is explicit: any file with `'use client'` at the top is a Client Component
