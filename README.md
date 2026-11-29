# Mira Solenne — Fantasy Author Portfolio

The third original author website in Chapterform’s portfolio series. Its visual identity uses midnight blue, copper, cool white, illustrated worlds and celestial ornament. Cinzel, Alegreya and Outfit give it its own typography. The author and all six novels are fictional portfolio concepts.

## Run locally

Requires Node.js 22+ and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm test
npm run build
npm run typecheck
```

The production build is a static Next.js export in `out/`. Upload that directory to a static host. The source ZIP includes `package-lock.json` for repeatable installation; installed dependencies and build output are not included.

## Included experience

- A painted, panoramic home page with all six illustrated book covers.
- A searchable collection with filters for the trilogy and standalone stories.
- Six separate book pages, original descriptions, themes and downloadable opening excerpts.
- A native dialog reader with three pages per excerpt, page-turn motion, keyboard escape and focus handling.
- The Morrowlands atlas: six interactive locations, original artwork, lore and links to their books. The selected location can be linked through `?place=asterwatch` and the other IDs in `data/places.json`.
- The Story Compass: a three-question guide with 24 possible answer combinations. Each of the six books can be the first recommendation. Later series entries explicitly link to book one for new readers.
- Author, Letters, Contact, Privacy and custom not-found pages.
- Demo forms, a clear-local-data control, reduced-motion styles and responsive layouts.
- Nine original optimized raster assets, six text excerpts, font licenses and the visual prompt set.

## Exactly six books

**The Asterfall Cycle**, in order:

1. A Crown of Borrowed Stars.
2. The Sea That Kept the Moon.
3. When the Last Kingdom Wakes.

**Standalone journeys:**

- The House of Sleeping Maps — cozy fantasy.
- The Orchard of Glass Saints — dark fantasy.
- A Promise Written in Ash — romantic fantasy.

There are no real sales, reviews, awards or endorsements represented. No retail checkout links are supplied for fictional books. Replace the concepts with a real author’s catalogue before using the site as that author’s public profile.

## Optional Supabase storage

Without credentials, the signup and contact forms store entries only in the visitor’s browser. They clearly state that no email is sent. The Story Compass keeps answers only in page memory. Atlas selection is stored in the current URL, not in a database.

To record form entries in your own Supabase project:

1. Run `supabase/schema.sql` in that project’s SQL editor.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the public project URL and anonymous key. Never put a service-role key into browser code.
4. Restart development, or rebuild the static export with those variables present.

The adapter inserts into `mira_letters` and `mira_notes`. Row-level security allows validated inserts but no public reads, updates or deletes. Review submissions in the owner’s Supabase dashboard or through a separately authenticated admin tool.

This records signups and messages. It does not send newsletters, confirmation emails or contact notifications. Connect an email service and update the privacy notice for a real author’s launch.

## Where to edit

| Content or feature                    | Source                                       |
| ------------------------------------- | -------------------------------------------- |
| Books, series order, opening text     | `data/books.json`                            |
| Atlas locations and lore              | `data/places.json`                           |
| Compass questions and ranking         | `lib/compass.mjs`                            |
| Home page                             | `app/page.tsx`                               |
| Visual identity and responsive layout | `app/globals.css`                            |
| Book collection                       | `components/book-library.tsx`                |
| Native excerpt reader                 | `components/excerpt-dialog.tsx`              |
| Interactive map                       | `components/atlas.tsx`                       |
| Story Compass                         | `components/story-compass.tsx`               |
| Forms and optional database           | `components/forms.tsx`, `lib/submissions.ts` |
| Metadata and font imports             | `app/layout.tsx`                             |
| Images and opening downloads          | `public/images/`, `public/excerpts/`         |

Change `metadataBase` in `app/layout.tsx` for your own domain. Regenerate the downloadable `.txt` files when changing excerpt content. Keep book slugs and atlas references in sync; the included tests check their relationships.

## Assets and licenses

All nine raster assets were created with the built-in image generation tool. The exact prompts are in `ASSET_PROMPTS.md`; optimized WebP files are bundled under `public/images/`. The author portrait depicts a fictional person. The atlas is decorative fictional art, not real geography.

The small stars, compass ornament and book icon are native SVG UI components. Fonts install through Fontsource and their licenses are included in `public/fonts/`. No analytics or advertising scripts have been added.
