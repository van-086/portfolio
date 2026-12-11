---
title: "Deploying Laravel with Nginx and PHP-FPM"
slug: "laravel-deploy"
tech: "Laravel"
level: "Intermediate"
date: "2026-12-11"
tags: ["deploy", "nginx", "php-fpm", "queues", "cron"]
summary: "Putting a Laravel app on a VPS: production settings, the Nginx config, permissions, queues and the scheduler."
---

## Prepare the code on the server

```bash
cd /var/www
git clone https://github.com/you/my-app.git
cd my-app

composer install --no-dev --optimize-autoloader
cp .env.example .env
php artisan key:generate
```

Production values in `.env`:

```env .env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://example.com
```

```bash
php artisan migrate --force
npm ci && npm run build
php artisan storage:link
php artisan optimize          # caches config, routes and views

sudo chown -R www-data:www-data storage bootstrap/cache
```

## Nginx config

The web root must be Laravel's `public/` folder, never the project folder.

```nginx /etc/nginx/sites-available/my-app
server {
    listen 80;
    server_name example.com;
    root /var/www/my-app/public;
    index index.php;
    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.4-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/my-app /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

## Scheduler and queues

```bash
# crontab -e  (runs Laravel's scheduler every minute)
* * * * * cd /var/www/my-app && php artisan schedule:run >> /dev/null 2>&1
```

For queues, keep `php artisan queue:work` running with Supervisor (or PM2), and run `php artisan queue:restart` after each deploy.

## Deploying an update

```bash
php artisan down
git pull
composer install --no-dev --optimize-autoloader
php artisan migrate --force
npm ci && npm run build
php artisan optimize
php artisan queue:restart
php artisan up
```

## Common errors

| Error | Fix |
|---|---|
| Blank `500 Server Error` | Read `storage/logs/laravel.log` |
| Home page works, other pages give 404 | The `try_files` line is missing |
| `502 Bad Gateway` | The PHP-FPM socket path is wrong; check `ls /var/run/php/` |
| Uploaded images return 404 | Run `php artisan storage:link` |
| `.env` changes ignored | Run `php artisan optimize:clear`, then `optimize` again |

## Questions & answers

### Why `APP_DEBUG=false`?
With debug on, error pages show your code, paths and environment values to anyone.

### What does `php artisan optimize` do?
It caches config, routes and views so each request does less work. Run it again after every deploy.
