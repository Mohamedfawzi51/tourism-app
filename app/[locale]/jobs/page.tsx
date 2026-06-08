import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JobsPage } from "@/components/jobs/JobsPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "jobsPage.metadata",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function JobsRoute() {
  return <JobsPage />;
}
