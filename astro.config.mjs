// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL || "https://getfoehn.com",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
  i18n: {
    locales: ["ru", "en"],
    defaultLocale: "ru",
    routing: { prefixDefaultLocale: false },
  },
});
