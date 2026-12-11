---
title: "Building a Telegram bot"
slug: "telegram-bot"
tech: "Bots"
level: "Intermediate"
date: "2026-12-11"
tags: ["telegram", "bot api", "webhook", "laravel"]
summary: "Creating a bot with BotFather, sending messages, and receiving updates with a secure webhook in Laravel."
---

## What it is

The Telegram Bot API is plain HTTPS: you call `https://api.telegram.org/bot<TOKEN>/<method>`. I use bots for notifications and small admin tools.

## 1. Create the bot

Open Telegram, message **@BotFather**, send `/newbot`, choose a name and a username ending in `bot`. BotFather replies with a **token**. Keep it secret.

## 2. Test it

```bash
TOKEN=123456:ABC-your-token

curl https://api.telegram.org/bot$TOKEN/getMe

# send your bot a message in Telegram, then find your chat id:
curl https://api.telegram.org/bot$TOKEN/getUpdates

curl -X POST https://api.telegram.org/bot$TOKEN/sendMessage \
  -d chat_id=YOUR_CHAT_ID -d text="Hello from my server"
```

## 3. Receive messages with a webhook (Laravel)

```env .env
TELEGRAM_TOKEN=123456:ABC-your-token
TELEGRAM_SECRET=a-long-random-string
```

```php config/services.php
'telegram' => [
    'token' => env('TELEGRAM_TOKEN'),
    'secret' => env('TELEGRAM_SECRET'),
],
```

```php routes/api.php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

Route::post('/telegram/webhook', function (Request $request) {
    // only accept requests that Telegram signs with our secret
    abort_unless(
        $request->header('X-Telegram-Bot-Api-Secret-Token') === config('services.telegram.secret'),
        403
    );

    $chatId = $request->input('message.chat.id');
    $text = $request->input('message.text', '');

    if ($chatId) {
        Http::post('https://api.telegram.org/bot'.config('services.telegram.token').'/sendMessage', [
            'chat_id' => $chatId,
            'text' => "You said: {$text}",
        ]);
    }

    return response()->noContent();
});
```

Tell Telegram where to send updates (the URL must be HTTPS):

```bash
curl https://api.telegram.org/bot$TOKEN/setWebhook \
  -d url=https://example.com/api/telegram/webhook \
  -d secret_token=a-long-random-string

curl https://api.telegram.org/bot$TOKEN/getWebhookInfo   # check for errors
```

## Common errors

| Problem | Fix |
|---|---|
| `401 Unauthorized` | Wrong token |
| `Conflict: can't use getUpdates method while webhook is active` | Call `deleteWebhook` first, or stop using `getUpdates` |
| Bot ignores group messages | Privacy mode is on: BotFather → `/setprivacy` → Disable, or mention the bot |
| Webhook never arrives | Check `getWebhookInfo`; the URL must be public HTTPS with a valid certificate |

## Questions & answers

### Webhook or polling?
Webhook on a server with HTTPS: instant and no loop to keep alive. Polling with `getUpdates` is simpler for local testing.

### Why put the route in `routes/api.php`?
API routes don't use CSRF protection, which would otherwise reject Telegram's POST requests.
