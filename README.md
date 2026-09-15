# Chargeflow Cinematic

A deployable, scroll-driven pricing teardown site.

## Run it locally

Open this folder in Visual Studio Code, then run:

```bash
npm install
npm run dev
```

The terminal prints a local preview link.

## Create the deployable build

```bash
npm run build
```

This creates a `dist` folder. Upload that folder to Netlify, Vercel, Cloudflare Pages, or any other static website host. For Vercel and Netlify, you can also connect the repository and use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

The experience uses the supplied Chargeflow pricing image and a lightweight runtime bundled in this project. The illustrated speakers are requested from DiceBear when the page loads.
