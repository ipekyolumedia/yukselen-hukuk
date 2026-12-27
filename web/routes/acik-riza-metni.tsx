// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/site";
import { LegalPage } from "@/components/acy/LegalPage";

export const Route = createFileRoute("/acik-riza-metni")({
  head: seoHead("/acik-riza-metni"),
  component: () => <LegalPage titleKey="rizaTitle" bodyKey="rizaText" label="Kişisel veriler" />,
});
