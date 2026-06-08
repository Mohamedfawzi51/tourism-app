"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Castle,
  Compass,
  Heart,
  Landmark,
  Map,
  MapPin,
  Search,
  Star,
  Trees,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppNav } from "@/components/layout/AppNav";
import { PageFooter } from "@/components/layout/PageFooter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useDemo } from "@/components/demo/DemoProvider";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAXxiE_sg5mMFzJ8UkqoYc1TElmFdhKMn_VY_lOWYPae0DYTEysRquTMiSFcnqwk4s6QtzpDVovlBr-mMlr-XjhsfVUJeytykY5ATJc3SLG6euYrTYapm1WVlj2L3p8mJHzQrrjzZIujEez43NNiLAaGszSQe3jcxT4hLqLo2J9Xp-YBlVLx_pxRef-j8yP0BYckqppVFQ47pEIPQplDXkGA8XPonmj_-gi2eEiaUd88DXKthV-Kwi0gTlU2n_dlcRWj3QSn3xNcsrt";

const MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCKjFLQI6zAXLB9Li-SoF83NrM-XXKeXo4KynQ_32316RPyyNT77YdRCK-9QlBBsBbKbF2uV8ng4bqeFeMp0hJrVWs9vCIlBmjOGsM0KWWNUChsuK2C9KDJUf_QyYKa_fhMEmOUvhy4pCtNZp5EyLXbM40G8YMwqxQ4hg9hs2-ZEQf4BaByWzjaub_23xmKufOrC7h9DbKHqRUBAz_2MpdtUk7lHGbqa9jRWO-29_N9HAbhFRe587BA4d_aMlIIN2MFHHo453cXAa0E";

const CTA_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBkM-3IJOP8nTJThTtpLIF6zBEHPSMe-AKNP4MaF5kC3gUCHggonydbKFzE02hkrjXjtCm_6l9GGmDzlGRQ2z14aVzObSk7UeeOo_cwgHQ9JhjR8-JeP6htyrdZwrtDsc8OVFsTpL8KMNXW84BjFYyRRTQF979V_PqHRbaC0GJ_5LcG46BPG_dUZqzK5bbEO83ZF0izsdEgjbv8uqqAusXg-SAYrsu70_xPRU1ZsFnTkwuchJMUjR9yBofvMqCioViG5Gpc1SWquIDy";

