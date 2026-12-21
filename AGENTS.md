## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project conventions

- Static site deployed to GitHub Pages by `.github/workflows/ci.yml`; keep it fully static (no SSR adapter).
- Before committing, run `npm run ci` (Prettier check, `astro check`, build).
- Styling is Tailwind v4 utilities; theme tokens and custom `clip-*` utilities live in `src/styles/global.css`.
- Use the existing components in `src/components/` and shared values in `src/consts.ts` rather than duplicating markup.
