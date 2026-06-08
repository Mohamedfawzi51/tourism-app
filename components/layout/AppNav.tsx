"use client";

import Image from "next/image";
import { Bell, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useDemo } from "@/components/demo/DemoProvider";

const NAV_ITEMS = [
  { key: "homes" as const, href: "/homes" },
  { key: "jobs" as const, href: "/jobs" },
  { key: "activities" as const, href: "/activities" },
  { key: "news" as const, href: null },
  { key: "premium" as const, href: null },
] as const;

type AppNavProps = {
  variant?: "default" | "grouped";
  showJobSearch?: boolean;
};

const PROFILE_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBFzWrHqZHUTfDbjul6BVTKaBFjTplzEKZEbLaG5njZj8Bf8DqRSRjQoOjPIIQN1ocQTd5hpaTdtnY_My0gNmBSY3jP_o6BmntyS3BJZkA6gHPKDVFV-6oASnRDsgBbVysqICbggZvSsEyXa7BrQiA7JKIjjq3J99w2Et-7hpP1fWG8u-WV7hrWmeu96SPsxxzVQftG-ewKAlDXIXseEMq7Y8H9oG7-qlFHvOG7oprYuJ6leoLJfZF7tHFANHt-cLALIkpGML1HR1mV";

export function AppNav({ variant = "default", showJobSearch = false }: AppNavProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { showToast } = useDemo();

  const isActive = (href: string | null, key: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderNavLink = (item: (typeof NAV_ITEMS)[number]) => {
    const active = isActive(item.href, item.key);
    const className = active
      ? "text-royal-blue font-bold border-b-2 border-royal-blue pb-1 text-label-md"
      : "text-on-surface-variant font-label-md hover:text-royal-blue transition-colors";

    if (item.href) {
      return (
        <Link key={item.key} href={item.href} className={className}>
          {t(item.key)}
        </Link>
      );
    }

    return (
      <button
        key={item.key}
        type="button"
        onClick={() => showToast(t("comingSoon"))}
        className={`${className} cursor-pointer bg-transparent border-none`}
      >
        {t(item.key)}
      </button>
    );
  };

  if (variant === "grouped") {
    return (
      <header className="sticky top-0 z-50 w-full flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 bg-surface-white shadow-sm border-b border-border-light">
        <div className="flex items-center gap-gutter min-w-0">
          <Link
            href="/"
            className="text-headline-lg font-black text-london-navy shrink-0"
          >
            {t("brand")}
          </Link>
          <nav className="hidden md:flex items-center gap-6 overflow-x-auto">
            {NAV_ITEMS.map(renderNavLink)}
          </nav>
        </div>

        <div className="flex items-center gap-base shrink-0">
          <button
            type="button"
            onClick={() => showToast(t("businessDashboard"))}
            className="hidden lg:block px-4 py-2 border border-outline rounded-lg text-label-md hover:bg-surface-container-low transition-colors"
          >
            {t("businessDashboard")}
          </button>
          <div className="flex items-center gap-3 border-s border-outline-variant ps-4 ms-1">
            <LanguageSwitcher variant="icon" />
            <button
              type="button"
              onClick={() => showToast(t("notifications"))}
              className="text-on-surface-variant hover:text-royal-blue transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => showToast(t("account"))}
              className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant"
              aria-label="Account"
            >
              <Image
                src={PROFILE_IMAGE}
                alt="Profile"
                width={32}
                height={32}
                className="object-cover w-full h-full"
              />
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 bg-surface-white dark:bg-inverse-surface shadow-sm border-b border-border-light dark:border-outline-variant transition-all duration-200">
      <div className="flex items-center gap-stack-md min-w-0">
        <Link
          href="/"
          className="text-headline-lg font-black text-london-navy dark:text-inverse-primary shrink-0"
        >
          {t("brand")}
        </Link>
        <nav className="hidden md:flex items-center gap-6 overflow-x-auto">
          {NAV_ITEMS.map(renderNavLink)}
        </nav>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        {showJobSearch && (
          <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant gap-2">
            <Search className="w-4 h-4 text-outline" />
            <input
              type="text"
              placeholder={t("jobSearchPlaceholder")}
              className="bg-transparent border-none focus:ring-0 text-label-md w-48 text-end outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  showToast(t("searching"));
                }
              }}
            />
          </div>
        )}

        <LanguageSwitcher variant={showJobSearch ? "icon" : "default"} />

        {!showJobSearch && (
          <button
            type="button"
            onClick={() => showToast(t("notifications"))}
            className="p-2 hover:bg-surface-container rounded-full transition-colors hidden sm:block"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
          </button>
        )}

        {showJobSearch ? (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => showToast(t("notifications"))}
              className="text-on-surface-variant hover:text-royal-blue transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => showToast(t("account"))}
              className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant"
              aria-label="Account"
            >
              <Image
                src={PROFILE_IMAGE}
                alt="Profile"
                width={32}
                height={32}
                className="object-cover w-full h-full"
              />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => showToast(t("businessDashboard"))}
            className="hidden sm:block bg-royal-blue text-surface-white px-stack-md py-2 rounded-lg text-label-md active:scale-95 transition-all duration-200"
          >
            {t("businessDashboard")}
          </button>
        )}
      </div>
    </header>
  );
}
