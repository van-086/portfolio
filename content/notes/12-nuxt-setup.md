---
title: "Starting a Nuxt app"
slug: "nuxt-setup"
tech: "Nuxt"
level: "Beginner"
date: "2026-12-11"
tags: ["vue", "nuxt", "ssr"]
summary: "Creating a Nuxt app: file-based pages, auto-imports, useFetch, server API routes and runtime config."
---

## What it is

Nuxt is the Vue framework: routing from files, server rendering, auto-imported components and a built-in server for API routes.

## Create the app

```bash
npm create nuxt@latest my-app     # older docs: npx nuxi@latest init my-app
cd my-app
npm run dev                       # http://localhost:3000
```

## Pages

Create a `pages/` folder and show it from `app.vue`:

```html app.vue
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
```

| File | URL |
|---|---|
| `pages/index.vue` | `/` |
| `pages/about.vue` | `/about` |
| `pages/posts/[id].vue` | `/posts/123` |

Components in `components/` and composables in `composables/` are imported automatically.

## Fetching data

```html pages/index.vue
<script setup lang="ts">
const { data: posts, pending, error } = await useFetch('/api/posts')
</script>

<template>
  <p v-if="pending">Loading…</p>
  <ul v-else>
    <li v-for="post in posts" :key="post.id">{{ post.title }}</li>
  </ul>
</template>
```

## Server API routes

```ts server/api/posts.get.ts
export default defineEventHandler(async () => {
  return [{ id: 1, title: 'Hello Nuxt' }]
})
```

## Runtime config and env

```ts nuxt.config.ts
export default defineNuxtConfig({
  runtimeConfig: {
    apiSecret: '',                 // server only, set with NUXT_API_SECRET
    public: { apiBase: '/api' },   // browser too, set with NUXT_PUBLIC_API_BASE
  },
})
```

Read it with `useRuntimeConfig()`.

## Build and run

```bash
npm run build
node .output/server/index.mjs     # or run this with PM2
```

## Common errors

| Problem | Fix |
|---|---|
| `Hydration ... mismatch` | Server and browser rendered different HTML; wrap browser-only parts in `<ClientOnly>` |
| A component is not found | It must be in `components/`, and its name follows the file name |
| Env value not picked up | Use the `NUXT_` / `NUXT_PUBLIC_` prefix matching the `runtimeConfig` key |

## Questions & answers

### `useFetch` or `$fetch`?
`useFetch` in page setup: it runs on the server and doesn't fetch twice. `$fetch` inside event handlers like button clicks.

### Nuxt or Next.js?
Same idea, different UI library: Nuxt for Vue, Next.js for React.
