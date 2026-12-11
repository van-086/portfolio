---
title: "Modern PHP 8: the features I use daily"
slug: "php-modern"
tech: "PHP"
level: "Beginner"
date: "2026-12-11"
tags: ["php 8.4", "composer", "enums", "types"]
summary: "Installing PHP, the PHP 8 features that make code shorter and safer, and Composer basics."
---

## What it is

PHP is the language behind Laravel. Since PHP 8 it has strong types, enums, `match` and much cleaner syntax than older PHP code you find online.

## Install

| System | How |
|---|---|
| Windows | Laragon or XAMPP (PHP + MySQL in one installer), or the zip from php.net |
| macOS | `brew install php` |
| Ubuntu | `sudo apt install php-cli php-mbstring php-xml php-curl php-mysql php-zip` |

```bash
php -v          # version
php -m          # installed extensions
php --ini       # where php.ini is
```

## PHP 8 features worth knowing

```php app/Models/Post.php
enum Status: string {
    case Draft = 'draft';
    case Published = 'published';
}

final class Post {
    // constructor promotion: declares and assigns the properties
    public function __construct(
        public readonly int $id,
        public string $title,
        public Status $status = Status::Draft,
    ) {}
}

$post = new Post(id: 1, title: 'Hello');   // named arguments

echo match ($post->status) {               // match returns a value, strict comparison
    Status::Draft => 'Not live yet',
    Status::Published => 'Live',
};

echo $user?->profile?->city;                // nullsafe: null instead of an error
```

## New in PHP 8.4

```php
class User {
    public private(set) string $name;   // read anywhere, write only inside the class

    public string $email {
        set => strtolower($value);      // property hook runs on every write
    }
}

$first = array_find($users, fn ($u) => $u->active);   // first match or null
new User()->greet();                                   // no extra parentheses needed
```

## Composer in 30 seconds

```bash
composer init                     # new composer.json
composer require guzzlehttp/guzzle
composer require --dev pestphp/pest
composer install                  # install from composer.lock
composer dump-autoload            # refresh class autoloading
```

## Common errors

| Error | Fix |
|---|---|
| `Class "App\..." not found` | Check the namespace matches the folder, then `composer dump-autoload` |
| `Call to undefined function mb_strlen()` | Install or enable the `mbstring` extension |
| `Allowed memory size ... exhausted` | Raise `memory_limit` in php.ini, or process data in chunks |
| `could not find driver` | Install the PDO extension for your database, e.g. `php-mysql` |

## Questions & answers

### `readonly` or a private property with a getter?
`readonly` is shorter when a value is set once in the constructor and never changes.

### Why use enums instead of strings?
The editor and PHP catch typos for you, and `Status::from('draft')` turns database values back into enums safely.

### Which PHP version should I use?
The newest version your framework and hosting support. Each release is faster and gets security fixes for longer.
