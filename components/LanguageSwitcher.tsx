"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

type LanguageSwitcherProps = {
  variant?: "default" | "icon";
};

export function LanguageSwitcher({ variant = "default" }: LanguageSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const nextLocale = locale === "ar" ? "en" : "ar";
    router.replace(pathname, { locale: nextLocale });
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={toggleLocale}
        className="cursor-pointer text-on-surface-variant hover:text-royal-blue transition-colors"
        aria-label={`Switch to ${locale === "ar" ? "English" : "Arabic"}`}
      >
        <Languages className="w-5 h-5" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="hidden md:flex items-center gap-stack-sm cursor-pointer hover:opacity-80 transition-opacity"
      aria-label={`Switch to ${locale === "ar" ? "English" : "Arabic"}`}
    >
      <span className="text-label-md text-on-surface-variant">
        {t("language")}: {locale === "ar" ? "AR" : "EN"}
      </span>
      <Languages className="w-5 h-5 text-london-navy" />
    </button>
  );
}
