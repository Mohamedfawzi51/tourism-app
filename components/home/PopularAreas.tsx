import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const IMAGES = {
  westminster:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBPhoqB-Z_z6A9NfeLZ_9qVgUxqy0UU9frsB6TnycLCGdQSLUnAIJiKje-Li50NUyHX5i_LVwVYHCIny4QB3-mQoZM5FUffhPH1_enazpmi4U-_aEEmgmrH7JECMD4-HlKLfmqBSlrVFsWv_OzuxxaH5Pjm-1PrEuiV3PZohX6x-gWrYU9g7pW9O1mKFhZPhVZQczonD-7in7BUgIWAnRHvyAjcyeyyx6hfRTAZVVDbEBF4D-M3cosWImzRBnbG3a2whcMhkttjwiUP",
  camden:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCimmX-of134C6Qz18gAiSVWoL98iCf2khGYqE-u5iq6lEVmEUbaalRZkrtXqo6iZ0-ePzc3P2RcqjJiCl1trR2xn0twGPsnDPrcdvNysozwv0qgLyZDZUj6FZBavozJhz7IhsiIuQJPYYgnY5CQ1trmzevX206xooN9SV7ok_fB8tlKyCjCdnkRy-KeppmvSGYWcVETI6gIJQuDlBVepYziAir8rMAwSOTFi9hXX-PZAFuEAcHAxyvKEI0vCmDFCPffDmfPKFpXwUG",
  soho: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCYm_LbVp_9opBd-HS5oUaSEzgxJHSZ6A8MhRRJPiWm9KzkPzm48GqznOkXk0_OgV_vh0M91oaEHRPwYyjF0eOOhvzNpXqD8y1-n0D4dlisy9tzd-T1fNk4sPacWDFqfXPBPIuv7fklWntOslzHL5lzSw1tb1xV7Vm8j58ukVOK-gt8Y8m6mmzAUrB4MSXwr6HPpsnoosilb2W18xYp88Tto9qtnwyac1ZzVsVJXQZYo_7TLMMUuh-IeDnST1Evjz5Ny1hgKakrLab",
};

export function PopularAreas() {
  const t = useTranslations("areas");

  return (
    <section className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="flex justify-between items-end mb-stack-md">
        <div>
          <h2 className="text-headline-lg text-london-navy">{t("title")}</h2>
          <p className="text-body-md text-on-surface-variant">{t("subtitle")}</p>
        </div>
        <Link
          href="/homes"
          className="text-royal-blue text-label-md flex items-center gap-1 hover:underline"
        >
          {t("viewAll")}{" "}
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter h-auto md:h-[500px]">
        <div className="relative rounded-xl overflow-hidden group cursor-pointer md:col-span-2 min-h-[280px] md:min-h-0">
          <Image
            src={IMAGES.westminster}
            alt={t("westminster")}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-london-navy/80 to-transparent flex flex-col justify-end p-8">
            <h3 className="text-headline-md text-surface-white">
              {t("westminster")}
            </h3>
            <p className="text-surface-white/80 text-body-sm">
              {t("westminsterDesc")}
            </p>
          </div>
        </div>

        <div className="grid grid-rows-2 gap-gutter min-h-[400px] md:min-h-0">
          <div className="relative rounded-xl overflow-hidden group cursor-pointer min-h-[180px]">
            <Image
              src={IMAGES.camden}
              alt={t("camden")}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-london-navy/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-headline-md text-surface-white">
                {t("camden")}
              </h3>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden group cursor-pointer min-h-[180px]">
            <Image
              src={IMAGES.soho}
              alt={t("soho")}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-london-navy/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-headline-md text-surface-white">
                {t("soho")}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
