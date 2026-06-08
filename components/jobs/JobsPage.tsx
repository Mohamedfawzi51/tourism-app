"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  Banknote,
  ChevronDown,
  FileText,
  Lightbulb,
  MessageCircle,
  MoreHorizontal,
  Star,
  Stethoscope,
  Terminal,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppNav } from "@/components/layout/AppNav";
import { PageFooter } from "@/components/layout/PageFooter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useDemo } from "@/components/demo/DemoProvider";

const INDUSTRIES = [
  { id: "it", icon: Terminal },
  { id: "healthcare", icon: Stethoscope },
  { id: "finance", icon: Banknote },
  { id: "more", icon: MoreHorizontal },
] as const;

type IndustryId = (typeof INDUSTRIES)[number]["id"];

const JOBS = [
  {
    id: "softwareEngineer",
    industry: "it" as IndustryId,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeGTkYJKwy8e9MwLE3c0B_7BuTBEmAO_y3I9UwnebIjgsg9MiYtqMkFpmEySn3axZdUW2jgf-dFwh2qdDFuXM-ksY80FVTQzuzycI1BvAgnzQd--Bll0kbe18YqziO9wMMW_zLy3hlGTyBli1KPgSDYnibfKXAslPaYz2wb8iFWA9jkFC4AAmSDR9Kz4ny5oqE2GwKHbmb1VSydWtDlCTJvMfLw1HeNqWc2nV0LGmGvfRmRhhsdmS0tuGDK8cwIUF8iwzh-ZCviyH4",
    premium: false,
  },
  {
    id: "nurse",
    industry: "healthcare" as IndustryId,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM8OkQZ2wgIA8_T1j9gHxfi49121c0nZ1qU4x6GWefBcBxrXt3yHM0297fkTivTXl0XpSDCPYN1XkC3zKAcuQneyYYO8zljOZ4v5zwpweGXf2focY_Q7ZVFU7LaqQSS2fMyoiUFO9FEhsFwxSHwFslPYP3Y_cOUBhQRQbNvwCHjmFVRwALTNnCLKzf4clvO8uFzidfAEykQHida2VBZsjJitMdqChnQqUP5doFD68Y8oTeaCFcbiK33GdYoqrV2tjigT_FGJ6n2yTK",
    premium: false,
  },
  {
    id: "financialAnalyst",
    industry: "finance" as IndustryId,
    logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvaHHoaausxJ2CsDozjDjfE8uqkgZURZ_4dLSckFBgmvtfPRxO-6_0WznJiIjo7lYoOBp8UY9azg0UqwEUHjTIzwWCZMMaX7eafC83oddfuzz7RIiC7oBD4qcAZSkh8WIqXtPFan_35FwU1TrFIqf2380Qhf-om2X4eP1fi9oHolyicyFVCG-F3MLceecAEP32FwUAMbvU0zdJ_PHFp8cSl3oZ-pl0yXAp1TR5BTPqCu0qya1uTMKGyEBufoEI5XRS_Qg8dfrrPKuu",
    premium: true,
  },
];

const EMPLOYER_BANNER =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBD52A_RVTYoycabZkzGeJTgPVZZ2HBy96MuNGwAUgSvtlkdUFGyZb51CwiK9Pgnn1xHCoke1VR2ljghkGqNH2MwXoC9XalLDMbY-YD6TKwoL_fuLp5PR8kiKDXxfcoZs2fR6kIeTLbyfxKedKw23P8CbxJPHRo2GBEylHMvvTE0HPBaidKFBv-lbbua8qQm4w5WTFAtyT0U1oK-YC-56TCnDdANko-ZqgoIx-cicRZ8zkV-AMCP8jMAD6m6sR6MTW4mtn2ENR4QgqM";

const EMPLOYER_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCPWGI_xwcIIIABTpccocZKcH0ytHyxPari91V4zcCqvMtQy_hWYix8W8XqIXOT5XYND6Wtkf9w0lvVqAA-lyIGwbws6ebRpquhBCP8hqSik5N40bsnhUdPAhH9uPE0RrSZxduM-lbq8dt4dQw8IS0WIrtgbym9Px11drJlvwGhMQ5NiL8880bJwdlxSYgaGIJpvoxv2_er4E8yP6H5iYOt9XdQs2xThDIz8U_kqyfZn0HO1lKIg_-96lO9tKPhwRhBOcIE16noy7Fa";

