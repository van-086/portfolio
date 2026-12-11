---
title: "Turning a web app into an Android app with Capacitor"
slug: "capacitor-android"
tech: "Mobile"
level: "Intermediate"
date: "2026-12-11"
tags: ["android", "capacitor", "mobile"]
summary: "Wrapping a Vite web app as an Android app, syncing changes, and building a release bundle for Google Play."
---

## What it is

Capacitor puts your web app inside a native Android (or iOS) app, and gives JavaScript access to native features through plugins. That is how Dusk Dash runs on Android.

## Requirements

- A working web app that builds to a folder (Vite builds to `dist/`)
- Android Studio, with an Android SDK installed

## Setup

```bash
npm install @capacitor/core
npm install -D @capacitor/cli
npx cap init                      # app name and id, e.g. com.example.duskdash

npm install @capacitor/android
npm run build
npx cap add android
```

Make sure `webDir` points to your build folder:

```ts capacitor.config.ts
import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.example.duskdash',
  appName: 'Dusk Dash',
  webDir: 'dist',
}

export default config
```

## Every time you change the web code

```bash
npm run build
npx cap sync          # copies the build into the Android project
npx cap open android  # then press Run in Android Studio
```

## Release build

In Android Studio: **Build → Generate Signed Bundle / APK → Android App Bundle**. Keep the keystore file and its passwords safe; you need the same keystore for every future update.

## Common errors

| Problem | Fix |
|---|---|
| White screen in the app | `webDir` is wrong or you forgot `npm run build` before `npx cap sync` |
| Changes don't show up | Run `npx cap sync` after every build |
| Assets not loading | Use relative asset paths; in Vite try `base: './'` |

## Questions & answers

### Is it a real native app?
It is a native app that shows your web code in a WebView. For most apps and simple games, users can't tell.

### Capacitor or React Native?
Capacitor when you already have a web app and want to reuse it. React Native when you are building a mobile-first app from scratch.
