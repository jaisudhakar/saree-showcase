# NOOLAM · Kanchipuram Silk — animated saree showcase

A heritage silk-store landing page built from the section prompts in
[alagappan567/noolam-saree-showcase](https://github.com/alagappan567/noolam-saree-showcase)
(that repo holds only screenshots and prompts, no code).

The photography and video are **AI-generated with Kling** (Kling Image 4.0 stills, Kling Video 3.0
Turbo clips) and saved in the repo, so the site has no external image dependencies. The film
and reel "sound" is a tanpura-style drone generated with WebAudio.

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

## Put it live on cPanel

The site is fully static (`output: "export"`), so any cPanel shared hosting works. No Node.js is needed on the server.

1. Build: `npm install`, then `npm run build`. The whole site is now in `out/`, including `.htaccess`.
2. Zip the **contents** of `out/` (not the folder itself): `cd out && zip -r ../noolam-cpanel.zip .`
3. In cPanel, open **File Manager → public_html** (or the folder of an addon domain or subdomain). Use
   **Settings → Show Hidden Files** so `.htaccess` is visible. Move any old `index.html` or `index.php` out of the way.
4. **Upload** `noolam-cpanel.zip`, then right-click it → **Extract**. `index.html`, `_next/`, `images/`, `videos/`
   and `.htaccess` must sit directly in `public_html`. Then delete the zip.
5. Turn on HTTPS: **SSL/TLS Status → Run AutoSSL**. Then uncomment the "Force HTTPS" block in `.htaccess`.

The site must be served from the root of a domain or subdomain (`noolam.com` or `shop.noolam.com`). It will not
work from a subfolder like `example.com/noolam`, because asset paths start with `/`. To use a subfolder, set
`basePath: "/noolam"` in `next.config.mjs` and add the same prefix to the `/images/…` and `/videos/…` paths.

`public/.htaccess` sets the video, WebP and font types, gzip compression, long caching for hashed build
files, and the 404 page.

## Where things live

- `lib/data.ts` – all products, looks, reels, bridal pieces and copy (edit names/prices/colours here)
- `components/*.tsx` – one file per section
- `app/globals.css` – house style (maroon · temple gold · ivory) and every keyframe
- `public/images/` – generated stills, exported as WebP:
  - `hero.webp` – showroom (also the hero video poster)
  - `moods/0-5` – Six Moods arches · `bridal/0-6` – Bridal arches
  - `looks/0-7` – Try the Look models, background removed (index = order in `LOOKS`); the
    "In this look" thumbnails are crops of these, set in `CROP` in `TryTheLook.tsx`
  - `pick/0-7` – Pick a Silk models, background removed
  - `rack/<id>` – sarees, half sarees and blouses on hangers, background removed (file name = rack item `id`)
  - `film/0-4` – Muse Film scenes · `life/0-6` – lifestyle columns beside the film (count set in `LIFE_PHOTOS`)
  - `reels/0-4` – reel posters
- `public/videos/` – `hero.mp4` and `reel-0…4.mp4`, short clips looped forward-and-back
- `components/art/` – the earlier SVG illustration kit; only its types are still used by `lib/data.ts`

### Replacing an image

Keep the file name and drop in a new file of the same shape (portrait for looks, moods, bridal,
reels and lifestyle; landscape for hero and film). Cut-out folders (`looks`, `pick`, `rack`) need a
transparent background.
