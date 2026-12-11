---
title: "Blade templates and components"
slug: "laravel-blade"
tech: "Laravel"
level: "Beginner"
date: "2026-12-11"
tags: ["blade", "views", "components"]
summary: "Layouts with components, passing data to views, loops, forms and the errors that show up first."
---

## What it is

Blade is Laravel's template language. Files end in `.blade.php` and live in `resources/views`.

## Pass data to a view

```php app/Http/Controllers/PostController.php
public function index()
{
    return view('posts.index', [
        'posts' => Post::latest()->paginate(10),
    ]);
}
```

`posts.index` means the file `resources/views/posts/index.blade.php`.

## A layout as a component

```php resources/views/components/layout.blade.php
<!DOCTYPE html>
<html lang="en">
<head>
    <title>{{ $title ?? 'My app' }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    {{ $slot }}
</body>
</html>
```

```php resources/views/posts/index.blade.php
<x-layout title="Posts">
    @forelse ($posts as $post)
        <h2>{{ $post->title }}</h2>
    @empty
        <p>No posts yet.</p>
    @endforelse

    {{ $posts->links() }}
</x-layout>
```

## Forms

```php resources/views/posts/edit.blade.php
<form method="POST" action="{{ route('posts.update', $post) }}">
    @csrf
    @method('PUT')
    <input name="title" value="{{ old('title', $post->title) }}">
    @error('title') <p class="error">{{ $message }}</p> @enderror
    <button>Save</button>
</form>
```

## Cheat sheet

| Blade | Does |
|---|---|
| `{{ $x }}` | Print, HTML-escaped (safe) |
| `{!! $x !!}` | Print raw HTML (only for trusted content) |
| `@if / @elseif / @else / @endif` | Conditions |
| `@foreach / @forelse` | Loops (`@forelse` has an `@empty` part) |
| `@auth / @guest` | Show only to logged-in or logged-out users |
| `@include('partials.nav')` | Insert another view |

## Common errors

| Error | Fix |
|---|---|
| `419 Page Expired` | The form is missing `@csrf`, or the session expired |
| `View [posts.index] not found` | Check the file path and the `.blade.php` extension |
| `Undefined variable $posts` | The controller did not pass it to `view()` |

## Questions & answers

### Components or `@include`?
Components for reusable pieces that take props and slots (layouts, buttons, cards). `@include` for simple partials.

### Is `{{ }}` enough to stop XSS?
For normal text, yes, it escapes HTML. Only `{!! !!}` prints raw HTML, so never use it with user input.
