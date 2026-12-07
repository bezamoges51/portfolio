import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import {
  caseStudySlugs,
  getCaseStudyContent,
  getCaseStudyMeta,
  isCaseStudySlug,
  type CaseStudySlug,
} from "@/lib/case-studies";
import { ACCESS_COOKIE, isGateConfigured, isValidToken } from "@/lib/access";
import { PasswordForm } from "./PasswordForm";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => caseStudySlugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isCaseStudySlug(slug)) return {};
  const meta = await getCaseStudyMeta(slug);
  // Protected case studies don't reveal their summary in search results or link previews.
  if (meta.protected) return { title: meta.title, robots: { index: false } };
  return { title: meta.title, description: meta.summary };
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  const { locale, slug } = await params;
  if (!isCaseStudySlug(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "CaseStudy" });
  const meta = await getCaseStudyMeta(slug);

  return (
    <article className="py-12">
      <Link href="/#work" className="text-sm text-fg-muted hover:text-fg">
        ← {t("back")}
      </Link>
      <header className="mt-8 max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{meta.title}</h1>
        <dl className="mt-6 flex gap-10 text-sm">
          <div>
            <dt className="text-fg-muted">{t("role")}</dt>
            <dd>{meta.role}</dd>
          </div>
          <div>
            <dt className="text-fg-muted">{t("year")}</dt>
            <dd>{meta.year}</dd>
          </div>
        </dl>
      </header>

      {meta.protected ? (
        // Reading the cookie makes this part dynamic, so protected content is
        // never baked into the static HTML.
        <Suspense fallback={null}>
          <ProtectedContent slug={slug} locale={locale} />
        </Suspense>
      ) : (
        <Content slug={slug} />
      )}
    </article>
  );
}

async function Content({ slug }: { slug: CaseStudySlug }) {
  const Body = await getCaseStudyContent(slug);
  return (
    <div className="prose prose-neutral mt-12 max-w-3xl dark:prose-invert prose-headings:tracking-tight">
      <Body />
    </div>
  );
}

async function ProtectedContent({ slug, locale }: { slug: CaseStudySlug; locale: string }) {
  const t = await getTranslations({ locale, namespace: "Gate" });

  if (!isGateConfigured()) {
    return <p className="my-12 text-fg-muted">{t("notConfigured")}</p>;
  }

  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!isValidToken(token)) {
    return (
      <PasswordForm
        labels={{
          title: t("title"),
          body: t("body"),
          label: t("label"),
          submit: t("submit"),
          error: t("error"),
        }}
      />
    );
  }

  return <Content slug={slug} />;
}
