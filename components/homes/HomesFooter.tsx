import { Globe, Share2, Link2 } from "lucide-react";
import { useTranslations } from "next-intl";

const footerLinks = [
  "about",
  "contact",
  "realEstate",
  "careers",
  "attractions",
  "legal",
  "privacy",
] as const;

export function HomesFooter() {
  const t = useTranslations("homesPage.footer");

  return (
    <footer className="w-full px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col items-center gap-base bg-london-navy dark:bg-surface-container-highest">
      <div className="w-full max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-stack-md border-b border-white/10 pb-stack-md mb-stack-md">
        <span className="text-headline-md text-premium-gold">London Eyes</span>
        <div className="flex flex-wrap gap-stack-md">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-label-sm text-surface-variant hover:text-premium-gold underline transition-all"
            >
              {t(link)}
            </a>
          ))}
        </div>
      </div>

      <div className="w-full max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-body-sm text-surface-white">{t("copyright")}</p>
        <div className="flex gap-4">
          <Share2 className="w-5 h-5 text-surface-white cursor-pointer hover:text-premium-gold transition-colors" aria-label="Share" />
          <Globe className="w-5 h-5 text-surface-white cursor-pointer hover:text-premium-gold transition-colors" aria-label="Website" />
          <Link2 className="w-5 h-5 text-surface-white cursor-pointer hover:text-premium-gold transition-colors" aria-label="Social" />
        </div>
      </div>
    </footer>
  );
}
