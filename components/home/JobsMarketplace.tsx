import Image from "next/image";
import { Banknote, Building2, Code } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const JOBS_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD4JEOMGIk5nYfF0BgYkmNxuNVc8j869FrbtLN6ORHGMRVf05QwSxzXMxHfF8s-9EbZkiUZcikQvzZ7mdswtPhXuDj-Crgt33ulgieZ_4oz4-ooFq1vbpcHQqxSO-Npj5DpWl9oDw1e-1wcy39T7hnqlh6_BDcF25nMEved3vhkfyMvPwiJpmBpGQbTWMeyudq9VhdWDPPbnbFbLmdCUuioExxn40uxvZ4xuGTq8yyHNmH67k-EpfaMcLwdrwkdGNuFq4VaOF3I8CDo";

const JOBS = [
  { key: "financialAnalyst" as const, icon: Banknote },
  { key: "seniorEngineer" as const, icon: Code },
  { key: "architect" as const, icon: Building2 },
];

export function JobsMarketplace() {
  const t = useTranslations("jobs");

  return (
    <section className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-headline-lg text-london-navy mb-4">
            {t("title")}
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-stack-md">
            {t("subtitle")}
          </p>

          <div className="space-y-4">
            {JOBS.map((job) => {
              const Icon = job.icon;
              return (
                <div
                  key={job.key}
                  className="flex items-center gap-4 p-4 border border-border-light rounded-lg hover:border-royal-blue hover:shadow-sm transition-all cursor-pointer bg-surface-white"
                >
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-royal-blue shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-london-navy text-body-md">
                      {t(`${job.key}.title`)}
                    </h5>
                    <p className="text-on-surface-variant text-body-sm truncate">
                      {t(`${job.key}.company`)}
                    </p>
                  </div>
                  <span className="bg-surface-container text-royal-blue px-3 py-1 rounded text-label-sm shrink-0">
                    {t(`${job.key}.type`)}
                  </span>
                </div>
              );
            })}
          </div>

          <Link
            href="/jobs"
            className="inline-block mt-8 border-2 border-london-navy text-london-navy font-bold py-3 px-8 rounded-lg hover:bg-london-navy hover:text-surface-white transition-all"
          >
            {t("browseAll")}
          </Link>
        </div>

        <div className="relative rounded-2xl overflow-hidden aspect-square">
          <Image
            src={JOBS_IMAGE}
            alt="Professional office environment in London"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-royal-blue/10" />
        </div>
      </div>
    </section>
  );
}
