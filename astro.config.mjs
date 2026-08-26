import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Drives sitemap + canonical + OG URLs, so it must match the deployed origin
// exactly. A stale value here is why a shared link shows a blank preview card.
//
// The workers.dev hostname still resolves and still serves the site, but it is not
// the canonical origin any more. Leaving it here would point every canonical tag,
// sitemap entry and OG url at the wrong host, which splits search ranking between
// two addresses for the same page.
const SITE = "https://felipeduenas.dev";

export default defineConfig({
  site: SITE,
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    // Dual themes emit --shiki-dark vars alongside the light colours, so code
    // blocks follow the theme toggle without a second highlight pass.
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: true,
    },
  },
});
