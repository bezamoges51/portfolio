import { defineRouting } from "next-intl/routing";

// To add German later: add "de" here and create messages/de.json.
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
