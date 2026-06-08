import { Globe, HelpCircle, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="w-full px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col items-center gap-base bg-london-navy dark:bg-surface-container-highest">
      <div className="w-full max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start gap-stack-lg mb-stack-md border-b border-white/10 pb-stack-lg">
        <div className="flex flex-col gap-4">
          <span className="text-headline-md text-premium-gold">
            London Eyes
          </span>
          <p className="text-surface-variant text-body-sm max-w-xs">
            {t("tagline")}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-stack-lg">
          <div className="flex flex-col gap-2">
            <span className="text-surface-white font-bold mb-2">
              {t("services")}
            </span>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("realEstate")}
            </a>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("jobs")}
            </a>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("activities")}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-surface-white font-bold mb-2">
              {t("company")}
            </span>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("about")}
            </a>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("contact")}
            </a>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("careers")}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-surface-white font-bold mb-2">
              {t("legal")}
            </span>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("terms")}
            </a>
            <a
              href="#"
              className="text-surface-variant dark:text-on-surface-variant hover:text-premium-gold underline transition-all text-label-sm"
            >
              {t("privacy")}
            </a>
          </div>
        </div>
      </div>

      <div className="w-full max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-surface-variant">
        <p className="text-body-sm">{t("copyright")}</p>
        <div className="flex gap-4">
          <Globe className="w-5 h-5 cursor-pointer hover:text-premium-gold transition-colors" />
          <Share2 className="w-5 h-5 cursor-pointer hover:text-premium-gold transition-colors" />
          <HelpCircle className="w-5 h-5 cursor-pointer hover:text-premium-gold transition-colors" />
        </div>
      </div>
    </footer>
  );
}
