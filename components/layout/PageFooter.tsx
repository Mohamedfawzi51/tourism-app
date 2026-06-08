import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type PageFooterProps = {
  namespace?: "homesPage.footer" | "activitiesPage.footer" | "jobsPage.footer";
  highlight?: string;
};

const FOOTER_LINKS = [
  "about",
  "contact",
  "realEstate",
  "careers",
  "attractions",
  "legal",
  "privacy",
] as const;

export function PageFooter({
  namespace = "homesPage.footer",
  highlight,
}: PageFooterProps) {
  const t = useTranslations(namespace);

  const linkHref = (key: string) => {
    if (key === "realEstate") return "/homes";
    if (key === "careers" || key === "attractions") return "/activities";
    return "#";
  };

  return (
    <footer className="w-full px-margin-mobile md:px-margin-desktop py-stack-lg flex flex-col items-center gap-base bg-london-navy dark:bg-surface-container-highest">
      <div className="w-full max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-gutter mb-stack-md">
        <Link href="/" className="text-headline-md text-premium-gold">
          London Eyes
        </Link>
        <div className="flex flex-wrap justify-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link}
              href={linkHref(link)}
              className={`text-label-sm hover:text-premium-gold underline transition-all ${
                highlight === link
                  ? "text-premium-gold font-bold"
                  : "text-surface-variant"
              }`}
            >
              {t(link)}
            </Link>
          ))}
        </div>
      </div>
      <p className="text-body-sm text-surface-white opacity-80 text-center">
        {t("copyright")}
      </p>
    </footer>
  );
}
