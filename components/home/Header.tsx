"use client";

import { useEffect } from "react";
import { Bell, UserCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const navItems = [
  { key: "homes" as const, href: "/homes" },
  { key: "jobs" as const, href: "#" },
  { key: "activities" as const, href: "#" },
  { key: "news" as const, href: "#" },
  { key: "premium" as const, href: "#" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add("shadow-md");
        header.style.paddingTop = "12px";
        header.style.paddingBottom = "12px";
      } else {
        header.classList.remove("shadow-md");
        header.style.paddingTop = "16px";
        header.style.paddingBottom = "16px";
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 bg-surface-white dark:bg-inverse-surface shadow-sm border-b border-border-light dark:border-outline-variant transition-all duration-200">
      <div className="flex items-center gap-base">
        <Link
          href="/"
          className="text-headline-lg font-black text-london-navy dark:text-inverse-primary"
        >
          {t("brand")}
        </Link>
      </div>

      <nav className="hidden lg:flex items-center gap-gutter">
        {navItems.map((item) => {
          const isActive =
            item.href !== "#" &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.key}
              href={item.href}
              className={
                isActive
                  ? "text-royal-blue font-bold border-b-2 border-royal-blue pb-1 text-label-md"
                  : "text-on-surface-variant dark:text-surface-variant hover:text-royal-blue dark:hover:text-primary-fixed-dim transition-colors text-label-md"
              }
            >
              {t(item.key)}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-stack-md">
        <LanguageSwitcher />

        <div className="flex items-center gap-base">
          <button
            type="button"
            className="p-2 hover:bg-surface-container rounded-full transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button
            type="button"
            className="p-2 hover:bg-surface-container rounded-full transition-colors"
            aria-label="Account"
          >
            <UserCircle className="w-5 h-5" />
          </button>
        </div>

        <button
          type="button"
          className="hidden sm:block bg-royal-blue text-surface-white px-stack-md py-2 rounded-lg text-label-md active:scale-95 transition-all duration-200"
        >
          {t("businessDashboard")}
        </button>
      </div>
    </header>
  );
}
