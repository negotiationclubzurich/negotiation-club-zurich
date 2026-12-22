import type { APIRoute } from "astro";

// Every page under src/pages becomes a sitemap entry. Kept at /sitemap.xml so the
// URL already registered with search engines keeps working. The 404 and admin pages are left out.
const pages = import.meta.glob("./**/*.astro");

export const GET: APIRoute = ({ site }) => {
  const urls = Object.keys(pages)
    .map((file) =>
      file
        .replace(/^\.\//, "/")
        .replace(/index\.astro$/, "")
        .replace(/\.astro$/, "/"),
    )
    .filter(
      (path) => !path.includes("/_") && !path.includes("[") && !["/404/", "/admin/"].includes(path),
    )
    .sort()
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
