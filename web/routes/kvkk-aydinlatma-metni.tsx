// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/site";
import { LegalPage } from "@/components/acy/LegalPage";

export const Route = createFileRoute("/kvkk-aydinlatma-metni")({
  head: seoHead("/kvkk-aydinlatma-metni"),
  component: () => <LegalPage titleKey="kvkkTitle" bodyKey="kvkkText" label="Kişisel veriler" />,
});
