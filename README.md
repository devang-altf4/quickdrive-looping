# Quick Drive / Loop

Site A is a single-page car rental demo for Quick Drive Car Rentals LLC. It uses Vite, React 19, TypeScript, GSAP 3, Marcellus and Jost. The loader doors, sticky parting-title hero, overlapping statement, horizontal fleet rail, velocity marquee and foil footer are adapted from the Bellavierre looping project.

## Run locally

Use Node.js 22.12+ and run these commands from `site-loop`.

```sh
npm ci
npm run dev
```

Vite uses `http://127.0.0.1:4190` with a strict port. To verify TypeScript and produce the production bundle, run `npm run build`. To serve that bundle locally, run `npm run preview`.

The booking enquiry opens WhatsApp to the reservations number with the form fields in the message. Opening the link leaves sending the message to the visitor. The demo has no backend or payment processing.

## Media

The real Quick Drive logo, favicon, category photos, team photo and 12 fleet photos are local to `public/`. Run `npm run prepare:fleet` from this folder to regenerate the fleet photos from `../client-data/fleet/` at 800 and 1600 pixels wide.

With Bash and FFmpeg on PATH, run `npm run prepare:media` to encode the Flow films and extract first-frame JPEG posters. The script crops to 94% from the top-left to remove the bottom-right Flow mark and emits silent H.264 with CRF 24 and fast-start. It also accepts poster-only images from `../assets/flow-images/` with the source or destination basename and a JPG, JPEG, PNG, WebP or AVIF extension. Restart Vite or rebuild after adding media so it discovers the new files.

| Source in `../assets/flow-videos/` | Generated MP4 | Generated JPEG |
| --- | --- | --- |
| `loop-hero-16x9.mp4` | `public/media/hero/hero-landscape.mp4` | `public/media/hero/hero-landscape.jpg` |
| `loop-hero-9x16.mp4` | `public/media/hero/hero-portrait.mp4` | `public/media/hero/hero-portrait.jpg` |
| `loop-delivery.mp4` | `public/media/loops/delivery.mp4` | `public/media/loops/delivery.jpg` |
| `loop-airport.mp4` | `public/media/loops/airport.mp4` | `public/media/loops/airport.jpg` |
| `loop-roadside.mp4` | `public/media/loops/roadside.mp4` | `public/media/loops/roadside.jpg` |
| `loop-open-road.mp4` | `public/media/loops/open-road.mp4` | `public/media/loops/open-road.jpg` |

Landscape films are encoded at 1920 pixels wide and the portrait hero at 1080 pixels wide. The open-road still is included. Its Flow mark sits farther in from the right edge, so it uses a slightly tighter crop. The six Flow films and the remaining posters are pending. The supplied airport still was excluded because the distant figures may be generated people. Replace it with an approved still or clip before preparing that slot. To prepare one source at a time, pass its basename, for example `npm run prepare:media -- loop-open-road`.

Each film slot uses its local poster if available and otherwise the dark gradient with a slow orange light sweep. Reduced-motion visitors see stills or static gradients and can browse the fleet in a native horizontal rail.

