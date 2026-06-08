import Image from "next/image";
import { MapPin, Search } from "lucide-react";
import { useTranslations } from "next-intl";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ2z6tUAgL9BS-rTa3Rbed73600YM7CxTQJR3Z1IYATa2iuqH4FxDHf5iWeXiy9-2nVr-HP8qhJ5zKtc_rp3t2NlWdYQef8KuO3W9l2wkEqOtT_fIjzsY5jMsI7l8ZxG-lzCd5FjKaOhCn29VD2qHEQMs2F7KK9WDoW0qyyjb9a143GOgrzK3ekcjDm67n5f0rHeP3I1X_K5pwZeIiCuozL_LtQDlc_jU6fZzADjAFwki3O2j_NvJIB2KbJfOwn8BfsMFY4NGXL_Sz";

export function HomesHero() {
  const t = useTranslations("homesPage.hero");

  return (
    <header className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt="London skyline at dusk"
          fill
          priority
          className="object-cover brightness-75"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 w-full max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-stack-lg">
          <h1 className="text-surface-white text-display-lg mb-4">{t("title")}</h1>
          <p className="text-surface-white text-body-lg opacity-90">{t("subtitle")}</p>
        </div>

        <div className="glass-card p-6 rounded-xl shadow-lg max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-label-md text-london-navy mb-2">
                {t("location")}
              </label>
              <div className="relative">
                <MapPin className="absolute end-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline pointer-events-none" />
                <input
                  type="text"
                  placeholder={t("locationPlaceholder")}
                  className="w-full pe-10 ps-4 py-3 bg-surface-white border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue outline-none text-body-md"
                />
              </div>
            </div>

            <div className="w-full sm:w-40">
              <label className="block text-label-md text-london-navy mb-2">
                {t("type")}
              </label>
              <select className="w-full px-4 py-3 bg-surface-white border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue outline-none text-body-md appearance-none cursor-pointer">
                <option>{t("forSale")}</option>
                <option>{t("forRent")}</option>
              </select>
            </div>

            <div className="w-full sm:w-40">
              <label className="block text-label-md text-london-navy mb-2">
                {t("property")}
              </label>
              <select className="w-full px-4 py-3 bg-surface-white border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue outline-none text-body-md appearance-none cursor-pointer">
                <option>{t("apartment")}</option>
                <option>{t("house")}</option>
                <option>{t("penthouse")}</option>
              </select>
            </div>

            <button
              type="button"
              className="bg-royal-blue text-surface-white px-8 py-3 rounded-lg text-headline-md hover:bg-primary transition-all active:scale-95 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Search className="w-5 h-5" />
              {t("search")}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
