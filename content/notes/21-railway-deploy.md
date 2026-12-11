---
title: "Deploying to Railway"
slug: "railway-deploy"
tech: "Infrastructure"
level: "Beginner"
date: "2026-12-11"
tags: ["railway", "paas", "deploy"]
summary: "Shipping an app and a database to Railway from GitHub or the CLI, with environment variables and a public domain."
---

## What it is

Railway is a hosting platform: connect a repository and it builds and runs the app, with databases you add in a click. No server to manage.

## Deploy from GitHub

1. **New Project → Deploy from GitHub repo**, pick the repository.
2. Railway detects the language and builds it. Each push to the main branch deploys again.
3. **Settings → Networking → Generate Domain** to get a public URL, or add your own domain.

## Or with the CLI

```bash
npm install -g @railway/cli
railway login
railway init       # create or link a project
railway up         # deploy the current folder
railway logs
```

## Add a database

**New → Database → MySQL** (or PostgreSQL). In your app's **Variables**, reference the database's values instead of copying them:

```env Variables
DATABASE_URL=${{MySQL.MYSQL_URL}}
```

## The app must use Railway's port

```js server.js
const port = process.env.PORT || 3000
app.listen(port, '0.0.0.0')
```

## Common errors

| Problem | Fix |
|---|---|
| `Application failed to respond` | The app does not listen on `PORT`, or only on `127.0.0.1` |
| Build fails on the Node version | Set `"engines": { "node": "20.x" }` in `package.json` |
| Works locally, crashes on Railway | A variable is missing in the **Variables** tab |

## Questions & answers

### Railway or a VPS?
Railway for quick deploys and small projects without server work. A VPS when you want full control or lower cost for many apps.

### Can I run Laravel on Railway?
Yes. Set the build and start commands for PHP, add a MySQL service and run migrations as part of the deploy.
