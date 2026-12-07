import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAllCaseStudies } from "@/lib/case-studies";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const studies = await getAllCaseStudies();

  return (
    <>
      <Hero lines={[t("Home.heroLine1"), t("Home.heroLine2")]} intro={t("Home.heroIntro")} />
      <section id="work" aria-labelledby="work-heading" className="scroll-mt-8">
        <h2 id="work-heading" className="mb-6 text-sm font-medium uppercase tracking-wide text-fg-muted">
          {t("Home.selectedWork")}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {studies.map((study) => (
            <ProjectCard key={study.slug} study={study} protectedLabel={t("CaseStudy.protected")} />
          ))}
        </div>
      </section>
    </>
  );
}
