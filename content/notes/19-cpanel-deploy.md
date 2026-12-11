---
title: "Deploying on cPanel shared hosting"
slug: "cpanel-deploy"
tech: "Infrastructure"
level: "Beginner"
date: "2026-12-11"
tags: ["cpanel", "shared hosting", "laravel"]
summary: "Getting a Laravel app working on cPanel: document root, databases with prefixed names, PHP version, cron and Node apps."
---

## What it is

cPanel is the control panel most shared hosting uses. There is no root access, so a few things work differently from a VPS.

## Laravel on cPanel

1. **Select PHP Version** / **MultiPHP Manager**: pick a PHP version your Laravel version supports, and enable needed extensions.
2. Upload the project to a folder next to `public_html`, e.g. `/home/USER/my-app` (not inside it).
3. **Domains**: set the domain's document root to `/home/USER/my-app/public`.
4. **MySQL Database Wizard**: create the database and user, and give the user **All privileges**.
5. Open **Terminal** (if your host enables it) and run:

```bash
cd ~/my-app
composer install --no-dev --optimize-autoloader
php artisan key:generate
php artisan migrate --force
php artisan optimize
```

The database and user names get your account prefix:

```env .env
DB_DATABASE=cpuser_myapp
DB_USERNAME=cpuser_myapp
DB_PASSWORD=the-password-you-set
```

## Scheduler

**Cron Jobs → Add new**, every minute:

```bash
cd /home/USER/my-app && php artisan schedule:run >> /dev/null 2>&1
```

## Node.js apps

Many hosts offer **Setup Node.js App**: choose the Node version, app root and startup file, then install packages from that screen. If your host doesn't have it, use a VPS for Node apps.

## Common errors

| Problem | Fix |
|---|---|
| `Access denied for user` | Forgot the account prefix, or the user was not added to the database |
| `500 Internal Server Error` | Wrong PHP version or missing extension; check **Errors** and `storage/logs` |
| The whole project is public | The document root points to the project folder instead of `public/` |
| `composer: command not found` | Ask the host, or upload the `vendor/` folder built locally with the same PHP version |

## Questions & answers

### Can I run queues on shared hosting?
Not a long-running worker. Use `QUEUE_CONNECTION=sync`, or run `queue:work --stop-when-empty` from a cron job.

### When should I move to a VPS?
When you need long-running processes, Node apps, more control, or the site outgrows the shared resources.
