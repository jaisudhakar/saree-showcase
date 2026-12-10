# NOOLAM · Kanchipuram Silk — animated saree showcase

A heritage silk-store landing page built from the section prompts in
[alagappan567/noolam-saree-showcase](https://github.com/alagappan567/noolam-saree-showcase)
(that repo holds only screenshots and prompts, no code).

Every image is an **original illustration drawn in code** (SVG): draped figures, sarees on
hangers, blouses, jewellery, the showroom, and the lifestyle backdrops. So the site has no
external image dependencies. The film and reel "sound" is a tanpura-style drone generated
with WebAudio.

## Sections

| Section | What moves |
| --- | --- |
| Hero | Perspective showroom with mouse parallax, slow zoom-in, swaying hanging sarees, flickering lights, light beam; word-by-word headline; gold ticker |
| Six Moods | Gopuram-arch windows with finials; arches lift, glow and get a light sweep on hover |
| Try the Look | Drag / scroll / arrow carousel of 8 styled looks (side looks blur and fade); "In this look" panel with 6 pieces and a 10%-off bundle |
| Pick a Silk | Fanned arc of colour cards: tilt toward the cursor, press down, "poke" the silk (wobble + ripple), `+` flies the saree into the bag |
| The Rack | Chrome rail with filter chips and counts; hangers slide on/off, come forward on hover; click lifts a piece off the rail (shared-element animation) with Front/Back flip, sizes, arrows, Esc to close |
| The Muse Film | 16:9 "film" of Ken-Burns shots inside a gold frame, Sound on/off, two lifestyle columns scrolling in opposite directions |
| The Muse Reels | 5 reels on a 3D curved arc, autoplay progress bar, prev / pause / next, tap centre for full screen with sound |
| Bridal | Arch-topped cards on a curved carousel, discount tags, add to cart + wishlist |
| The Weave | An animated loom weaving a korvai border line by line |

A bag + wishlist drawer (saved in `localStorage`), toasts and fly-to-bag animations tie it together.
Animations respect `prefers-reduced-motion`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out (deploy anywhere: Netlify, Vercel, GitHub Pages)
```

Stack: Next.js (App Router, static export), React, TypeScript, framer-motion, plain CSS.

## Where things live

- `lib/data.ts` – all products, looks, reels, bridal pieces and copy (edit names/prices/colours here)
- `components/art/` – the illustration kit (`DrapedFigure`, `Garments`, `Showroom`, `Scene`, `fabric` weaves)
- `components/*.tsx` – one file per section
- `app/globals.css` – house style (maroon · temple gold · ivory) and every keyframe

### Using real photos instead

Each section takes its art from one component, so swapping in photography is local. For example,
replace `<DrapedFigure …/>` in `TryTheLook.tsx` / `PickASilk.tsx` with an `<img>` of a cut-out
model, or `<Scene …/>` in `MuseFilm.tsx` with a `<video>`.
