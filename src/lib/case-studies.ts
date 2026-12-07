import type { ComponentType } from "react";

export type CaseStudyMeta = {
  title: string;
  summary: string;
  year: string;
  role: string;
  /** Path under /public, e.g. "/images/case-studies/my-project/cover.jpg" */
  cover?: string;
  /** true = behind the password gate (NDA work) */
  protected: boolean;
};

export type CaseStudy = CaseStudyMeta & { slug: string };

/**
 * The order of this list is the order on the home page.
 * To add a case study: create content/case-studies/<slug>.mdx and add the slug here.
 */
export const caseStudySlugs = ["sample-public", "sample-protected"] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];

export function isCaseStudySlug(slug: string): slug is CaseStudySlug {
  return (caseStudySlugs as readonly string[]).includes(slug);
}

async function load(slug: CaseStudySlug) {
  return (await import(`@content/case-studies/${slug}.mdx`)) as {
    default: ComponentType;
    meta: CaseStudyMeta;
  };
}

export async function getCaseStudyMeta(slug: CaseStudySlug): Promise<CaseStudy> {
  const { meta } = await load(slug);
  return { ...meta, slug };
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  return Promise.all(caseStudySlugs.map(getCaseStudyMeta));
}

export async function getCaseStudyContent(slug: CaseStudySlug) {
  const { default: Content } = await load(slug);
  return Content;
}
