// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/acy/Chrome";
import { Avatar } from "@/components/acy/TeamStrip";
import { RANDEVU_TEXT, wa } from "@/lib/acy-data";
import { paragraphs, rich, seoHead, useSite, useTexts, u, asset } from "@/lib/site";
import { IconArrowUR, IconWhatsApp } from "@/components/acy/icons";

export const Route = createFileRoute("/ekibimiz")({
  head: seoHead("/ekibimiz"),
  component: Ekibimiz,
});

function Ekibimiz() {
  const { team = [] } = useSite();
  const tx = useTexts();
  return (
    <PageShell active="ekibimiz">
      <section className="phead">
        <div className="acy-wrap phead__grid">
          <div>
            <span className="acy-mono">[ Ekibimiz ]</span>
            <h1>{rich(tx.teamPageTitle)}</h1>
          </div>
          <p>{tx.teamPageLede}</p>
        </div>
      </section>
      <section className="tm">
        <div className="acy-wrap tm__list">
          {team.map((m) => (
            <article key={m.id} id={m.id} className="tm__card">
              <div className="tm__side">
                <Avatar m={m} size={180} />
                <a className="cta-ask" href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={16} /> Randevu al</a>
              </div>
              <div className="tm__body">
                <span className="acy-mono">[ {m.title} ]</span>
                <h2>{m.name}</h2>
                {paragraphs(m.bio).map((p, i) => <p key={i}>{p}</p>)}
                {m.id === "metin-kazan" && (
                  <a className="tm__link" href={u("/projelerimiz")}>Kitapları ve yazıları <IconArrowUR size={15} /></a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
