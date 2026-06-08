import Image from "next/image";
import { Bath, Bed, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useTranslations } from "next-intl";

const PROPERTIES = [
  {
    key: "royalCanal" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDTbjfu03ajqUeJ3kY04QpsOyoDY5dDV3iScJNr7z3u1hcV_0sJDgVXY-BYKsIb_meM3uTyL0xrlax93H_35_i4AjGNKFsaleRkLkczWUwDtMjOlw6onj8tszJNAuM1vNzcHLB1uYXoYIMOgnCD6AGn0BbNPRYmK0l3xA4sy0MvWrCqZI0ITvWfI3-dWth11DWc4sROUYLLJj-QF1ps_qQLm-oSsItwsp-EDdpRjqHCsbl6m8JxSTQ9sJxJ2cBTzC_CRNhPo00G9k5X",
    featured: true,
  },
  {
    key: "chelseaVilla" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPkR1M4zQ5Hbwpuo_DN2tzdhsiuzgWoz7VCWgQAljjC_Scs30da6EC9MlHoSfSIvTIETU0PpZs0GyUwSvsGZxtd6URtVf2r8WKAoGkbJ5EmLvjxOXyvUIoEgkOMBCRE2hOo4aYlC9bcPBsEhtt_4uxCBT2n4TBHlJxg3Cb--XuufgilgnwRCERAnMl5d1Eax9w4X6xRZpMEsvn2TrV91XkrrNn45JFbW7PfvDMyQ1HKqALMl_6bvSbv7wJ3ao_q3vmJPj6rwHtXwLL",
    featured: false,
  },
  {
    key: "towerBridge" as const,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBpBB8AGr4gsoujRE9oto9yazO-GBsCvsAZGQchyS-itTtm_m5Rx4HyKKCpk5U3I6g7cvJjSrPfkrHS_NeHQ-4n-5dPeH91BQ5suY_8pVZeaolgEwqBamwG7iauFMd_yB4qiwDrxmXI4s24AS7AuLyxcJQiDDIOcyVhq9vbNUowD92L5IA5X4NrSaFuzNuDqDUCk5DYG-75dcfDkXCcBdVxk9t92h1QGLuOdVslmjv1v7m4PzQqfv1B4I1bwrhUCZPmMMgKL_Jg9jgn",
    featured: false,
  },
];

export function FeaturedRealEstate() {
  const t = useTranslations("properties");

  return (
    <section className="bg-surface-container py-stack-lg px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="flex justify-between items-end mb-stack-md">
          <div>
            <h2 className="text-headline-lg text-london-navy">{t("title")}</h2>
            <p className="text-body-md text-on-surface-variant">
              {t("subtitle")}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="p-2 border border-outline rounded-full hover:bg-surface-white transition-colors"
              aria-label="Previous"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              className="p-2 border border-outline rounded-full hover:bg-surface-white transition-colors"
              aria-label="Next"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {PROPERTIES.map((property) => (
            <div
              key={property.key}
              className="bg-surface-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border-light group"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={property.image}
                  alt={t(`${property.key}.title`)}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {property.featured && (
                  <div className="absolute top-4 end-4 bg-premium-gold text-london-navy font-bold px-3 py-1 rounded text-label-sm flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {t("featured")}
                  </div>
                )}
              </div>
              <div className="p-6">
                <h4 className="text-headline-md text-london-navy mb-2">
                  {t(`${property.key}.title`)}
                </h4>
                <p className="text-body-sm text-on-surface-variant mb-4">
                  {t(`${property.key}.location`)}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-royal-blue font-bold text-headline-md">
                    {t(`${property.key}.price`)}
                  </span>
                  <div className="flex gap-4 text-on-surface-variant text-label-sm">
                    <span className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      {t(`${property.key}.beds`)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-4 h-4" />
                      {t(`${property.key}.baths`)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
