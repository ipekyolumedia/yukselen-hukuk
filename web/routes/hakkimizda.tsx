// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { asset, rich, seoHead, u, useSite, useTexts } from "@/lib/site";
import { enabledCalcs } from "@/site/calcs";
import { PageShell } from "@/components/acy/Chrome";
import { CONTACT, RANDEVU_TEXT, wa } from "@/lib/acy-data";
import { IconArrowUR, IconClose, IconPlus, IconWhatsApp } from "@/components/acy/icons";

export const Route = createFileRoute("/hakkimizda")({
  head: seoHead("/hakkimizda"),
  component: Hakkimizda,
});


const QUICK = [{ t: "Hizmetlerimiz", h: "/#hizmetler" }, { t: "İnfaz hesaplama", h: "/#infaz", calc: "infaz" }, { t: "Kıdem ve ihbar tazminatı", h: "/#kidem", calc: "kidem" }, { t: "Arabuluculuk ücreti", h: "/#arabuluculuk", calc: "arabuluculuk" }];

function Gallery() {
  const { gallery = [] } = useSite();
  const tx = useTexts();
  const [open, setOpen] = useState(null);
  return (
    <section id="ofisimizden-kareler" className="gal">
      <div className="acy-wrap">
        <span className="acy-mono">[ Ofisimizden kareler ]</span>
        <h2>{rich(tx.galleryTitle)}</h2>
        {gallery.length === 0 ? (
          <p className="empty">Ofisimizden fotoğraflar çok yakında burada olacak.</p>
        ) : (
          <div className="gal__grid">
            {gallery.map((g, i) => (
              <button key={g.id} className="gal__item" onClick={() => setOpen(i)} aria-label={g.caption || "Fotoğrafı büyüt"}>
                <img src={asset(g.image)} alt={g.caption || "Ofisimizden bir kare"} loading="lazy" />
                {g.caption && <span>{g.caption}</span>}
              </button>
            ))}
          </div>
        )}
      </div>
      {open !== null && gallery[open] && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <button className="lb__x" aria-label="Kapat"><IconClose size={22} /></button>
          <img src={asset(gallery[open].image)} alt={gallery[open].caption || ""} />
          {gallery[open].caption && <p>{gallery[open].caption}</p>}
        </div>
      )}
    </section>
  );
}

function Hakkimizda() {
  const tx = useTexts();
  const site = useSite();
  const calcs = enabledCalcs(site.calcs);
  const PRINCIPLES = site.principles || [];
  const FAQ = site.faq || [];
  const [q, setQ] = useState<number | null>(0);
  return (
    <PageShell active="hakkimizda">
      <section className="phead">
        <div className="acy-wrap phead__grid">
          <div>
            <span className="acy-mono">[ Hakkımızda ]</span>
            <h1>{rich(tx.aboutTitle)}</h1>
          </div>
<p>{tx.aboutLede}</p>
        </div>
      </section>

      <section className="vm">
        <div className="acy-wrap vm__grid">
          <article className="vm__card vm__card--dark">
            <span className="acy-mono acy-mono--light">[ Vizyon ]</span>
            <p>{tx.aboutVision}</p>
          </article>
          <article className="vm__card">
            <span className="acy-mono">[ Misyon ]</span>
            <p>{tx.aboutMission}</p>
          </article>
          <article className="vm__card vm__card--brass">
            <span className="acy-mono">[ Kurucu avukat ]</span>
            <p>{tx.aboutFounder}</p>
            <small>{tx.aboutFounderSub}</small>
            <a className="cta-band" href={CONTACT.tel}>Hemen arayın <IconArrowUR size={15} /></a>
          </article>
        </div>
      </section>

      <section className="ilke ilke--flat">
        <div className="acy-wrap">
          <span className="acy-mono">[ {tx.principlesTitle} ]</span>
          <div className="ilke__grid">
            {PRINCIPLES.map((p, i) => (
              <div key={p.id || p.t} className="ilke__item">
                <span className="ilke__no">0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section className="faq">
        <div className="acy-wrap faq__grid">
          <div>
            <span className="acy-mono">[ Sık sorulan sorular ]</span>
            <h2>{rich(tx.faqTitle)}</h2>
            <div className="arts">
              <span className="acy-mono">[ Hızlı erişim ]</span>
              {QUICK.filter((a) => !a.calc || calcs.includes(a.calc)).map((a) => (
                <a key={a.t} href={u(a.h)}>
                  {a.t} <IconArrowUR size={14} />
                </a>
              ))}
            </div>
          </div>
          <ul className="faq__list">
            {FAQ.map((f, i) => {
              const open = q === i;
              return (
                <li key={f.id || f.q} className={open ? "is-open" : undefined}>
                  <button aria-expanded={open} onClick={() => setQ(open ? null : i)}>
                    <span>{f.q}</span>
                    <IconPlus size={18} className="svc__ico" />
                  </button>
                  {open && <p>{f.a}</p>}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="acy-wrap ilke__cta">
          <p>Sorunuz listede yok mu?</p>
          <a className="cta-ask" href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp size={17} /> WhatsApp'tan sorun
          </a>
        </div>
      </section>
    </PageShell>
  );
}
