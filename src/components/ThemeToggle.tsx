"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

const subscribe = () => () => {};

export function ThemeToggle() {
  const t = useTranslations("Theme");
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is only known in the browser; render a stable placeholder on the server.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t("toggle")}
      className="rounded-full border border-border px-3 py-1 text-sm text-fg-muted transition-colors hover:text-fg"
    >
      <span suppressHydrationWarning>{mounted ? (isDark ? t("light") : t("dark")) : " "}</span>
    </button>
  );
}
