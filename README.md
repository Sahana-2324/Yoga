# Prana Sanctuary — Yoga & Mindfulness Center

A responsive yoga and mindfulness center website built with **React.js (JSX)**, **Vite**, **HTML**, and **CSS**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to Vercel

This project is pre-configured for Vercel via `vercel.json`, `.vercelignore`, and `engines.node` (`22.x`) in `package.json`.

### Option 1: Deploy via GitHub Integration (Recommended)
1. Push your latest commits to GitHub (`main` branch).
2. In the [Vercel Dashboard](https://vercel.com/new), click **Add New → Project** and import `Sahana-2324/Yoga`.
3. Vercel automatically detects `vercel.json` (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

### Option 2: Deploy via Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```
