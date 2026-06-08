import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ActivitiesPage } from "@/components/activities/ActivitiesPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "activitiesPage.metadata",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function ActivitiesRoute() {
  return <ActivitiesPage />;
}
