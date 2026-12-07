import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="mx-auto mt-24 w-full max-w-5xl border-t border-border px-6 py-10">
      <p className="mb-4 text-lg font-medium">{t("contact")}</p>
      <ul className="flex gap-6 text-fg-muted">
        <li>
          <a href={`mailto:${site.email}`} className="hover:text-fg">
            {t("email")}
          </a>
        </li>
        <li>
          <a href={site.linkedin} className="hover:text-fg" target="_blank" rel="noopener noreferrer">
            {t("linkedin")}
          </a>
        </li>
      </ul>
    </footer>
  );
}
