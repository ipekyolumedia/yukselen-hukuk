// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/acy/Chrome";
import { ContactSection } from "@/components/acy/ContactSection";
import { rich, seoHead, useTexts } from "@/lib/site";

export const Route = createFileRoute("/iletisim")({
  head: seoHead("/iletisim"),
  component: Iletisim,
});

function Iletisim() {
  const tx = useTexts();
  return (
    <PageShell active="iletisim">
      <section className="phead">
        <div className="acy-wrap phead__grid">
          <div>
            <span className="acy-mono">[ İletişim ]</span>
            <h1>{rich(tx.contactPageTitle)}</h1>
          </div>
          <p>{tx.contactPageLede}</p>
        </div>
      </section>
      <ContactSection id="randevu" heading={false} />
    </PageShell>
  );
}
