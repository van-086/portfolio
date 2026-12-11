---
title: "Deploying a Node app with Nginx and PM2"
slug: "nginx-pm2-deploy"
tech: "Infrastructure"
level: "Intermediate"
date: "2026-12-11"
tags: ["vps", "nginx", "pm2", "ssl"]
summary: "Running a Next.js, Remix or Nuxt app on an Ubuntu VPS: PM2 keeps it alive, Nginx serves it on your domain with HTTPS."
---

## What it is

PM2 keeps a Node.js app running and restarts it if it crashes. Nginx sits in front: it receives requests on ports 80 and 443 and passes them to the app. I use this setup for Next.js, Remix and Nuxt apps on a VPS.

## Requirements

- An Ubuntu VPS with SSH access
- A domain that points to the server's IP address
- Node.js installed on the server

## 1. Build and start the app with PM2

```bash
git clone https://github.com/you/my-app.git
cd my-app
npm ci
npm run build

sudo npm install -g pm2
pm2 start npm --name my-app -- start
pm2 save
pm2 startup     # prints a command: run it so apps start after a reboot
```

## 2. Point Nginx to the app

```nginx /etc/nginx/sites-available/my-app
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the site and reload Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/my-app /etc/nginx/sites-enabled/
sudo nginx -t                 # always test the config first
sudo systemctl reload nginx
```

## 3. Add HTTPS

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

> **Note:** If the domain goes through Cloudflare's proxy, set the SSL/TLS mode to **Full (strict)** once the certificate is installed.

## Updating the app

```bash
cd my-app
git pull
npm ci
npm run build
pm2 reload my-app
```

## Useful commands

| Command | What it does |
|---|---|
| `pm2 list` | Show running apps |
| `pm2 logs my-app` | Live logs |
| `pm2 restart my-app` | Restart the app |
| `sudo tail -f /var/log/nginx/error.log` | Nginx errors |

## Common errors

| Error | Fix |
|---|---|
| `502 Bad Gateway` | The app is not running, or runs on a different port. Check `pm2 list` and the `proxy_pass` port |
| `413 Request Entity Too Large` | Add `client_max_body_size 20M;` inside the `server` block |
| `nginx: [emerg] unexpected ...` | A syntax error. `sudo nginx -t` shows the line |
| The site works on the IP but not the domain | DNS has not updated yet, or `server_name` does not match |

## Questions & answers

### Why not run the app on port 80 directly?
Nginx handles HTTPS, compression, static files and several sites on one server. The app only listens on a local port.

### `pm2 restart` or `pm2 reload`?
`reload` restarts without downtime when the app runs in cluster mode. In the default fork mode it behaves like `restart`. Either is fine for small apps.

### Does this work for Laravel?
Laravel runs through PHP-FPM instead of PM2. Nginx passes `.php` requests to PHP-FPM with `fastcgi_pass`, and the site root points to Laravel's `public/` folder.
