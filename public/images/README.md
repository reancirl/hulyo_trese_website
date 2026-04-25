# Image assets

Drop your real photos in here. The site currently references Unsplash placeholders so it works out of the box — once you have your own assets, swap the URLs in the data files (see "Where each folder is used" below) and remove the Unsplash entries from `next.config.mjs > images.remotePatterns` if you no longer need them.

## Folder structure

```
public/images/
├── hero/                     Full-bleed hero photos for the home & inner-page banners
├── portfolio/
│   ├── weddings/             Wedding portfolio shots
│   ├── engagements/          Engagement portfolio shots
│   └── events/               Graduations, debuts, corporate, etc.
├── services/                 Cover photos for the three service cards
├── team/                     Photographer / cinematographer headshots
└── og/                       Open Graph share images (1200×630)
```

## Recommended sizes

| Use                     | Aspect    | Min resolution     | Notes                                       |
| ----------------------- | --------- | ------------------ | ------------------------------------------- |
| Home hero               | 16:9      | 2400 × 1350        | Will be cropped responsively                |
| Inner-page header       | 21:9      | 2400 × 1000        | About / Services / Portfolio / Contact      |
| Service card cover      | 4:5       | 1600 × 2000        | Three cards on the home grid                |
| Portfolio mosaic — tall | 3:4       | 1200 × 1600        | `span: "tall"` items                        |
| Portfolio mosaic — wide | 16:10     | 1600 × 1000        | `span: "wide"` items                        |
| Portfolio mosaic — square | 1:1     | 1200 × 1200        | `span: "square"` items                      |
| Team portrait           | 4:5       | 900 × 1125         |                                             |
| Open Graph              | 1.91:1    | 1200 × 630         | Used as social share preview                |

Export `.jpg` or `.webp` at quality 80–85. `next/image` will re-encode to AVIF/WebP automatically — no need to pre-optimize beyond reasonable file size.

## Where each folder is used

| Folder                          | Referenced from                                         |
| ------------------------------- | ------------------------------------------------------- |
| `hero/`                         | `components/Hero.tsx`, `components/PageHeader.tsx` (image prop) |
| `portfolio/weddings/`           | `lib/portfolio.ts` — items with `category: "weddings"`  |
| `portfolio/engagements/`        | `lib/portfolio.ts` — items with `category: "engagements"` |
| `portfolio/events/`             | `lib/portfolio.ts` — items with `category: "events"`    |
| `services/`                     | `lib/services.ts` — `cover` field per service           |
| `team/`                         | `app/about/page.tsx` — `team` array                     |
| `og/`                           | `lib/seo.ts` — `defaultOg` constant                     |

## Using a local image

Anything in `public/` is served from the site root. So a file at:

```
public/images/portfolio/weddings/maria-joaquin-01.jpg
```

is referenced in code as:

```ts
src: "/images/portfolio/weddings/maria-joaquin-01.jpg"
```

For example, in `lib/portfolio.ts`:

```ts
{
  id: "w-001",
  title: "Maria & Joaquin — Davao",
  category: "weddings",
  src: "/images/portfolio/weddings/maria-joaquin-01.jpg",
  alt: "Bride and groom embracing during golden hour ceremony in Davao",
  width: 1600,
  height: 2000,
  span: "tall",
},
```

Local paths don't need anything added to `next.config.mjs` — only remote hosts do.

## Naming convention (suggested)

Use lowercase, hyphenated, descriptive names. Include a sequence number when the same shoot has multiple frames:

```
maria-joaquin-davao-01.jpg
maria-joaquin-davao-02.jpg
anna-mart-eden-sunset.jpg
graduation-ateneo-2024-walk.jpg
```

Avoid spaces, capitals, and emoji in filenames — they break some CDNs and make `next/image` URLs ugly.

## Alt text

Always write meaningful `alt` text in `lib/portfolio.ts` and elsewhere. Describe the moment, not the file ("Bride hugging her father before walking the aisle" — not "IMG_2843"). Good alt text helps SEO *and* accessibility.
