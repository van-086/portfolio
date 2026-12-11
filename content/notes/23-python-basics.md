---
title: "Python for scripts and workers"
slug: "python-basics"
tech: "Python"
level: "Beginner"
date: "2026-12-11"
tags: ["python", "venv", "pip", "scripts"]
summary: "Virtual environments, installing packages, a small HTTP script, and running a Python worker in the background."
---

## What it is

I use Python for scripts and background workers, for example the worker behind my site cloner. It is quick to write and has a library for almost everything.

## Virtual environment first

Each project gets its own environment so packages don't clash:

```bash
python -m venv .venv

# activate it
source .venv/bin/activate        # macOS / Linux
.venv\Scripts\activate           # Windows

pip install requests
pip freeze > requirements.txt    # save versions
pip install -r requirements.txt  # install on another machine
```

Add `.venv/` to `.gitignore`.

## A small script

```python fetch_page.py
import sys
import requests

def main(url: str) -> None:
    res = requests.get(url, timeout=15, headers={"User-Agent": "my-script/1.0"})
    res.raise_for_status()          # error on 4xx / 5xx
    with open("page.html", "w", encoding="utf-8") as f:
        f.write(res.text)
    print(f"Saved {len(res.text)} characters from {url}")

if __name__ == "__main__":
    main(sys.argv[1])
```

```bash
python fetch_page.py https://example.com
```

## Run a worker in the background

```bash
pm2 start worker.py --interpreter .venv/bin/python --name worker
pm2 logs worker
```

## Common errors

| Error | Fix |
|---|---|
| `'python' is not recognized` (Windows) | Use `py`, or tick "Add Python to PATH" when installing |
| `ModuleNotFoundError` | The virtual environment is not activated, or the package isn't installed in it |
| `externally-managed-environment` (Ubuntu) | Don't install with system pip; use a virtual environment |

## Questions & answers

### `pip` or `python -m pip`?
`python -m pip` always uses the Python you are running, which avoids installing into the wrong one.

### How do I keep a script running after I close SSH?
Run it with PM2, systemd or Supervisor, not with a plain `python` command in the terminal.
