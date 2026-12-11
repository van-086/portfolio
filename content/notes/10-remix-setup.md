---
title: "Remix: loaders, actions and forms"
slug: "remix-setup"
tech: "Remix"
level: "Intermediate"
date: "2026-12-11"
tags: ["react", "remix", "react router"]
summary: "How a Remix app loads data on the server, handles form posts with actions, and where React Router v7 fits in."
---

## What it is

Remix is a React framework built around web basics: each route loads its data on the server (`loader`) and handles form submissions (`action`). Its ideas now continue as **React Router v7** (framework mode), so new projects can start there.

## Create a project

```bash
# React Router v7 (the successor of Remix)
npx create-react-router@latest my-app

# Remix v2
npx create-remix@latest my-app

cd my-app
npm run dev          # http://localhost:5173
```

## Loader, action and Form in one route

```tsx app/routes/posts._index.tsx
import type { ActionFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";

// runs on the server for GET requests
export async function loader() {
  const posts = await getPosts();
  return json({ posts });
}

// runs on the server when the form is submitted
export async function action({ request }: ActionFunctionArgs) {
  const form = await request.formData();
  await createPost(String(form.get("title")));
  return null; // the loader runs again, so the list updates
}

export default function Posts() {
  const { posts } = useLoaderData<typeof loader>();
  return (
    <>
      <ul>{posts.map((p) => <li key={p.id}>{p.title}</li>)}</ul>
      <Form method="post">
        <input name="title" />
        <button>Add</button>
      </Form>
    </>
  );
}
```

## Route file names (Remix v2)

| File | URL |
|---|---|
| `app/routes/_index.tsx` | `/` |
| `app/routes/about.tsx` | `/about` |
| `app/routes/posts._index.tsx` | `/posts` |
| `app/routes/posts.$id.tsx` | `/posts/123` (`params.id`) |

## Build and run

```bash
npm run build
npm start        # production server, port 3000 by default
```

On a VPS I run `npm start` with PM2 behind Nginx (see the Nginx + PM2 note).

## Common errors

| Problem | Fix |
|---|---|
| Data is `undefined` in the component | The route has no `loader`, or it does not return the value |
| Form reloads the whole page | Use Remix's `<Form>`, not a plain `<form>`, for client-side navigation |
| Code using `window` crashes | It runs on the server too; move it into `useEffect` |

## Questions & answers

### Remix or Next.js?
Both are good. Remix keeps things close to plain HTML forms and HTTP; Next.js has a bigger ecosystem. I use whichever the project already uses.

### Do I need an API for Remix?
Not always. Loaders and actions can talk to the database directly. With a Laravel back end, they call the Laravel API instead.
