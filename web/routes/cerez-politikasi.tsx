// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/site";
import { LegalPage } from "@/components/acy/LegalPage";

export const Route = createFileRoute("/cerez-politikasi")({
  head: seoHead("/cerez-politikasi"),
  component: () => <LegalPage titleKey="cookiePolicyTitle" bodyKey="cookiePolicy" label="Çerezler" />,
});
