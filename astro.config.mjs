// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://negotiationclubzurich.ch",
  trailingSlash: "always",
  build: {
    format: "directory",
    // Inline small stylesheets so pages render without an extra request.
    inlineStylesheets: "auto",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
