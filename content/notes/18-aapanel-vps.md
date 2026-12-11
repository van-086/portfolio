---
title: "Running sites on a VPS with aaPanel"
slug: "aapanel-vps"
tech: "Infrastructure"
level: "Beginner"
date: "2026-12-11"
tags: ["aapanel", "vps", "laravel", "ssl"]
summary: "Installing aaPanel, adding a Laravel site with the right root and rewrite rules, SSL, and the disabled PHP functions that break Composer."
---

## What it is

aaPanel is a free web control panel for a Linux VPS. It installs and manages Nginx, MySQL, PHP, SSL certificates, cron jobs and Node apps from a browser.

## Install

1. Start a fresh Ubuntu or Debian VPS and log in over SSH.
2. Copy the install command for your system from aaPanel's official website and run it.
3. At the end it prints the panel URL, username and password. Save them.
4. Open the panel port in your cloud provider's firewall if the page doesn't load.
5. In the panel, install the stack it suggests: **Nginx, MySQL, PHP** (pick your PHP version).

> **Tip:** Change the default panel port and username in **Settings**, and turn on two-step login.

## Add a Laravel site

1. **Website → Add site**: enter the domain, choose the PHP version, create a database.
2. Upload or `git clone` the project into the site folder.
3. In the site settings, **Site directory → Running directory**: set it to `/public`.
4. **URL rewrite**: choose the `laravel5` template (it adds the `try_files` rule).
5. **SSL → Let's Encrypt**: issue a certificate and turn on **Force HTTPS**.
6. Run the usual commands in the terminal:

```bash
composer install --no-dev --optimize-autoloader
php artisan key:generate
php artisan migrate --force
php artisan storage:link
php artisan optimize
```

## Node apps (Next.js, Remix, Nuxt)

Use the panel's Node project / PM2 manager to start the app on a local port, then map the domain to it (reverse proxy). It is the same idea as the Nginx + PM2 note, with buttons.

## Common errors

| Problem | Fix |
|---|---|
| Composer or Artisan fails with `putenv()` / `proc_open()` disabled | **App Store → PHP → Settings → Disabled functions**: remove `putenv`, `proc_open`, `symlink` (only what you need) |
| Every page except home is 404 | URL rewrite is not set to the Laravel template |
| Shows a directory listing or the wrong page | Running directory is not `/public` |
| `open_basedir` restriction error | Turn off the anti-XSS / open_basedir option for that site, or add the path |

## Questions & answers

### aaPanel or setting up Nginx by hand?
aaPanel is faster for many small sites and for people who prefer a UI. By hand gives full control and teaches you what the panel does.

### Where are the logs?
In each site's settings (**Logs** tab), plus Laravel's own `storage/logs/laravel.log`.
