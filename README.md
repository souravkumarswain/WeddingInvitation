<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Sudipta & Punyashree — Wedding Invitation

A responsive digital wedding invitation built with React, TypeScript, Vite, and Motion.

## Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/9f95b7cc-2b20-4c7d-a578-0961d30d5acf

## Run Locally

**Prerequisites:**  Node.js 20 or newer.


1. Install dependencies:
   `npm install --legacy-peer-deps`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

The app will be available at `http://localhost:3000/`.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`. The preview server will run at `http://localhost:4173/`.

## Deploy

Deploy the contents of `dist/` to any static host, such as GitHub Pages, Netlify, Vercel, Cloudflare Pages, or Microsoft Azure Static Web Apps.

Recommended host settings:

- Build command: `npm run build`
- Publish/output directory: `dist`
- Node.js: 20 or newer

No environment variables or API keys are required for the current invitation app.
