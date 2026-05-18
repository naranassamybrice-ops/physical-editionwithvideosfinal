# Physical Edition Companion V13 — GitHub / Vercel Ready

## What this package contains

This package is a Vite + React demo based on the validated V12 structure, updated to V13.

It includes:
- Intro
- Universe with four verticals
- Scan
- Reveal
- Experience Layer
- Making-of
- Partner Layer
- Memory Pass
- Operator / Sponsor Proof

Verticals:
- MUSIC / SPOTIFY — JAY-Z
- MOVIES / NETFLIX — Eddie Murphy
- SPORT / NIKE — Serena Williams
- FASHION / TIMBERLAND — Blackstreet

## Video folder

The videos are located here:

```txt
public/assets/
├── jayz-makingof.mp4
└── serena-makingof.mp4
```

The app reads them from:

```js
/assets/jayz-makingof.mp4
/assets/serena-makingof.mp4
```

To replace the videos later, keep exactly these names:
- `jayz-makingof.mp4`
- `serena-makingof.mp4`

## Local test

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Vercel settings

Use these settings if Vercel asks:

```txt
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

A `vercel.json` file is included with the correct build command and output directory.

## Important

Do not move the videos outside `public/assets/` unless you also update `src/App.jsx`.
Do not rename the video files unless you update `VIDEO_ASSETS` in `src/App.jsx`.
