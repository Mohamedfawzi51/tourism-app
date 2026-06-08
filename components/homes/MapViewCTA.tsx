"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useDemo } from "@/components/demo/DemoProvider";

const MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDNNFtWVQqWdNAQZrz1Rwbkhq9DlZDw_5F8I5Tr7yXSL0t_oudvWKyttZTfriQUrNDR2P4nc7CGxt2nxiIHwLgiWB3SKcq3UabQ8zJ_XRE_CuYHfwyOeolSGJkJmR-qbYiwV1W0MmnCA_XZma_l3hrbKvbZnD2lhFRa6e5WWm22ABLspJRpnsCTR1WVMC8u5s5ezdfWDT6w6MR-AEHqKRyg48ycX7zDXNQtmtw_c-OxT9WW6lakEq6EY9WL99pwAVDWgRHyIUb4kunX";

export function MapViewCTA() {
  const t = useTranslations("homesPage.map");
  const { showToast } = useDemo();

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-stack-lg">
      <div className="bg-london-navy rounded-2xl p-stack-lg flex flex-col md:flex-row items-center gap-gutter overflow-hidden relative">
        <div className="z-10 md:w-1/2">
          <h2 className="text-premium-gold text-display-lg mb-4">{t("title")}</h2>
          <p className="text-surface-white text-body-lg mb-8 opacity-80">
            {t("subtitle")}
          </p>
          <button
            type="button"
            onClick={() => showToast(t("openToast"))}
            className="bg-surface-white text-london-navy px-8 py-3 rounded-lg text-headline-md hover:bg-premium-gold transition-all"
          >
            {t("button")}
          </button>
        </div>

        <div className="md:w-1/2 w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-2xl rotate-2 relative">
          <Image
            src={MAP_IMAGE}
            alt="Interactive map of London properties"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="absolute -bottom-20 -start-20 w-64 h-64 bg-royal-blue rounded-full blur-3xl opacity-20" />
      </div>
    </section>
  );
}
