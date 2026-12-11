---
title: "React: components, state and effects"
slug: "react-basics"
tech: "React"
level: "Beginner"
date: "2026-12-11"
tags: ["react", "hooks", "jsx", "vite"]
summary: "Starting a React app with Vite, then components, props, useState, useEffect, lists and forms, plus the errors every beginner meets."
---

## What it is

React is a JavaScript library for building interfaces out of **components**: functions that return what the screen should look like. When data (state) changes, React updates the page for you. Next.js and Remix are built on top of it.

## Create a project

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev        # http://localhost:5173
```

For a full app with routing and server rendering, start with Next.js or React Router instead (see those notes).

## Components and props

```tsx src/components/ProjectCard.tsx
type Props = { title: string; tags: string[] };

export default function ProjectCard({ title, tags }: Props) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <ul>
        {tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
    </article>
  );
}
```

```tsx src/App.tsx
import ProjectCard from "./components/ProjectCard";

export default function App() {
  return <ProjectCard title="PasteHub" tags={["Laravel", "MySQL"]} />;
}
```

JSX uses `className` instead of `class`, and `{ }` to put JavaScript inside markup.

## State with useState

```tsx src/components/Counter.tsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>;
}
```

Never change state directly (`count++`); always call the setter so React re-renders.

## Loading data with useEffect

```tsx src/components/Posts.tsx
import { useEffect, useState } from "react";

type Post = { id: number; title: string };

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/posts", { signal: controller.signal })
      .then((res) => res.json())
      .then(setPosts)
      .catch((err) => { if (err.name !== "AbortError") setError("Could not load posts"); });
    return () => controller.abort(); // cleanup when the component goes away
  }, []); // [] = run once after the first render

  if (error) return <p>{error}</p>;
  return <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```

## Forms

```tsx src/components/ContactForm.tsx
import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // stop the page from reloading
    console.log("Send", email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
      <button>Send</button>
    </form>
  );
}
```

## Hooks I use most

| Hook | Use it for |
|---|---|
| `useState` | Values that change and should update the screen |
| `useEffect` | Talking to the outside world: fetching, timers, subscriptions |
| `useRef` | A DOM element, or a value that changes without re-rendering |
| `useMemo` | Caching an expensive calculation |
| `useContext` | Sharing data (theme, logged-in user) without passing props down every level |

## Common errors

| Error | Fix |
|---|---|
| `Each child in a list should have a unique "key" prop` | Add a stable `key` (an id, not the array index if items move) |
| `Too many re-renders` | You called a setter during render, e.g. `onClick={setCount(1)}`; use `onClick={() => setCount(1)}` |
| `useEffect` runs in a loop | It sets state that is in its own dependency array; fix the dependencies |
| `Objects are not valid as a React child` | You rendered an object; render one of its fields instead |
| State looks "one step behind" | Setters update on the next render; use the updater form `setCount((c) => c + 1)` |
| Effect runs twice in development | That is `StrictMode` checking your cleanup; it runs once in production |

## Questions & answers

### Plain React or Next.js?
Plain React (with Vite) for widgets and apps behind a login where SEO doesn't matter. Next.js when you need routing, server rendering or SEO out of the box.

### Should I fetch data in useEffect?
It's fine for learning and small apps. Bigger apps use a data library like TanStack Query, or the framework's own loaders (Next.js server components, Remix loaders).

### What about class components?
You'll see them in old code. New code uses function components and hooks.

### How do I share state between two components?
Move the state up to their closest common parent and pass it down as props. For app-wide data, use context or a small store library.
