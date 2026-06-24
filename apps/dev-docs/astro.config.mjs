/**
 * Astro configuration for the developer documentation site.
 * @module @agrag-labs/dev-docs
 */
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: process.env.DOCS_SITE_TITLE ?? "Docs",
      social: [],
      sidebar: [
        {
          label: "Getting Started",
          items: [
            { label: "Introduction", slug: "index" },
            { label: "Quick Start", slug: "getting-started" },
          ],
        },
      ],
    }),
  ],
});
