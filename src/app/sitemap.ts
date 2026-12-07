import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllCaseStudies } from "@/lib/case-studies";
import { site } from "@/lib/site";

// Protected case studies are left out on purpose.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const studies = (await getAllCaseStudies()).filter((s) => !s.protected);
  return routing.locales.flatMap((locale) => [
    { url: `${site.url}/${locale}` },
    { url: `${site.url}/${locale}/about` },
    ...studies.map((s) => ({ url: `${site.url}/${locale}/work/${s.slug}` })),
  ]);
}
