# Physical Edition V13 — Vercel Fix

This package removes the generated `package-lock.json` that was pointing to an internal registry and uses public npm-compatible versions.

## Vercel settings

- Framework Preset: Vite
- Build Command: npm run build
- Output Directory: dist
- Root Directory: select this folder if it appears as a subfolder in the GitHub repo.

## Video paths

Keep videos here:

public/assets/jayz-makingof.mp4
public/assets/serena-makingof.mp4

Do not rename these files unless you also update `src/App.jsx`.
