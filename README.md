# Snus O'Clock — Concept Redesign

A premium single-page redesign concept for snusoclock.com, built to pitch.

## Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** — design tokens, dark mode via `.dark` class
- **Framer Motion** — entrance staggers, scroll-linked parallax, countdown flips, micro-interactions
- **Lenis** — buttery smooth scrolling (respects `prefers-reduced-motion`)

## Features

- Dark mode by default with animated light/dark toggle (persisted in `localStorage`)
- Glassmorphism surfaces throughout (`.glass` / `.glass-strong` utilities)
- 18+ age gate (session-persisted)
- Real products, prices and photography from the existing store
- Live £1.99 deal countdown to midnight
- Working add-to-basket demo with toast + badge
- Fully responsive, keyboard accessible, reduced-motion safe

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # single self-contained dist/index.html (easy to share)
```
