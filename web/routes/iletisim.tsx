// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/acy/Chrome";
import { ContactSection } from "@/components/acy/ContactSection";
import { Mono, rich, seoHead, useSite, useTexts } from "@/lib/site";

export const Route = createFileRoute("/iletisim")({
  head: seoHead("/iletisim"),
  component: Iletisim,
});

function Iletisim() {
  const tx = useTexts();
  const { menu } = useSite();
  return (
    <PageShell active="iletisim">
      <section className="phead">
        <div className="acy-wrap phead__grid">
          <div>
            <Mono t={menu.contact} />
            <h1>{rich(tx.contactPageTitle)}</h1>
          </div>
          <p>{tx.contactPageLede}</p>
        </div>
      </section>
      <ContactSection id="randevu" heading={false} />
    </PageShell>
  );
}
