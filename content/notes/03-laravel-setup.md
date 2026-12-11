---
title: "Setting up a new Laravel project"
slug: "laravel-setup"
tech: "Laravel"
level: "Beginner"
date: "2026-12-11"
tags: ["php", "composer", "mysql", "artisan"]
summary: "From an empty folder to a running Laravel app with a MySQL database, plus the errors you will probably meet."
---

## What it is

Laravel is a PHP framework for building web apps and APIs. It comes with routing, a database layer (Eloquent), migrations, queues, mail and a command-line tool called Artisan.

## Requirements

- PHP 8.2 or newer (check the docs for your Laravel version)
- Composer
- A database: MySQL, PostgreSQL or SQLite
- Node.js and npm, for front-end assets with Vite

Check what you have installed:

```bash
php -v
composer -V
node -v
```

## Create the project

```bash
# option 1: with Composer
composer create-project laravel/laravel my-app

# option 2: with the Laravel installer
composer global require laravel/installer
laravel new my-app
```

## Configure the environment

```bash
cd my-app
cp .env.example .env     # only if .env does not exist yet
php artisan key:generate
```

Open `.env` and set the database. New projects use SQLite by default. To use MySQL:

```env .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=my_app
DB_USERNAME=root
DB_PASSWORD=
```

Then create the tables:

```bash
php artisan migrate
```

## Run it

```bash
npm install
npm run dev          # Vite: keep this running
php artisan serve    # in a second terminal
```

Open http://127.0.0.1:8000 in the browser.

## Folders that matter

| Folder | What lives there |
|---|---|
| `app/Models` | Eloquent models |
| `app/Http/Controllers` | Controllers |
| `routes/web.php` | Web routes |
| `resources/views` | Blade templates |
| `database/migrations` | Table definitions |
| `config/` | Settings, mostly read from `.env` |

## First feature: a resource

```bash
php artisan make:model Post -mcr
```

This creates the model, a migration and a resource controller. Then add the route:

```php routes/web.php
use App\Http\Controllers\PostController;

Route::resource('posts', PostController::class);
```

`php artisan route:list` shows every route it created.

## Common errors

| Error | Fix |
|---|---|
| `No application encryption key has been specified` | Run `php artisan key:generate` |
| `SQLSTATE[HY000] [1045] Access denied` | Check the DB_ values in `.env`, then run `php artisan config:clear` |
| `Vite manifest not found` | Run `npm run dev` locally, or `npm run build` on the server |
| `The stream or file ... could not be opened` | Give the web server write access to `storage` and `bootstrap/cache` |

## Questions & answers

### Why is `.env` not committed to Git?
It holds passwords and keys that are different on each machine. Commit `.env.example` with empty values instead.

### What is Artisan?
Laravel's command-line tool. `php artisan list` shows every command: creating files, running migrations, clearing caches and more.

### What is the difference between `migrate` and `migrate:fresh`?
`migrate` runs only new migrations. `migrate:fresh` drops every table and runs all migrations again, so it deletes your data. Use it only on your own machine.

### Blade or a separate front end?
Blade is fastest for admin panels and server-rendered pages. For a rich app I build a Laravel API with a Next.js, Remix or Nuxt front end.

### I changed `.env` but nothing happens. Why?
The config is probably cached. Run `php artisan config:clear`, or `php artisan optimize:clear` to clear every cache.
