// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageShell } from "@/components/acy/Chrome";
import { ServicesPanel } from "@/components/acy/ServicesPanel";
import { CalcHub, CALC_TABS } from "@/components/acy/CalcHub";
import { ContactSection } from "@/components/acy/ContactSection";
import { TeamStrip } from "@/components/acy/TeamStrip";
import { CONTACT, RANDEVU_TEXT, SERVICES, wa } from "@/lib/acy-data";
import { rich, seoHead, splitAddress, useSite, useTexts, u, asset } from "@/lib/site";
import { enabledCalcs } from "@/site/calcs";
import { IconArrowUR, IconCalendar, IconChevron, IconClock, IconPhone, IconPin, IconWhatsApp, IconCalc, IconMail, IconScale, IconHandshake, IconGrid, IconArrow } from "@/components/acy/icons";

export const Route = createFileRoute("/")({
  head: seoHead("/"),
  component: Index,
});

function Index() {
  const site = useSite();
  const tx = useTexts();
  const calcs = enabledCalcs(site.calcs);
  const [svcOpen, setSvcOpen] = useState(false);
  const svcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#hizmetler") {
        setSvcOpen(true);
        setTimeout(() => svcRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  const openSvc = (force?: boolean) => {
    setSvcOpen((v) => {
      const next = force ?? !v;
      if (next) setTimeout(() => svcRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      return next;
    });
  };

  const quick = [
    { href: CONTACT.maps, ext: true, cls: "q--pin", icon: <IconPin size={22} />, t: "Konum", s: "Yol tarifi al" },
    { href: wa(RANDEVU_TEXT), ext: true, cls: "q--wa", icon: <IconWhatsApp size={22} />, t: "WhatsApp", s: "Hemen yazın" },
    { href: CONTACT.tel, cls: "q--tel", icon: <IconPhone size={21} />, t: "Ara", s: "Hemen arayın" },
    { href: `mailto:${CONTACT.email}`, cls: "q--mail", icon: <IconMail size={21} />, t: "E-posta", s: "Belge gönderin" },
  ];
  const [addr1, addr2] = splitAddress(CONTACT.address);
  const heroBg = asset(site.images.hero);
  const calcBg = asset(site.images.calculators);

  return (
    <PageShell active="home">
      <section className="hero hero--bg" style={{ "--hero-bg": `url(${heroBg})` }}>
        <div className="acy-wrap hero__grid">
          <div className="hero__copy">
            <span className="acy-mono acy-mono--light">[ {tx.heroLabel} ]</span>
            <h1>{rich(tx.heroTitle)}</h1>
            <p className="hero__lede">{tx.heroLede}</p>
            <div className="hero__btns">
              <a className="cta-randevu" href="#iletisim">
                <IconCalendar size={18} />
                Randevu Al
              </a>
              <button className="cta-hizmet" onClick={() => openSvc()} aria-expanded={svcOpen} aria-controls="hizmetler">
                Hizmetlerimiz
                <IconChevron size={17} className={svcOpen ? "rot" : undefined} />
              </button>
              <a className="cta-hizmet" href={u("/projelerimiz")}>
                Projelerimiz
                <IconArrowUR size={16} />
              </a>
              <a className="cta-hizmet" href={u("/iletisim")}>
                İletişim
                <IconArrow size={16} />
              </a>
            </div>
            <div className="qicons" aria-label="Hızlı iletişim">
              {quick.map((q) => (
                <a key={q.t} href={q.href} className={`qi ${q.cls}`} aria-label={q.t} {...(q.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="qi__ico">{q.icon}</span>
                  <small>{q.t}</small>
                </a>
              ))}
            </div>
          </div>
          <div className="hero__visual">
            <a className="float float--loc" href={CONTACT.maps} target="_blank" rel="noopener noreferrer">
              <span className="float__ico"><IconPin size={18} /></span>
              <span>
                <b>{addr1 || CONTACT.address}</b>
                {addr2 && <small>{addr2}</small>}
              </span>
              <IconArrowUR size={15} />
            </a>
            <div className="float float--hours">
              <IconClock size={16} />
              <span>
                <b>Çalışma saatleri</b>
                <small>{CONTACT.hours}</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="tiles">
        <div className="acy-wrap tiles__grid">
          <button className="tile" onClick={() => openSvc(true)}>
            <IconGrid size={24} />
            <span><b>Hizmetlerimiz</b><small>{SERVICES.length} faaliyet alanı, alt başlıklarıyla</small></span>
            <IconArrowUR size={16} className="tile__go" />
          </button>
          {calcs.includes("infaz") && <a className="tile" href="#infaz">
            <IconScale size={24} />
            <span><b>İnfaz hesaplama</b><small>Tahmini tahliye tarihleri</small></span>
            <IconArrowUR size={16} className="tile__go" />
          </a>}
          {calcs.includes("kidem") && <a className="tile" href="#kidem">
            <IconCalc size={24} />
            <span><b>Kıdem ve ihbar</b><small>2026 tavanıyla tazminat</small></span>
            <IconArrowUR size={16} className="tile__go" />
          </a>}
          {calcs.includes("arabuluculuk") && <a className="tile" href="#arabuluculuk">
            <IconHandshake size={24} />
            <span><b>Arabuluculuk ücreti</b><small>2026 tarifesine göre</small></span>
            <IconArrowUR size={16} className="tile__go" />
          </a>}
        </div>
      </section>

      <div id="hizmetler" ref={svcRef} className={`svcwrap ${svcOpen ? "is-open" : ""}`}>
        {svcOpen && (
          <div className="acy-wrap">
            <div className="svcwrap__head">
              <span className="acy-mono">[ Hizmetlerimiz · {SERVICES.length} faaliyet alanı ]</span>
              <button className="svcwrap__close" onClick={() => setSvcOpen(false)}>Kapat</button>
            </div>
            <ServicesPanel />
          </div>
        )}
      </div>

      <TeamStrip />

      {calcs.length > 0 && (
        <section id="hesaplama" className="infaz infaz--bg" style={{ "--calc-bg": `url(${calcBg})` }}>
          {calcs.map((id) => <span key={id} id={id} className="anchor" />)}
          <div className="acy-wrap">
            <CalcHub />
          </div>
        </section>
      )}

      <ContactSection />
    </PageShell>
  );
}
