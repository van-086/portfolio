---
title: "Tailwind CSS setup and habits"
slug: "tailwind-setup"
tech: "Frontend"
level: "Beginner"
date: "2026-12-11"
tags: ["css", "tailwind", "vite"]
summary: "Adding Tailwind CSS v4 to a Vite project, custom theme colors, and the mistake that makes classes disappear."
---

## What it is

Tailwind is a CSS framework of small utility classes (`flex`, `p-4`, `text-lg`) that you combine in your HTML instead of writing CSS files.

## Setup with Vite (Tailwind v4)

```bash
npm install tailwindcss @tailwindcss/vite
```

```ts vite.config.ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

```css src/style.css
@import "tailwindcss";

@theme {
  --color-brand: #c8f65d;    /* creates bg-brand, text-brand, border-brand… */
  --font-display: "Space Grotesk", sans-serif;
}
```

Next.js and Laravel starter kits can set Tailwind up for you during installation.

## Example

```html
<button class="rounded-full bg-brand px-6 py-3 font-semibold text-black hover:bg-white md:px-8">
  Get in touch
</button>
```

`md:` applies from the medium breakpoint up, `hover:` on hover, `dark:` in dark mode.

## Common errors

| Problem | Fix |
|---|---|
| No styles at all | The CSS file with `@import "tailwindcss"` is not imported in the app |
| Some classes don't work | Class names built from strings like `bg-${color}-500` can't be detected; write full class names |
| Old tutorial uses `tailwind.config.js` | That is Tailwind v3; v4 puts the theme in CSS with `@theme` |

## Questions & answers

### Doesn't it make HTML messy?
A bit. Extract repeated parts into components (React, Vue, Blade) rather than long class lists everywhere.

### Does unused CSS end up in production?
No. Tailwind only generates the classes it finds in your files.
