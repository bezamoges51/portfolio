import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const t = useTranslations();

  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
      <Link href="/" className="font-medium">
        {t("Site.name")}
      </Link>
      <nav className="flex items-center gap-6 text-sm">
        <Link href="/#work" className="text-fg-muted hover:text-fg">
          {t("Nav.work")}
        </Link>
        <Link href="/about" className="text-fg-muted hover:text-fg">
          {t("Nav.about")}
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
