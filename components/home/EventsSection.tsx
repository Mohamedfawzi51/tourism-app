import { ArrowRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";

const EVENTS = [
  { key: "chelseaFlower" as const, icon: ArrowRight },
  { key: "southBank" as const, icon: ArrowRight },
  { key: "techWeek" as const, icon: ArrowRight },
  { key: "touristGuide" as const, icon: Download },
];

export function EventsSection() {
  const t = useTranslations("events");

  return (
    <section className="py-stack-lg px-margin-mobile md:px-margin-desktop bg-london-navy text-surface-white">
      <div className="max-w-container-max mx-auto text-center mb-stack-lg">
        <h2 className="text-headline-lg mb-4 text-premium-gold">
          {t("title")}
        </h2>
        <p className="text-body-lg text-surface-white/80 max-w-2xl mx-auto">
          {t("subtitle")}
        </p>
      </div>

      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {EVENTS.map((event) => {
          const Icon = event.icon;
          return (
            <div
              key={event.key}
              className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <span className="text-premium-gold font-bold block mb-2 text-label-md">
                {t(`${event.key}.date`)}
              </span>
              <h5 className="text-headline-md mb-4">
                {t(`${event.key}.title`)}
              </h5>
              <p className="text-surface-white/60 text-body-sm mb-6">
                {t(`${event.key}.description`)}
              </p>
              <Icon className="w-5 h-5 text-premium-gold group-hover:-translate-x-2 rtl:group-hover:translate-x-2 transition-transform" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
