import Image from "next/image";
import { MapPin, Search } from "lucide-react";
import { useTranslations } from "next-intl";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCY2YdDr4KfFuBOoHor6x_0n0VAQDJxmtYc0sy9uC_jeWZhR5gcHSP69ZbjuVYmauwlczCkEA2Tiaw15mI8qnvK5k1L-LDVmmNtB4h14Fywf66kJ7Taf4Jf-eKIBPq9LsT5eZ66_cwvLXVOkh5WWoBs5uawxlxvDwCof2vwgJ23OLR-okDxta38sObDak6TRH5hFuptgw8KM1OD9jJrirL2Pth-zDeHYLZEaxy2yUpSKBglC_oL521CLgxDENgd6OGdO4B_oS9s8aaP";

export function Hero() {
  const t = useTranslations("hero");

  const areas = [
    { value: "all", label: t("allAreas") },
    { value: "westminster", label: t("westminster") },
    { value: "camden", label: t("camden") },
    { value: "soho", label: t("soho") },
  ];

  return (
    <section className="relative h-[640px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt="Panoramic aerial view of London at sunset"
          fill
          priority
          className="object-cover brightness-[0.7]"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 w-full max-w-container-max px-margin-mobile md:px-margin-desktop text-center">
        <h1 className="text-display-lg md:text-display-lg text-surface-white mb-stack-md">
          {t("title")}
        </h1>
        <p className="text-body-lg text-surface-white/90 mb-stack-lg max-w-2xl mx-auto">
          {t("subtitle")}
        </p>

        <div className="glass-effect p-2 rounded-full shadow-xl max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-2">
          <div className="flex-1 w-full flex items-center gap-2 px-6 border-s-0 md:border-s border-outline-variant/30">
            <Search className="w-5 h-5 text-royal-blue shrink-0" />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-body-md py-4"
            />
          </div>

          <div className="flex-1 w-full flex items-center gap-2 px-6 border-s-0 md:border-s border-outline-variant/30">
            <MapPin className="w-5 h-5 text-royal-blue shrink-0" />
            <select className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-body-md py-4 cursor-pointer">
              {areas.map((area) => (
                <option key={area.value} value={area.value}>
                  {area.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="bg-royal-blue text-surface-white h-[56px] px-10 rounded-full text-label-md hover:bg-london-navy transition-colors w-full md:w-auto"
          >
            {t("search")}
          </button>
        </div>
      </div>
    </section>
  );
}
