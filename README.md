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
  content/         Events and team members (Markdown), schemas in src/content.config.ts
  data/club.json   Club facts: email, schedule, socials, legal details, partner formats
  styles/global.css     Tailwind setup, colour tokens and shared `club-*` utilities
.pages.yml         Pages CMS configuration (see "Editing content")
```

- **Edit text:** open the page in `src/pages/` — card, step and FAQ content is plain data in each file.
- **Add a page:** create `src/pages/<name>/index.astro` using `BaseLayout`; it is added to the
  sitemap automatically. Add it to `NAV_LINKS` in `src/consts.ts` to show it in the menu.
- **FAQ sections** also emit `FAQPage` structured data for search engines.
- **Contact links** can preselect the subject: `contactHref("University partnership")` →
  `/contact/?subject=University%20partnership`.

## Editing content

Board members edit events, the team and the club facts in the browser with
[Pages CMS](https://pagescms.org), without touching code. The editable parts are defined in
`.pages.yml`:

- **Events** (`src/content/events/`): title, topic, start and end time (Zurich time), venue,
  address, map link, level, price, an optional external registration link and the description.
  Past events drop off the upcoming list automatically.
- **Team** (`src/content/team/`): name, role, short bio, photo, LinkedIn profile and display order.
  Photos are uploaded to `src/assets/team/`.
- **Club facts** (`src/data/club.json`): club email, regular session details, social profiles,
  the legal details used on the legal notice and privacy notice, and the partner formats.

Editors open **negotiationclubzurich.ch/admin/**, which forwards to the editor.

Without upcoming events, everything about them (navigation link, homepage and workshop sections,
"Next event", the event field in the join form) disappears by itself and returns with the next date.
The team sections hide the same way when there are no members. A nightly build moves finished
events to "Past events"; GitHub pauses it after 60 days without repository activity, and it can be
switched back on in the **Actions** tab.

To set it up, sign in at [app.pagescms.org](https://app.pagescms.org) with a GitHub account that
has write access to this repository, install the Pages CMS GitHub App for this repository and open it. Collaborators without a GitHub
account can be invited by email from Pages CMS.

What happens on save: Pages CMS commits the change to the repository, GitHub Actions builds the
site (see Deployment) and the update is live a few minutes later. If a build fails, for example
because a required field is empty or a link is not a full URL, the live site stays as it was;
check the **Actions** tab on GitHub for the error.

## Placeholder content to replace

Sample content is marked so it is easy to find before launch:

- [ ] **Team:** add roles, short bios and photos. Empty fields are hidden.
- [ ] **Club facts** in `src/data/club.json`: the regular session details
      (hidden until filled in), the legal address, responsible
      person, email and the partner formats (durations, group sizes, prices).
      Set `placeholder` to `false` when done.
- [ ] **Photos:** the AI-generated scenes in `src/assets/photos/` (see `src/photos.ts`) should be
      replaced with photos from real club sessions once there are some.
- [ ] **Legal pages:** the legal notice and privacy notice show only their heading for now. Drafts are
      in `src/pages/legal-notice/` and `src/pages/privacy/`. Have them reviewed, fill in the legal
      details, then tick "Publish legal pages" under Club facts. Do this before the site goes live.

## Deployment

`.github/workflows/ci.yml` runs on every pull request (format check, type-check, build) and on
pushes to `main` also deploys `dist/` to GitHub Pages.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
