# GTM Examples

Static Vite site with the GTM Examples homepage, its teardown articles, and a separate scroll-driven Chargeflow pricing teardown.

The homepage loads its article drawers from `public/*Article.dc.html`. Vite serves those files from the site root in development and copies them to the production build.

## Run it locally

Install dependencies and start the local preview:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The teardown homepage is available at `/` and `/teardown`; the partner page is at `/partnerwithus`.

## Standalone exports

The `standalone/` folder contains self-contained HTML exports for the homepage and 13 teardowns. Open any file directly or serve the folder over HTTP; these exports include their bundled assets and do not replace the Vite pages above.

## Create the deployable build

```bash
npm run build
```

This creates a `dist` folder. Upload it to a static website host. For Vercel and Netlify, use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

The HTML pages use the local `support.js` runtime and the supplied Chargeflow pricing image. Speaker illustrations are loaded from DiceBear when the teardown page opens.
