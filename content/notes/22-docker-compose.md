---
title: "Docker Compose for local development"
slug: "docker-compose"
tech: "Docker"
level: "Beginner"
date: "2026-12-11"
tags: ["containers", "compose", "mysql"]
summary: "Running an app and its database together with one file, plus the everyday commands and the mistakes I made first."
---

## What it is

Docker runs an app and its services (database, cache) in containers, so the setup is the same on every machine. Docker Compose starts several containers from one file.

## Words to know

| Word | Meaning |
|---|---|
| Image | A template: operating system, runtime and your code |
| Container | A running copy of an image |
| Volume | Storage that survives when a container is removed |
| Service | One container defined in `compose.yaml` |

## Requirements

Docker Desktop on Windows or macOS, or Docker Engine on Linux.

```bash
docker --version
docker compose version
```

## Example: a Node app with MySQL

```dockerfile Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

```yaml compose.yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: mysql://app:secret@db:3306/app
    depends_on:
      - db
    volumes:
      - .:/app
      - /app/node_modules

  db:
    image: mysql:8.0
    environment:
      MYSQL_DATABASE: app
      MYSQL_USER: app
      MYSQL_PASSWORD: secret
      MYSQL_ROOT_PASSWORD: secret
    ports:
      - "3306:3306"
    volumes:
      - db-data:/var/lib/mysql

volumes:
  db-data:
```

## Everyday commands

```bash
docker compose up -d          # start in the background
docker compose ps             # what is running
docker compose logs -f app    # follow the logs of one service
docker compose exec app sh    # open a shell inside the container
docker compose down           # stop and remove the containers
docker compose down -v        # ...and delete volumes (database data!)
docker compose up -d --build  # rebuild after changing the Dockerfile
```

> **Warning:** `docker compose down -v` deletes the database volume. Only use it when you want a clean start.

## Common errors

| Error | Fix |
|---|---|
| `port is already allocated` | Something else uses that port. Stop it, or change the left number, e.g. `"3307:3306"` |
| The app cannot reach the database at `localhost` | Inside Compose, use the service name as the host: `db`, not `localhost` |
| The app is not reachable from the browser | The app must listen on `0.0.0.0`, not only `127.0.0.1` |
| The database data is gone | It was not stored on a volume, or `down -v` was used |

## Questions & answers

### `compose.yaml` or `docker-compose.yml`?
Both work. `compose.yaml` is the current default name, and the `version:` line at the top is no longer needed.

### Why does `depends_on` not wait for MySQL to be ready?
It only waits for the container to start. Add a `healthcheck` to the database and use `condition: service_healthy`, or retry the connection in the app.

### Should I use Docker in production too?
It works well for consistency. For small VPS projects I sometimes run apps directly with PM2 and Nginx instead. Both are valid.
