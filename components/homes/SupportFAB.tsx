"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useDemo } from "@/components/demo/DemoProvider";

export function SupportFAB() {
  const t = useTranslations("homesPage");
  const { showToast } = useDemo();

  return (
    <div className="fixed bottom-8 start-8 z-50">
      <button
        type="button"
        onClick={() => showToast(t("supportToast"))}
        className="w-14 h-14 bg-royal-blue text-surface-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        aria-label={t("support")}
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
