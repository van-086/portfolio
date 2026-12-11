---
title: "Starting a Next.js app"
slug: "nextjs-setup"
tech: "Next.js"
level: "Beginner"
date: "2026-12-11"
tags: ["react", "app router", "typescript"]
summary: "Creating a Next.js app with the App Router: routing by folders, server and client components, environment variables and builds."
---

## What it is

Next.js is a React framework. It handles routing from folders, server rendering, API routes and production builds.

## Requirements

- A current LTS version of Node.js (check the Next.js docs for the minimum)
- npm, pnpm or yarn

## Create the app

```bash
npx create-next-app@latest my-app
```

The installer asks a few questions. My usual answers:

| Question | Answer |
|---|---|
| TypeScript | Yes |
| ESLint | Yes |
| Tailwind CSS | Yes |
| `src/` directory | No |
| App Router | Yes |

Then start it:

```bash
cd my-app
npm run dev
```

Open http://localhost:3000 in the browser.

## How routing works

Each folder inside `app/` is a route, and its `page.tsx` is what the route shows.

| File | URL |
|---|---|
| `app/page.tsx` | `/` |
| `app/about/page.tsx` | `/about` |
| `app/blog/[slug]/page.tsx` | `/blog/any-post` |
| `app/layout.tsx` | Wraps every page (header, fonts) |

```tsx app/about/page.tsx
export default function AboutPage() {
  return <h1>About me</h1>;
}
```

## Server and client components

Components in `app/` are **server components** by default: they run on the server and can fetch data directly. Add `"use client"` at the top of a file when the component needs state, effects or browser events.

```tsx app/counter.tsx
"use client";
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

## Environment variables

Put them in `.env.local`, which is not committed. Only variables that start with `NEXT_PUBLIC_` are sent to the browser.

```env .env.local
DATABASE_URL=mysql://user:pass@localhost:3306/app
NEXT_PUBLIC_SITE_NAME=My app
```

## Build for production

```bash
npm run build
npm start        # serves the build on port 3000
```

## Common errors

| Error | Fix |
|---|---|
| `You're importing a component that needs useState` | Add `"use client"` to the top of that file |
| `Hydration failed` | The server and browser rendered different HTML. Avoid `Date.now()`, `Math.random()` or `window` during render |
| An env variable is `undefined` in the browser | Prefix it with `NEXT_PUBLIC_` and restart `npm run dev` |
| `Module not found` | Check the import path and the `@/` alias in `tsconfig.json` |

## Questions & answers

### App Router or Pages Router?
App Router for new projects. The Pages Router still works and you will see it in older code.

### Where should I fetch data?
In server components, with `fetch` or a database client directly. Fetch in the browser only for data that changes after the page has loaded.

### Does Next.js replace my Laravel back end?
It can for simple APIs. For bigger apps I keep Laravel as the API and use Next.js for the front end.
