---
title: "Vite basics"
slug: "vite-basics"
tech: "Frontend"
level: "Beginner"
date: "2026-12-11"
tags: ["vite", "build", "env"]
summary: "Creating a Vite project, environment variables, a dev proxy to your API, and fixing blank pages after deploy."
---

## What it is

Vite is a fast dev server and build tool for front-end code. Laravel, Remix, Nuxt and plain JavaScript projects all use it.

## Create and run

```bash
npm create vite@latest my-app     # pick vanilla, react, vue…
cd my-app
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/
npm run preview    # test the build locally
```

## Environment variables

Only variables starting with `VITE_` reach your code:

```env .env
VITE_API_URL=http://localhost:8000/api
```

```js src/api.js
const res = await fetch(`${import.meta.env.VITE_API_URL}/posts`)
```

## Proxy API calls during development

```js vite.config.js
export default {
  server: {
    proxy: {
      '/api': 'http://localhost:8000',   // avoids CORS while developing
    },
  },
}
```

## Common errors

| Problem | Fix |
|---|---|
| Blank page after deploying to a subfolder | Set `base: '/subfolder/'` in `vite.config.js` |
| 404 when refreshing a page of a single-page app | Make the server send `index.html` for unknown paths |
| Env variable is `undefined` | Add the `VITE_` prefix and restart the dev server |

## Questions & answers

### Why is Vite so fast in development?
It serves your files as native ES modules and only transforms what the browser asks for, instead of bundling everything first.

### Do I commit `dist/`?
Usually no. Build it on the server or in CI.
