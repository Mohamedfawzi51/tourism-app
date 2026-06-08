"use client";

import Image from "next/image";
import {
  BadgeCheck,
  Bath,
  Bed,
  Heart,
  Maximize2,
  Phone,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useDemo } from "@/components/demo/DemoProvider";

type PropertyCardProps = {
  listingKey: string;
  image: string;
  verified?: boolean;
  featured?: boolean;
  showArea?: boolean;
};

export function PropertyCard({
  listingKey,
  image,
  verified = false,
  featured = false,
  showArea = false,
}: PropertyCardProps) {
  const t = useTranslations("homesPage");
  const tListing = useTranslations(`homesPage.listings.${listingKey}`);
  const { showToast, toggleFavorite, isFavorite } = useDemo();
  const favId = `property-${listingKey}`;
  const favorited = isFavorite(favId);

  if (featured) {
    return (
      <div className="col-span-1 lg:col-span-2 group">
        <div className="bg-surface-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border-light flex flex-col md:flex-row h-full">
          <div className="md:w-3/5 relative h-64 md:h-auto md:min-h-[320px]">
            <Image
              src={image}
              alt={tListing("title")}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute top-4 end-4 bg-premium-gold text-tertiary px-3 py-1 rounded-full text-label-sm flex items-center gap-1 shadow-sm">
              <BadgeCheck className="w-3.5 h-3.5 fill-current" />
              {t("londonEyesVerified")}
            </div>
          </div>

          <div className="md:w-2/5 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-royal-blue text-headline-md">
                  {tListing("price")}
                </span>
                <button
                  type="button"
                  onClick={() => toggleFavorite(favId)}
                  aria-label="Favorite"
                >
                  <Heart
                    className={`w-5 h-5 cursor-pointer transition-colors ${
                      favorited ? "text-error fill-error" : "text-outline hover:text-error"
                    }`}
                  />
                </button>
              </div>
              <h3 className="text-headline-md text-london-navy mb-2">
                {tListing("title")}
              </h3>
              <p className="text-body-md text-on-surface-variant mb-4">
                {tListing("description")}
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <Bed className="w-4 h-4" />
                  <span className="text-label-md">
                    {t("bedrooms", { count: tListing("beds") })}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <Bath className="w-4 h-4" />
                  <span className="text-label-md">
                    {t("bathrooms", { count: tListing("baths") })}
                  </span>
                </div>
                {showArea && (
                  <div className="flex items-center gap-1 text-on-surface-variant">
                    <Maximize2 className="w-4 h-4" />
                    <span className="text-label-md">
                      {tListing("area")}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => showToast(t("callToast"))}
              className="w-full bg-london-navy text-surface-white py-3 rounded-lg text-label-md hover:bg-primary transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              {t("callAgent")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-surface-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-border-light flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={tListing("title")}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {verified && (
          <div className="absolute top-4 end-4 bg-premium-gold text-tertiary px-3 py-1 rounded-full text-label-sm flex items-center gap-1">
            <BadgeCheck className="w-3.5 h-3.5 fill-current" />
            {t("verified")}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <span className="text-royal-blue text-headline-md">
            {tListing("price")}
          </span>
          <button
            type="button"
            onClick={() => toggleFavorite(favId)}
            aria-label="Favorite"
          >
            <Heart
              className={`w-5 h-5 cursor-pointer transition-colors ${
                favorited ? "text-error fill-error" : "text-outline hover:text-error"
              }`}
            />
          </button>
        </div>
        <h3 className="text-headline-md text-london-navy mb-2">
          {tListing("title")}
        </h3>
        <p className="text-body-sm text-on-surface-variant mb-4">
          {tListing("description")}
        </p>
        <div className="flex gap-3 mb-6 mt-auto">
          <div className="flex items-center gap-1 text-on-surface-variant">
            <Bed className="w-4 h-4" />
            <span className="text-label-sm">
              {t("bedrooms", { count: tListing("beds") })}
            </span>
          </div>
          <div className="flex items-center gap-1 text-on-surface-variant">
            <Bath className="w-4 h-4" />
            <span className="text-label-sm">
              {t("bathrooms", { count: tListing("baths") })}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => showToast(t("callToast"))}
          className="w-full bg-london-navy text-surface-white py-3 rounded-lg text-label-md hover:bg-primary transition-all"
        >
          {t("callAgent")}
        </button>
      </div>
    </div>
  );
}
