# Unyime Edet — portfolio

Single-page portfolio for figurative painter Unyime Edet (oil & watercolour).
Next.js 16 (App Router, Turbopack) + Lenis smooth scroll. No backend: the enquiry form composes an email in the visitor's mail app.

```bash
npm install
npm run dev
```

## Where things live

- `src/content/site.ts` — all copy, works, sizes, FAQs, films. Edit here.
- `public/works/` — cleaned artwork photos (WebP) and detail crops.
- `public/film/` — muted, web-encoded studio films and their posters.
- `src/app/globals.css` — the colour system and all styles.

## Colour system

Taken from the paintings: green-black ground `#101413`, watercolour paper `#f4f0e8`,
vermilion `#e2482d` (the gele, the hair, the snooker baize), verdigris `#3e8c80`
and ochre `#c9973f`.

## Image preparation

Source photos came from the artist's Drive folder. Primary shots were edge-trimmed,
levelled (oils) or paper white-balanced (watercolours), lightly sharpened and exported
to WebP at max 1600px. Studio views were only levelled so they still read as "in the room".
