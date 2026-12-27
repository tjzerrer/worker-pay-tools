import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://timeandpaytools.com",
  integrations: [react(), sitemap({ filter: page => !/\/contact\/thanks\/?$/.test(page) })]
});