export function JobsPage() {
  const t = useTranslations("jobsPage");
  const { showToast } = useDemo();
  const [industry, setIndustry] = useState<IndustryId>("it");
  const [email, setEmail] = useState("");

  const filteredJobs =
    industry === "more"
      ? JOBS
      : JOBS.filter((job) => job.industry === industry);

  const displayJobs = filteredJobs.length > 0 ? filteredJobs : JOBS;

  return (
    <>
      <AppNav showJobSearch />

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
        <section className="mb-stack-lg">
          <div className="bg-london-navy rounded-xl p-stack-lg text-surface-white flex flex-col items-center text-center relative overflow-hidden mb-8">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-royal-blue via-transparent to-transparent" />
            </div>
            <h1 className="text-headline-lg mb-4 z-10">{t("hero.title")}</h1>
            <p className="text-body-lg opacity-90 max-w-2xl z-10">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8 z-10">
              {INDUSTRIES.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setIndustry(id)}
                  className={
                    industry === id
                      ? "bg-surface-white text-london-navy px-6 py-3 rounded-full text-label-md flex items-center gap-2 hover:bg-premium-gold transition-all active:scale-95"
                      : "bg-surface-white/20 text-surface-white border border-surface-white/30 px-6 py-3 rounded-full text-label-md flex items-center gap-2 hover:bg-surface-white hover:text-london-navy transition-all active:scale-95"
                  }
                >
                  <Icon className="w-5 h-5" />
                  {t(`industries.${id}`)}
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="bento-grid">
          <div className="col-span-12 lg:col-span-8 space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-headline-md text-london-navy">
                {t("listings.title")}
              </h2>
              <button
                type="button"
                onClick={() => showToast(t("listings.sortToast"))}
                className="flex gap-2 items-center text-on-surface-variant hover:text-royal-blue transition-colors"
              >
                <span className="text-label-md">{t("listings.sortBy")}</span>
                <ChevronDown className="w-5 h-5 text-outline" />
              </button>
            </div>

            {displayJobs.map((job) => (
              <ScrollReveal key={job.id}>
                <div
                  className={`bg-surface-white border border-border-light rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start gap-6 group ${
                    job.premium ? "border-s-4 border-s-premium-gold" : ""
                  }`}
                >
                  <div className="w-16 h-16 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 border border-border-light overflow-hidden">
                    <Image
                      src={job.logo}
                      alt="Company logo"
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-headline-md group-hover:text-royal-blue transition-colors">
                          {t(`jobs.${job.id}.title`)}
                        </h3>
                        {job.premium && (
                          <Star className="w-5 h-5 text-premium-gold fill-premium-gold" />
                        )}
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-label-sm shrink-0 ${
                          job.id === "nurse"
                            ? "bg-surface-container-highest text-on-surface-variant"
                            : "bg-tertiary-fixed text-on-tertiary-fixed"
                        }`}
                      >
                        {t(`jobs.${job.id}.type`)}
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-body-md mb-4">
                      {t(`jobs.${job.id}.company`)}
                    </p>
                    <div className="flex flex-wrap items-center gap-6">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <Banknote className="w-5 h-5 text-royal-blue" />
                        <span className="text-label-md">
                          {t(`jobs.${job.id}.salary`)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <FileText className="w-5 h-5 text-royal-blue" />
                        <span className="text-label-md">
                          {t(`jobs.${job.id}.posted`)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 justify-center w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() =>
                        showToast(t("jobs.applyToast", { title: t(`jobs.${job.id}.title`) }))
                      }
                      className="bg-royal-blue text-surface-white px-6 py-2 rounded-lg text-label-md hover:bg-london-navy transition-all active:scale-95 whitespace-nowrap flex-1 sm:flex-none"
                    >
                      {t("jobs.quickApply")}
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast(t("jobs.detailsToast"))}
                      className="text-on-surface-variant hover:text-royal-blue text-label-md text-center flex-1 sm:flex-none"
                    >
                      {t("jobs.details")}
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            <div className="py-8 flex justify-center">
              <button
                type="button"
                onClick={() => showToast(t("listings.loadMoreToast"))}
                className="bg-surface-container-highest text-on-background px-8 py-3 rounded-full text-label-md hover:bg-outline-variant transition-colors flex items-center gap-2"
              >
                {t("listings.loadMore")}
                <ArrowDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
            <ScrollReveal>
              <div className="bg-surface-white border border-border-light rounded-xl overflow-hidden shadow-sm">
                <div className="h-32 w-full relative">
                  <Image
                    src={EMPLOYER_BANNER}
                    alt="Featured employer office"
                    fill
                    className="object-cover"
                    sizes="400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-london-navy/80 to-transparent" />
                  <div className="absolute bottom-4 end-4">
                    <span className="bg-premium-gold text-london-navy text-label-sm px-2 py-1 rounded">
                      {t("sidebar.featuredEmployer")}
                    </span>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full border-4 border-surface-white bg-surface-white mx-auto -mt-12 overflow-hidden shadow-lg mb-3 relative">
                    <Image
                      src={EMPLOYER_LOGO}
                      alt="Employer logo"
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <h4 className="text-headline-md mb-1">
                    {t("sidebar.employerName")}
                  </h4>
                  <p className="text-body-sm text-on-surface-variant mb-4">
                    {t("sidebar.employerDesc")}
                  </p>
                  <div className="flex justify-center gap-4 mb-6">
                    <div className="text-center">
                      <span className="block font-bold text-royal-blue">12</span>
                      <span className="text-label-sm">{t("sidebar.jobs")}</span>
                    </div>
                    <div className="w-px h-8 bg-border-light" />
                    <div className="text-center">
                      <span className="block font-bold text-royal-blue">4.8</span>
                      <span className="text-label-sm">{t("sidebar.rating")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast(t("sidebar.companyToast"))}
                    className="w-full border-2 border-london-navy text-london-navy py-2 rounded-lg text-label-md hover:bg-london-navy hover:text-surface-white transition-all"
                  >
                    {t("sidebar.viewCompany")}
                  </button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="bg-surface-container-low rounded-xl p-6">
                <h4 className="text-headline-md mb-6 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-premium-gold" />
                  {t("sidebar.adviceTitle")}
                </h4>
                <div className="space-y-6">
                  {(["cv", "interview", "salary"] as const).map((article) => (
                    <button
                      key={article}
                      type="button"
                      onClick={() => showToast(t(`sidebar.${article}Toast`))}
                      className="flex gap-4 w-full text-start hover:opacity-80 transition-opacity"
                    >
                      <div className="w-12 h-12 rounded bg-royal-blue/10 flex items-center justify-center shrink-0">
                        {article === "cv" && (
                          <FileText className="w-5 h-5 text-royal-blue" />
                        )}
                        {article === "interview" && (
                          <MessageCircle className="w-5 h-5 text-royal-blue" />
                        )}
                        {article === "salary" && (
                          <Banknote className="w-5 h-5 text-royal-blue" />
                        )}
                      </div>
                      <div>
                        <h5 className="text-label-md font-bold mb-1">
                          {t(`sidebar.${article}Title`)}
                        </h5>
                        <p className="text-body-sm text-on-surface-variant line-clamp-2">
                          {t(`sidebar.${article}Desc`)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => showToast(t("sidebar.articlesToast"))}
                  className="w-full mt-6 text-royal-blue text-label-md hover:underline text-end"
                >
                  {t("sidebar.allArticles")}
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="bg-london-navy rounded-xl p-6 text-surface-white">
                <h4 className="text-label-md font-bold mb-2">
                  {t("sidebar.newsletterTitle")}
                </h4>
                <p className="text-body-sm opacity-80 mb-4">
                  {t("sidebar.newsletterDesc")}
                </p>
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email) {
                      showToast(t("sidebar.subscribeToast"));
                      setEmail("");
                    }
                  }}
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-surface-white/10 border border-surface-white/20 text-surface-white placeholder-surface-white/50 focus:ring-premium-gold focus:border-premium-gold outline-none"
                    placeholder={t("sidebar.emailPlaceholder")}
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-premium-gold text-london-navy py-2 rounded-lg text-label-md font-bold hover:bg-yellow-400 transition-colors"
                  >
                    {t("sidebar.subscribe")}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>

      <PageFooter namespace="jobsPage.footer" highlight="careers" />
    </>
  );
}
