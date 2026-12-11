---
title: "Putting a site behind Cloudflare"
slug: "cloudflare-setup"
tech: "Infrastructure"
level: "Beginner"
date: "2026-12-11"
tags: ["cloudflare", "dns", "ssl", "cdn"]
summary: "Moving DNS to Cloudflare, the right SSL mode, caching, real visitor IPs, and what errors 521, 522 and 525 mean."
---

## What it is

Cloudflare sits in front of your server: it manages DNS, hides the server's IP, caches static files, adds HTTPS and blocks a lot of bad traffic.

## Setup

1. Add the site in Cloudflare and let it scan the existing DNS records.
2. Change the domain's **nameservers** at your registrar to the two Cloudflare gives you.
3. Check the DNS records:

| Type | Name | Content | Proxy |
|---|---|---|---|
| A | `@` | your server IP | Proxied (orange cloud) |
| CNAME | `www` | `example.com` | Proxied |

4. **SSL/TLS → Overview**: choose **Full (strict)**. The server needs a valid certificate (Let's Encrypt or a Cloudflare Origin Certificate).
5. **SSL/TLS → Edge Certificates**: turn on **Always Use HTTPS**.

> **Warning:** Avoid **Flexible** mode. Cloudflare then talks to your server over plain HTTP, and if the server also redirects to HTTPS you get a redirect loop.

## Real visitor IPs

Behind the proxy, your server sees Cloudflare's IPs. Cloudflare sends the visitor's IP in the `CF-Connecting-IP` header. In Laravel, trust the proxies so `$request->ip()` is correct; in Nginx use the `real_ip` module with Cloudflare's published IP ranges.

## After a deploy

**Caching → Configuration → Purge Cache** if old CSS or JS is still shown.

## Error codes

| Code | Meaning | Fix |
|---|---|---|
| 521 | Web server is down | Start Nginx / the app; check the firewall allows Cloudflare |
| 522 | Connection timed out | Server not reachable on 80/443, or overloaded |
| 525 | SSL handshake failed | No valid HTTPS on the server while in Full mode |
| 526 | Invalid SSL certificate | Expired or self-signed certificate in Full (strict) mode |
| Too many redirects | Redirect loop | Switch from Flexible to Full (strict) |

## Questions & answers

### Grey cloud or orange cloud?
Orange (proxied) for websites. Grey (DNS only) for things that must reach the server directly, like mail records or SSH hostnames.

### Does Cloudflare cache my HTML?
Not by default. It caches static files like images, CSS and JS. Caching HTML needs a cache rule.
