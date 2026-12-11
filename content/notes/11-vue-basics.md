---
title: "Vue: components, reactivity and templates"
slug: "vue-basics"
tech: "Vue"
level: "Beginner"
date: "2026-12-11"
tags: ["vue 3", "composition api", "script setup"]
summary: "Starting a Vue 3 app, single-file components with script setup, ref and computed, template directives, props and events."
---

## What it is

Vue is a JavaScript framework for building interfaces. Each component lives in one `.vue` file with its template, logic and styles together. Nuxt is built on top of it.

## Create a project

```bash
npm create vue@latest my-app     # asks about TypeScript, router, Pinia…
cd my-app
npm install
npm run dev                      # http://localhost:5173
```

## A single-file component

```html src/components/Counter.vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const count = ref(0)                         // reactive value
const double = computed(() => count.value * 2)

function increment() {
  count.value++                              // .value in script…
}
</script>

<template>
  <!-- …but not in the template -->
  <button @click="increment">Clicked {{ count }} times ({{ double }})</button>
</template>

<style scoped>
button { padding: 8px 16px; }
</style>
```

`scoped` styles apply only to this component.

## Template directives

| Directive | Does |
|---|---|
| `{{ value }}` | Print a value (HTML-escaped) |
| `v-if / v-else-if / v-else` | Show or remove an element |
| `v-show` | Hide with CSS (good for things toggled often) |
| `v-for="item in items" :key="item.id"` | Repeat an element |
| `:href="url"` | Bind an attribute (short for `v-bind:href`) |
| `@click="save"` | Listen to an event (short for `v-on:click`) |
| `v-model="email"` | Two-way binding for inputs |

## Props, events and loading data

```html src/components/PostList.vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'

type Post = { id: number; title: string }

const props = defineProps<{ limit: number }>()
const emit = defineEmits<{ select: [id: number] }>()

const posts = ref<Post[]>([])
const loading = ref(true)

onMounted(async () => {
  const res = await fetch(`/api/posts?limit=${props.limit}`)
  posts.value = await res.json()
  loading.value = false
})
</script>

<template>
  <p v-if="loading">Loading…</p>
  <ul v-else>
    <li v-for="post in posts" :key="post.id" @click="emit('select', post.id)">
      {{ post.title }}
    </li>
  </ul>
</template>
```

Using it from a parent:

```html src/App.vue
<script setup lang="ts">
import PostList from './components/PostList.vue'

function open(id: number) {
  console.log('open post', id)
}
</script>

<template>
  <PostList :limit="5" @select="open" />
</template>
```

## Reacting to changes

```ts
import { ref, watch } from 'vue'

const search = ref('')
watch(search, (value) => {
  console.log('search changed to', value)   // e.g. fetch new results
})
```

## Common errors

| Problem | Fix |
|---|---|
| Value doesn't update / prints `[object Object]` | In `<script>`, read and write `ref`s with `.value` |
| `Failed to resolve component` | Import the component in `<script setup>` (Nuxt imports automatically, plain Vue doesn't) |
| `Avoid mutating a prop directly` | Props are read-only; emit an event and let the parent change it |
| Warning about missing `key` in `v-for` | Add `:key` with a unique id |
| Lost reactivity after destructuring | Destructuring a `reactive()` object breaks it; use `toRefs()` or keep `ref`s |

## Questions & answers

### Options API or Composition API?
Composition API with `<script setup>` for new code: less boilerplate and better TypeScript support. The Options API (`data()`, `methods`) still works and appears in older projects.

### `ref` or `reactive`?
I use `ref` for almost everything: it works for any value type and is harder to break. `reactive` only for objects I never destructure.

### Vue or React?
Similar ideas. Vue's templates feel closer to HTML; React is plain JavaScript with JSX and has a bigger ecosystem. I pick what the project or team already uses.

### Where do I keep shared state?
Pinia, Vue's official store. For one or two shared values, a composable with a `ref` is enough.
