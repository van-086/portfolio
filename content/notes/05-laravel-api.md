---
title: "Building a REST API with Laravel and Sanctum"
slug: "laravel-api"
tech: "Laravel"
level: "Intermediate"
date: "2026-12-11"
tags: ["api", "sanctum", "json", "validation"]
summary: "API routes, token login with Sanctum, validation, JSON resources and testing with curl."
---

## What it is

A JSON API that a Next.js, Nuxt or mobile front end can call. Laravel Sanctum issues simple API tokens.

## Setup

```bash
php artisan install:api      # adds routes/api.php and Laravel Sanctum
php artisan migrate
```

Add the `HasApiTokens` trait to the `User` model:

```php app/Models/User.php
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;
}
```

## Routes and controller

```bash
php artisan make:controller Api/PostController --api --model=Post
php artisan make:resource PostResource
```

```php routes/api.php
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PostController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('posts', PostController::class);
});
```

Routes in `routes/api.php` get the `/api` prefix, so this is `/api/posts`.

```php app/Http/Controllers/Api/PostController.php
public function store(Request $request)
{
    $data = $request->validate([
        'title' => ['required', 'string', 'max:200'],
        'body'  => ['required', 'string'],
    ]);

    $post = $request->user()->posts()->create($data);

    return (new PostResource($post))->response()->setStatusCode(201);
}
```

## Issuing a token

```php app/Http/Controllers/Api/AuthController.php
public function login(Request $request)
{
    $request->validate(['email' => 'required|email', 'password' => 'required']);

    $user = User::where('email', $request->email)->first();
    if (! $user || ! Hash::check($request->password, $user->password)) {
        return response()->json(['message' => 'Invalid credentials'], 401);
    }

    return ['token' => $user->createToken('api')->plainTextToken];
}
```

## Test it with curl

```bash
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Accept: application/json" \
  -d email=me@example.com -d password=secret

curl http://127.0.0.1:8000/api/posts \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Status codes I use

| Code | When |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | Deleted, nothing to return |
| 401 | Not logged in / bad token |
| 403 | Logged in but not allowed |
| 404 | Not found |
| 422 | Validation failed (Laravel does this for you) |

## Common errors

| Problem | Fix |
|---|---|
| Redirects to a login page instead of returning 401 | Send the `Accept: application/json` header |
| Browser shows a CORS error | Run `php artisan config:publish cors` and set allowed origins in `config/cors.php` |
| `405 Method Not Allowed` | Wrong HTTP method for that route; check `php artisan route:list` |

## Questions & answers

### Sanctum or Passport?
Sanctum for your own front ends and mobile apps. Passport only when you need full OAuth2, for example letting other companies' apps log in with your accounts.

### Why use API Resources?
They control exactly which fields are returned, so adding a column to the database never leaks it to the API by accident.
