---
title: "Everyday Git workflow"
slug: "git-workflow"
tech: "Git"
level: "Beginner"
date: "2026-12-11"
tags: ["git", "github", "branches"]
summary: "First-time setup, the daily commands, branches, undoing mistakes safely and connecting to GitHub with SSH."
---

## First-time setup

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

## Start a repository and push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin git@github.com:you/my-app.git
git push -u origin main
```

## Daily loop

```bash
git pull                          # get the latest
git switch -c feature/login       # new branch for the work
# ...edit files...
git status                        # what changed
git add -p                        # stage piece by piece, review as you go
git commit -m "Add login form"
git push -u origin feature/login  # then open a pull request
```

## Undoing things

| I want to… | Command |
|---|---|
| Throw away changes in a file | `git restore file.php` |
| Unstage a file | `git restore --staged file.php` |
| Fix the last commit message | `git commit --amend` (before pushing) |
| Undo the last commit, keep the changes | `git reset --soft HEAD~1` (before pushing) |
| Undo a commit that is already pushed | `git revert <commit-hash>` |

## SSH key for GitHub

```bash
ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub        # paste into GitHub → Settings → SSH keys
ssh -T git@github.com            # test
```

## Common errors

| Error | Fix |
|---|---|
| `rejected ... (fetch first)` | Someone pushed first: `git pull --rebase`, then push |
| `CONFLICT (content)` | Open the file, keep the right lines between `<<<<<<<` and `>>>>>>>`, then `git add` and continue |
| `Permission denied (publickey)` | The SSH key isn't added to GitHub or the agent |

## Questions & answers

### Merge or rebase?
Rebase my own branch on `main` to keep history clean; merge pull requests into `main`. Never rebase commits other people already pulled.

### What should never be committed?
`.env`, keys and passwords, `vendor/`, `node_modules/` and build output. List them in `.gitignore`.
