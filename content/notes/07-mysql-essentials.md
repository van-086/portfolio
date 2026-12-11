---
title: "MySQL essentials for app developers"
slug: "mysql-essentials"
tech: "Database"
level: "Beginner"
date: "2026-12-11"
tags: ["mysql", "sql", "indexes", "backup"]
summary: "Creating a database and user, the queries I use most, indexes, backups and the errors behind most connection problems."
---

## Create a database and a user

Never let an app connect as `root`. Give each app its own user:

```sql
CREATE DATABASE my_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'my_app'@'localhost' IDENTIFIED BY 'a-strong-password';
GRANT ALL PRIVILEGES ON my_app.* TO 'my_app'@'localhost';
FLUSH PRIVILEGES;
```

On a fresh Ubuntu server, run `sudo mysql_secure_installation` first.

## Queries I use most

```sql
SELECT id, title FROM posts WHERE status = 'published' ORDER BY created_at DESC LIMIT 10;

SELECT p.title, u.name
FROM posts p
JOIN users u ON u.id = p.user_id;

SELECT status, COUNT(*) AS total FROM posts GROUP BY status;

UPDATE posts SET status = 'draft' WHERE id = 5;
DELETE FROM posts WHERE id = 5;
```

> **Warning:** Always write the `WHERE` before running `UPDATE` or `DELETE`. Without it every row changes.

## Indexes

Add an index on columns you filter, join or sort by often:

```sql
CREATE INDEX posts_status_created_at_index ON posts (status, created_at);
EXPLAIN SELECT * FROM posts WHERE status = 'published' ORDER BY created_at DESC;
```

`EXPLAIN` shows whether MySQL uses an index or scans the whole table.

## Backup and restore

```bash
mysqldump -u my_app -p my_app > backup.sql
mysql -u my_app -p my_app < backup.sql
```

## Common errors

| Error | Fix |
|---|---|
| `1045 Access denied for user` | Wrong user or password, or the user was created for a different host |
| `2002 Connection refused` | MySQL is not running, or the host/port is wrong (`sudo systemctl status mysql`) |
| `1071 Specified key was too long` | Old MySQL with utf8mb4; in Laravel add `Schema::defaultStringLength(191)` |
| `1452 Cannot add or update a child row` | A foreign key points to a row that does not exist |

## Questions & answers

### Why `utf8mb4` and not `utf8`?
MySQL's old `utf8` cannot store emoji and some characters. `utf8mb4` is real UTF-8.

### Should I index every column?
No. Indexes speed up reads but slow down writes and use space. Index what your queries actually filter and sort on.

### MySQL or PostgreSQL?
Both are excellent. I use MySQL because most of my hosting supports it out of the box.