const CATEGORIES = [
  { id: "all", icon: Compass },
  { id: "museums", icon: Landmark },
  { id: "historic", icon: Castle },
  { id: "parks", icon: Trees },
  { id: "entertainment", icon: Star },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

const EXPERIENCES = [
  {
    id: "towerBridge",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8L_e2ZUrg2PWm5-X9K6J6SmGkyLuvLTcgx6wxI_7wxig30dv7p-pt45B6-VHFUO73mBzxMzcShOn3FqxZrtlQF6RoXYhtEsL0bzi4Z3NoTIYLptOfD_ZK6rRVcc6VkxSaz96kgCVGh-xMxKYK_wUWxbOY8_aXgJ3nLrTjs_aWNURjpqEKDYFZAhdczAGbrmtStKpGIGB2c3-MEq2JO87jXya-za1cYZ7MLBjJDYYw-EFbTd-TA65sK4bQ05bicAMCx-24xPN-fWcm",
    featured: true,
    category: "historic" as CategoryId,
  },
  {
    id: "classicRoute",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDis6DBevzu7f2zhxcZFi62X2Dcq-LKj3tvJ4HZMU_6zgO0EjMKwlAhqsFz6i3i4IDRwtk0ts8DIhuoVY1BjndmjoCQWKYy-pflC2M7uFJ3NJR_qHQQaoIw6veJJEdoK_nokejB6w2ELo3m4HVzntYIVvnPlGGgHIXHCnBuHe76ItxCgoCBK3NzogEjoiU_Wfk51r7clz4sldtuuQELwl6MZfqXl3kurU6XTRGwWZ9DuFuvUEAfE1Wxns9rQSvDSlBCS6WJNdFxE-5e",
    category: "historic" as CategoryId,
  },
  {
    id: "britishMuseum",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAMVgXPk2b9YxhL8tYcqE2Pi1AJXClN8ERu9XZPVb3BxzxPmFtczUnfexMhiFPdGM76cy4s86B3OQVKv1We0Dhpb9DJyAK1b-QgTIF2zIvXTHaH_A5DuXfkrL_Q6x2SD_vhQCexcejIaro3B883dHyraX6-E4gl9DyBITDgDCl8X-yH48sJI2frqHMllfUGcUnR3RHcaI7RjkaHYGbtpRm_He82hqGkCrnV3UKi6HGPeuj0uDJ3G8JonKc6ygvnjQlV1iqd7YgjLN73",
    category: "museums" as CategoryId,
  },
  {
    id: "shardView",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBOvpQb5tMyltYPauhT0rnSeU2a-c0Bu1We6VChAmmBIyw_lSbsMi2l53DvHoH9SqatlkNRO8mz0DUPLm-AMpdGsLMZQhaAABbTCQSpYQvbynpCyPKu_3B3GoEp8bvBwFLtbKLiTKSn0TH2zHAtkkD5COkToyRrj9U1Roc8eYotHZvj6ZU1Ripw5Kp8Ag_--njWxIiZjT6jY6BsHR35VlfP8gVYj1KjKYEVlPwIP_Xe157nrpQToxfpU6K0eQoB0gnUTfwGB-QMTSdy",
    category: "entertainment" as CategoryId,
  },
];

const DESTINATIONS = [
  {
    id: "coventGarden",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDH7R4ve8TbyqLgqLRKeO_ZFgEbpYrlWHlSdXhUJG6fIx78RXeUcgkpsuRAxe3lsujg-isSDyJsBrZpYpkZggZ39_BSNOvdyP1R8jW0fPfyZl38vu100LrixxnAIpGFj9xE5veYQ6d7_nzxw_dcCp1D8bH0z_kwETR94AcrVhW0RiYhgsDUL9k5X1PDaFX7_mMKrIAzcjRxni7lFquSzh1Yv6lEdzCU0LvUsRv6IUAklC6GrlqCuJ61Rvcha6PmL12V4SruMrA-j0n0",
    category: "historic" as CategoryId,
    ctaKey: "viewDetails" as const,
  },
  {
    id: "londonEye",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7f2bkz6pWV3gZ03Y5pXfFrPepdNKYPSWKtTaBK0CO5yRYr95KFTqRPxkvCpO4FT0yVypHvlWY6fdZ4w_okroE3kX7DQvTFeApqIcdN5lVNRNMfAeX4QMrORIdTzCMm3RXm9o29twU13EY54Vsn3YfqPJdKsFJEM3SWXnJkUIvmmJCHEknFZWFrAqYUPldMF-E8a9XHIpkOBELzjFSxjz8nrmiCljNg-uFpVfJdThesbPzbmem1sb9yoYoTZOW77X--_MRDshfcNLo",
    category: "entertainment" as CategoryId,
    ctaKey: "bookNow" as const,
  },
  {
    id: "hydePark",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBttEt323jTTH2XjyMwGX7d9zswa4sk9Wsb8NEtgQsHtyHCcu_3jUsmEIsviVdGB6YhQ0-Jyoi_PN5r5RRPNSTiZxNOcVZ5Nwx3fO7QEgVR31KuE5criMtk1LlaVOc0SEVhzDiIHgt-VHv0l8Hln5L5UhbYbPSo3GjNyH0ZQhSLCQ0GkU4VVxoshY4ZHurMTzhs-cA5NOIFeh4DOb8v344B8QCg62p5zB8iwAbByrS-RyTY3w-Z3qPayZDg08Plkip0jOZfknZCfBc0",
    category: "parks" as CategoryId,
    ctaKey: "viewDetails" as const,
  },
];

export function ActivitiesPage() {
  const t = useTranslations("activitiesPage");
  const { showToast, toggleFavorite, isFavorite } = useDemo();
  const [category, setCategory] = useState<CategoryId>("all");
  const [mapOpen, setMapOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const closeMap = useCallback(() => {
    setMapOpen(false);
    document.body.style.overflow = "";
  }, []);

  const openMap = () => {
    setMapOpen(true);
    document.body.style.overflow = "hidden";
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mapOpen) closeMap();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mapOpen, closeMap]);

  const filteredDestinations = DESTINATIONS.filter((d) => {
    const matchesCategory = category === "all" || d.category === category;
    const title = t(`destinations.${d.id}.title`).toLowerCase();
    const matchesSearch =
      !searchQuery || title.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <AppNav variant="grouped" />

      <main className="min-h-screen">
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt="London skyline"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-london-navy/80 to-transparent" />
          <div className="relative z-10 w-full max-w-container-max px-margin-mobile md:px-margin-desktop text-center text-surface-white">
            <h2 className="text-display-lg mb-4">{t("hero.title")}</h2>
            <p className="text-body-lg opacity-90 max-w-2xl mx-auto mb-stack-lg">
              {t("hero.subtitle")}
            </p>
            <div className="bg-surface-white rounded-full shadow-xl p-2 max-w-3xl mx-auto flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 px-6 border-s border-outline-variant">
                <Search className="w-5 h-5 text-royal-blue shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("hero.searchPlaceholder")}
                  className="w-full border-none focus:ring-0 text-on-surface text-body-md bg-transparent outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => showToast(t("hero.searching"))}
                className="bg-royal-blue text-surface-white px-8 py-3 rounded-full text-label-md hover:bg-primary-container transition-all active:scale-95 shrink-0"
              >
                {t("hero.search")}
              </button>
            </div>
          </div>
        </section>

        <div className="bg-surface-white sticky top-[72px] z-40 border-b border-border-light shadow-sm">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4 flex items-center justify-between gap-4">
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
              {CATEGORIES.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  className={
                    category === id
                      ? "flex items-center gap-2 px-6 py-2 bg-royal-blue text-surface-white rounded-full whitespace-nowrap transition-all"
                      : "flex items-center gap-2 px-6 py-2 border border-outline-variant text-on-surface-variant rounded-full whitespace-nowrap hover:bg-surface-container-low transition-colors"
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-label-md">{t(`categories.${id}`)}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={openMap}
              className="flex items-center gap-2 px-4 py-2 bg-london-navy text-surface-white rounded-lg text-label-md hover:bg-primary-container transition-all shrink-0"
            >
              <Map className="w-5 h-5" />
              <span className="hidden sm:inline">{t("mapToggle")}</span>
            </button>
          </div>
        </div>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
          <div className="mb-stack-lg">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-headline-lg text-london-navy">
                  {t("experiences.title")}
                </h3>
                <p className="text-on-surface-variant text-body-md">
                  {t("experiences.subtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast(t("experiences.viewAll"))}
                className="text-royal-blue text-label-md hover:underline"
              >
                {t("experiences.viewAll")}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-auto md:h-[500px]">
              {EXPERIENCES.map((exp, i) => {
                if (exp.featured) {
                  return (
                    <ScrollReveal
                      key={exp.id}
                      className="md:col-span-2 relative rounded-xl overflow-hidden shadow-sm group min-h-[280px] md:min-h-0"
                    >
                      <Image
                        src={exp.image}
                        alt={t(`experiences.${exp.id}.title`)}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-6 end-6 text-surface-white">
                        <span className="bg-premium-gold text-on-tertiary-fixed px-3 py-1 rounded-full text-label-sm mb-2 inline-block">
                          {t("experiences.bestSeller")}
                        </span>
                        <h4 className="text-headline-md">
                          {t(`experiences.${exp.id}.title`)}
                        </h4>
                        <div className="flex items-center gap-2 mt-2">
                          <Star className="w-4 h-4 text-premium-gold fill-premium-gold" />
                          <span className="text-label-md">
                            {t(`experiences.${exp.id}.rating`)}
                          </span>
                        </div>
                      </div>
                      <FavoriteButton
                        id={exp.id}
                        isFavorite={isFavorite(exp.id)}
                        onToggle={() => toggleFavorite(exp.id)}
                        className="absolute top-4 start-4"
                      />
                    </ScrollReveal>
                  );
                }

                if (i === 2) {
                  return (
                    <div
                      key="bento-stack"
                      className="md:col-span-1 grid grid-rows-2 gap-gutter min-h-[400px] md:min-h-0"
                    >
                      {EXPERIENCES.slice(2).map((inner) => (
                        <ScrollReveal
                          key={inner.id}
                          className="relative rounded-xl overflow-hidden shadow-sm group min-h-[180px]"
                        >
                          <Image
                            src={inner.image}
                            alt={t(`experiences.${inner.id}.title`)}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <div className="absolute bottom-4 end-4 text-surface-white">
                            <h4 className="text-body-md font-semibold">
                              {t(`experiences.${inner.id}.title`)}
                            </h4>
                          </div>
                          <FavoriteButton
                            id={inner.id}
                            isFavorite={isFavorite(inner.id)}
                            onToggle={() => toggleFavorite(inner.id)}
                            className="absolute top-3 start-3"
                            small
                          />
                        </ScrollReveal>
                      ))}
                    </div>
                  );
                }

                if (i === 1) {
                  return (
                    <ScrollReveal
                      key={exp.id}
                      className="md:col-span-1 relative rounded-xl overflow-hidden shadow-sm group min-h-[240px] md:min-h-0"
                    >
                      <Image
                        src={exp.image}
                        alt={t(`experiences.${exp.id}.title`)}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 end-4 text-surface-white">
                        <h4 className="text-body-lg font-semibold">
                          {t(`experiences.${exp.id}.title`)}
                        </h4>
                      </div>
                      <FavoriteButton
                        id={exp.id}
                        isFavorite={isFavorite(exp.id)}
                        onToggle={() => toggleFavorite(exp.id)}
                        className="absolute top-3 start-3"
                        small
                      />
                    </ScrollReveal>
                  );
                }

                return null;
              })}
            </div>
          </div>

          <div>
            <h3 className="text-headline-lg text-london-navy mb-6">
              {t("destinations.title")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {filteredDestinations.length === 0 ? (
                <p className="col-span-full text-center text-on-surface-variant py-12">
                  {t("destinations.noResults")}
                </p>
              ) : (
                filteredDestinations.map((dest) => (
                  <ScrollReveal
                    key={dest.id}
                    className="bg-surface-white rounded-xl overflow-hidden border border-border-light hover:shadow-lg transition-all group"
                  >
                    <div className="relative h-56">
                      <Image
                        src={dest.image}
                        alt={t(`destinations.${dest.id}.title`)}
                        fill
                        className="object-cover"
                        sizes="33vw"
                      />
                      <FavoriteButton
                        id={dest.id}
                        isFavorite={isFavorite(dest.id)}
                        onToggle={() => toggleFavorite(dest.id)}
                        className="absolute top-3 start-3"
                        small
                        light={false}
                      />
                      <div className="absolute bottom-3 end-3 bg-london-navy text-surface-white px-3 py-1 rounded text-label-sm">
                        {t(`categories.${dest.category}`)}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-headline-md text-london-navy">
                          {t(`destinations.${dest.id}.title`)}
                        </h4>
                        <div className="flex items-center gap-1 text-premium-gold">
                          <Star className="w-4 h-4 fill-premium-gold" />
                          <span className="text-on-surface text-label-md">
                            {t(`destinations.${dest.id}.rating`)}
                          </span>
                        </div>
                      </div>
                      <p className="text-on-surface-variant text-body-sm line-clamp-2 mb-4">
                        {t(`destinations.${dest.id}.description`)}
                      </p>
                      <div className="flex justify-between items-center pt-4 border-t border-outline-variant">
                        <div className="flex flex-col">
                          <span className="text-label-sm text-on-surface-variant">
                            {t("destinations.priceFrom")}
                          </span>
                          <span className="text-royal-blue font-bold">
                            {t(`destinations.${dest.id}.price`)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            showToast(t(`destinations.${dest.ctaKey}Toast`))
                          }
                          className="bg-secondary text-surface-white px-4 py-2 rounded-lg text-label-md hover:bg-royal-blue transition-colors"
                        >
                          {t(`destinations.${dest.ctaKey}`)}
                        </button>
                      </div>
                    </div>
                  </ScrollReveal>
                ))
              )}
            </div>
          </div>
        </div>

        <section className="premium-gradient py-stack-lg my-stack-lg">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 items-center gap-gutter">
            <div>
              <h3 className="text-headline-lg text-london-navy mb-4">
                {t("cta.title")}
              </h3>
              <p className="text-on-surface-variant text-body-lg mb-6">
                {t("cta.subtitle")}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => showToast(t("cta.planToast"))}
                  className="bg-royal-blue text-surface-white px-8 py-3 rounded-lg text-label-md shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  {t("cta.plan")}
                </button>
                <button
                  type="button"
                  onClick={() => showToast(t("cta.appToast"))}
                  className="border-2 border-london-navy text-london-navy px-8 py-3 rounded-lg text-label-md hover:bg-london-navy hover:text-surface-white transition-all"
                >
                  {t("cta.app")}
                </button>
              </div>
            </div>
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={CTA_IMAGE}
                alt="Planning a London trip"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </div>
        </section>
      </main>

      <PageFooter namespace="activitiesPage.footer" highlight="attractions" />

      {mapOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-margin-mobile md:p-margin-desktop bg-london-navy/40 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t("mapModal.title")}
        >
          <div className="bg-surface-white w-full h-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-border-light flex justify-between items-center">
              <h3 className="text-headline-md text-london-navy">
                {t("mapModal.title")}
              </h3>
              <button
                type="button"
                onClick={closeMap}
                className="p-2 hover:bg-surface-container-low rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 bg-surface-container relative min-h-[300px]">
              <Image
                src={MAP_IMAGE}
                alt="London map"
                fill
                className="object-cover opacity-50 grayscale"
                sizes="100vw"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-card p-6 rounded-xl border border-white/40 shadow-lg text-center max-w-sm mx-4">
                  <MapPin className="w-12 h-12 text-royal-blue mx-auto mb-2" />
                  <p className="text-headline-md text-london-navy mb-2">
                    {t("mapModal.comingTitle")}
                  </p>
                  <p className="text-body-sm text-on-surface-variant">
                    {t("mapModal.comingDesc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function FavoriteButton({
  id,
  isFavorite,
  onToggle,
  className,
  small,
  light = true,
}: {
  id: string;
  isFavorite: boolean;
  onToggle: () => void;
  className?: string;
  small?: boolean;
  light?: boolean;
}) {
  const size = small ? "w-9 h-9" : "w-10 h-10";
  const iconSize = small ? "w-4 h-4" : "w-5 h-5";

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`${size} rounded-full flex items-center justify-center transition-all shadow-sm ${className} ${
        light
          ? "bg-surface-white/20 backdrop-blur-md text-surface-white hover:bg-surface-white hover:text-royal-blue"
          : "bg-surface-white text-on-surface-variant hover:text-error"
      } ${isFavorite ? "!text-error !bg-surface-white" : ""}`}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorite}
    >
      <Heart
        className={`${iconSize} ${isFavorite ? "fill-current" : ""}`}
      />
    </button>
  );
}
