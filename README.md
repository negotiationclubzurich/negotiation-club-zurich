# Negotiation Club Zurich

Website for [negotiationclubzurich.ch](https://negotiationclubzurich.ch), built with
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed to GitHub Pages.

## Develop

Requires Node 22.23+ (see `.nvmrc`).

```sh
npm install
npm run dev -- --background
```

| Script            | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Local dev server with hot reload               |
| `npm run build`   | Static build into `dist/`                      |
| `npm run preview` | Serve the built `dist/` locally                |
| `npm run check`   | Type-check `.astro` and `.ts` files            |
| `npm run format`  | Format everything with Prettier                |
| `npm run ci`      | Format check + type-check + build (same as CI) |

## Brand and imagery

The header and favicon use the Laurel crest in `public/crests/laurel.svg`. The footer uses the same SVG with the `#reverse` fragment for the navy background.

The heroes and footer use AI-generated prints in `src/assets/prints/`. The homepage switches from the wide Zurich panorama to a closer river view on small screens.

The workshop gallery uses four AI-generated scenes of fictional Zurich sessions. The university and company panels use Unsplash photographs. All six images live in `src/assets/photos/` with descriptions in `src/photos.ts`.

## Structure

```
public/            Static files including CNAME, robots.txt and crests/laurel.svg
src/
  consts.ts        Site info, navigation, contact subjects, Formspree endpoint
  layouts/         BaseLayout: <head>, SEO meta, header, footer
  components/      Hero, Partners, SessionGallery, CaseStudy, Faq, Footer, …
  pages/           One file per URL (/, /universities/, /companies/, /workshops/, /contact/)
  pages/sitemap.xml.ts  Generates /sitemap.xml from the pages folder
  styles/global.css     Tailwind setup, colour tokens (light + dark), angled-shape utilities
```

- **Edit text:** open the page in `src/pages/` — card, step and FAQ content is plain data in each file.
- **Add a page:** create `src/pages/<name>/index.astro` using `BaseLayout`; it is added to the
  sitemap automatically. Add it to `NAV_LINKS` in `src/consts.ts` to show it in the menu.
- **FAQ sections** also emit `FAQPage` structured data for search engines.
- **Contact links** can preselect the subject: `contactHref("University partnership")` →
  `/contact/?subject=University%20partnership`.

## Deployment

`.github/workflows/ci.yml` runs on every pull request (format check, type-check, build) and on
pushes to `main` also deploys `dist/` to GitHub Pages.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
