# Williams Mug Store

Eight illustrated mugs and a browser-only shopping bag. This is an independent demo built with Vite, React, TypeScript and Tailwind CSS.

## Preview

Click any screenshot to see the full page. The images are static. Run the project locally to try the controls.

| Page | Desktop | Phone |
| --- | --- | --- |
| Home | [View homepage](preview/home1440.png) | [View homepage](preview/home390.png) |
| Collection | [View collection](preview/collection1440.png) | [View collection](preview/collection390.png) |
| Product | [View Cosmos](preview/product1440.png) | [View Cosmos](preview/product390.png) |

![Williams Mug Store homepage](preview/hero.png)

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
git clone https://github.com/kerry7252/mug-store-taste-test-2-.git mug-store-taste-test
cd mug-store-taste-test
npm ci
npm run dev
```

Open the address printed by Vite. For a production build and local preview, run the following.

```sh
npm run build
npm run preview -- --port 5194 --strictPort
```

For optional browser tests with the preview running, use a second terminal in the project folder.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/store.cjs
```

## Design note

The pale paper background keeps the eight patterns in focus. Vermilion ties the flower mark to the main actions. Instrument Serif gives the headlines the scale and rhythm of a homeware catalogue. DM Sans keeps prices, options and navigation legible at smaller sizes. Both fonts are bundled locally. Mobile layouts place the artwork above the controls, with two mugs per row in the collection. Desktop layouts use four columns.

## Editing and hosting

- Edit sample names, prices, descriptions, colours and sizes in `src/catalogue.ts`. Each design has one price across all its variants.
- Replace `MugArt` in `src/MugArt.tsx` to use photography later. All mugs are drawn in SVG.
- Routes are `/`, `/collection` and `/product/:id` (for example `/product/cosmos`). A static host must serve `index.html` on direct visits to app routes.
- The bag uses session storage for the current tab. There is no checkout, payment service, Shopify integration or backend.
- The story text uses the MIT-licensed Taste Skill word-highlight module. See `public/moments/LICENSE`.

[Read the checks and open design findings](CHECKS.md)
