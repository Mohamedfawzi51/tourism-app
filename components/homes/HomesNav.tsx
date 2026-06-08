"use client";

import { Bell, UserCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const navItems = ["homes", "jobs", "activities", "news", "premium"] as const;

export function HomesNav() {
  const t = useTranslations("nav");

  return (
    <nav className="sticky top-0 z-50 w-full flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 bg-surface-white dark:bg-inverse-surface shadow-sm border-b border-border-light dark:border-outline-variant">
      <div className="flex items-center gap-gutter">
        <Link
          href="/"
          className="text-headline-lg font-black text-london-navy dark:text-inverse-primary"
        >
          {t("brand")}
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item}
              href={item === "homes" ? "/homes" : "#"}
              className={
                item === "homes"
                  ? "text-royal-blue font-body-md hover:text-royal-blue transition-colors"
                  : "text-on-surface-variant font-body-md hover:text-royal-blue transition-colors"
              }
            >
              {t(item)}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-base">
        <button
          type="button"
          className="hidden lg:block px-4 py-2 border border-london-navy text-london-navy rounded-lg text-label-md hover:bg-surface-container transition-colors"
        >
          {t("businessDashboard")}
        </button>
        <div className="flex items-center gap-3">
          <LanguageSwitcher variant="icon" />
          <button
            type="button"
            className="cursor-pointer text-on-surface-variant hover:text-royal-blue transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="cursor-pointer text-on-surface-variant hover:text-royal-blue transition-colors"
            aria-label="Account"
          >
            <UserCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
