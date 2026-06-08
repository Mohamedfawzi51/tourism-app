"use client";

import { ArrowDownUp, ChevronLeft, ChevronRight, ListFilter } from "lucide-react";
import { useTranslations } from "next-intl";
import { useDemo } from "@/components/demo/DemoProvider";
import { PropertyCard } from "./PropertyCard";

const LISTINGS = [
  {
    key: "mayfair",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA-IYVgVMsdTnoy-gomSZ7g599GnNUKVrNuV4mrydj7Wt5FLB7Bs26cfuJ8Rmy_IAfMQ6rwom9TkfDeCqGMoVEepYomIb0700Pt3mQCe2qPm9DTWZvhliW4d6VB-lXyr7Cg_KQXbde-JyVsF3aHwaPAUNyvBRCT1fHHBKIuvX3A0HE__73Tdsf72Jz08b1cLkRJB3aZdSBmKPCfU8Kdg9e0oLK4K6HX8zCgY7Jq8b8Tf1B_l1tVR3nLnTcJDRCOHPl7DQcE6IZCthpY",
    featured: true,
    verified: true,
    showArea: true,
  },
  {
    key: "kensington",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCaPG3jrABOUNBqekFgilPv9xuknhlHzjXLUJFo26kuWGqejvmwlfexMm8-7N_PhWsHiGon89nN_ml7BdDrTNJlU36amGOqPOxKLQFchL9zewdhHP7y5RhfA3wJQn05kJU6kO0cKtQ48HcgmUVjFknNnG7Fonx6lCa0A4RZMzOLlU4RJZVYuRs8nNOO6t0U-S_CE2j72cEA603rgWEJscp2Y4uMQgwFjfrPyIuuFdOIMaa3M8Kn4ESYIpSucTzowclfvC3bpGk-5tMZ",
    verified: true,
  },
  {
    key: "canaryWharf",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB8X0witl2tqJ7ni0a_bbsXYv0csL-OurQb9BzU7M-LQx9DUo21oaxhYXPeeo1BqdT_UYjehPLH3oDDU5V134Ma0rLfTbVwRvJwPw9epHhtsx4MJkLU345B2x-SQ38I3NqQWN5SRre7FMdwJCEB5yAUBepmjT2MfNhFTGLeVxbJ4Fih56Lf70Ew3JhladLXTqvRV6FfgSM1yyJBMO1p_p4JlQt1e2Fpz1Cg5rB5cKryKAgWF4NQBffZXOZYVpTfAcdAJfVg9jhwzqq3",
  },
  {
    key: "hampstead",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAp--T7y5Z9tFNalaT8-yh-2L300cV6vLKMCzFMb4xO1CNzv3EVJI7On5gpF__sm373aCLhqgL0ji87NrPzrf4NUHKP4OaICsL-_h7XD-Lg_tFdGunEKhqfF1FiV_-ovrYiUqoN4jQa3ody7FCRnLOxnq2u57eQANOBW8QXCohLPmYugrsRZIK3dmBjPFfk2HR4JnLwKvTasAhWVXV2I8aFLIoh0BP3caFVdJP89HmZ1DbNzq9AvgUhC_TUrCjlzmM4ekgaWHpdhLpX",
    verified: true,
  },
  {
    key: "marylebone",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ0-ZikPFDmvdKE4L-l-b82kqW1PYQfu1DQLNx4BohOh1T1dSGeJUlBH5i7LtloWi7wRGCjaH3w1v6XGJiG9sFdevk14eRsVbBGWSPWoOa5igODgJv1Hxvf0o1K1x0fxXIhCAB9gco2mYw-SfyHhW4v-TiELEN_dbyKufMKY3vo81sKZf-ZixUrNHuZj1J3V7nSui2iUL-9jqb34Vl8r48hD6BDVLLC9ZwgC1ggYtFZo9AL1AAAB00SrN3JAqXrEWVQe3KbVICo3PA",
  },
];

export function ListingsSection() {
  const t = useTranslations("homesPage.listings");
  const { showToast } = useDemo();

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-stack-md">
        <div>
          <h2 className="text-headline-lg text-london-navy">{t("title")}</h2>
          <p className="text-body-md text-on-surface-variant">{t("resultsCount")}</p>
        </div>
        <div className="flex flex-wrap gap-stack-sm">
          <button
            type="button"
            onClick={() => showToast(t("filterToast"))}
            className="flex items-center gap-2 px-4 py-2 border border-border-light rounded-full text-label-md bg-surface-white hover:bg-surface-container transition-colors"
          >
            <ListFilter className="w-4 h-4" />
            {t("advancedFilter")}
          </button>
          <button
            type="button"
            onClick={() => showToast(t("sortToast"))}
            className="flex items-center gap-2 px-4 py-2 border border-border-light rounded-full text-label-md bg-surface-white hover:bg-surface-container transition-colors"
          >
            <ArrowDownUp className="w-4 h-4" />
            {t("sortBy")}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {LISTINGS.map((listing) => (
          <PropertyCard
            key={listing.key}
            listingKey={listing.key}
            image={listing.image}
            featured={listing.featured}
            verified={listing.verified}
            showArea={listing.showArea}
          />
        ))}
      </div>

      <div className="mt-stack-lg flex justify-center gap-2">
        <button
          type="button"
          className="w-10 h-10 rounded-lg bg-surface-white border border-border-light flex items-center justify-center text-on-surface-variant hover:border-royal-blue transition-all"
          aria-label="Previous page"
        >
          <ChevronRight className="w-5 h-5 rtl:rotate-180" />
        </button>
        <button
          type="button"
          className="w-10 h-10 rounded-lg bg-royal-blue text-surface-white flex items-center justify-center text-label-md"
        >
          1
        </button>
        <button
          type="button"
          className="w-10 h-10 rounded-lg bg-surface-white border border-border-light flex items-center justify-center text-label-md text-on-surface-variant hover:bg-surface-container-low"
        >
          2
        </button>
        <button
          type="button"
          className="w-10 h-10 rounded-lg bg-surface-white border border-border-light flex items-center justify-center text-label-md text-on-surface-variant hover:bg-surface-container-low"
        >
          3
        </button>
        <button
          type="button"
          className="w-10 h-10 rounded-lg bg-surface-white border border-border-light flex items-center justify-center text-on-surface-variant hover:border-royal-blue transition-all"
          aria-label="Next page"
        >
          <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
        </button>
      </div>
    </main>
  );
}
