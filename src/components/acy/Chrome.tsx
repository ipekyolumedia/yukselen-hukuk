// @ts-nocheck
import { useState } from "react";
import { CONTACT, RANDEVU_TEXT, wa } from "../../lib/acy-data";
import { useSite, useTexts, u, asset } from "../../lib/site";
import { CookieConsent, openCookiePrefs } from "./CookieConsent";
import { IconArrowUR, IconClose, IconMail, IconMenu, IconPhone, IconPin, IconWhatsApp, IconClock } from "./icons";

const NAV = [
  { href: "/", key: "home", m: "home" },
  { href: "/#hizmetler", key: "hizmet", m: "services" },
  { href: "/#hesaplama", key: "hesap", m: "calcs" },
  { href: "/hakkimizda", key: "hakkimizda", m: "about" },
  { href: "/ekibimiz", key: "ekibimiz", m: "team" },
  { href: "/makaleler", key: "makaleler", m: "articles" },
  { href: "/projelerimiz", key: "projelerimiz", m: "projects" },
  { href: "/iletisim", key: "iletisim", m: "contact" },
];

export function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const site = useSite();
  const tx = site.texts;
  const logo = asset(site.images.logo);
  return (
    <header className="acy-header">
      <div className="acy-wrap acy-header__in">
        <a href={u("/")} className="acy-brand" aria-label="Yükselen Hukuk ana sayfa">
          <img src={logo} alt="" width={38} height={38} />
          <span className="acy-brand__txt">
            <b>{tx.brandName}</b>
            <small>{tx.brandSub}</small>
          </span>
        </a>
        <nav className="acy-nav" aria-label="Ana menü">
          {NAV.map((n) => (
            <a key={n.key} href={u(n.href)} className={active === n.key ? "is-active" : undefined}>
              {site.menu[n.m]}
            </a>
          ))}
        </nav>
        <a className="acy-headcta" href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer">
          {site.menu.cta}
          <IconArrowUR size={15} />
        </a>
        <button className="acy-burger" aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      {open && (
        <div className="acy-mnav">
          {NAV.map((n) => (
            <a key={n.key} href={u(n.href)} onClick={() => setOpen(false)}>
              {site.menu[n.m]}
            </a>
          ))}
          <a className="acy-mnav__cta" href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp size={16} /> WhatsApp'tan randevu al
          </a>
        </div>
      )}
    </header>
  );
}

export function FloatingDock() {
  return (
    <div className="acy-dock" aria-label="Hızlı iletişim">
      <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" aria-label="Yol tarifi al" className="acy-dock__pin">
        <IconPin size={20} />
      </a>
      <a href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile yazın" className="acy-dock__wa">
        <IconWhatsApp size={22} />
      </a>
    </div>
  );
}

export function Footer() {
  const site = useSite();
  const tx = useTexts();
  return (
    <footer className="acy-footer">
      <div className="acy-wrap acy-footer__grid">
        <div className="acy-footer__brand">
          <div className="acy-footer__logo">
            <img src={asset(site.images.logo)} alt="" width={54} height={54} className="is-custom" />
            <span><b>{tx.brandName}</b><small>{tx.footerSub}</small></span>
          </div>
          <p>{tx.footerAbout}</p>
        </div>
        <div>
          <span className="acy-mono">[ İletişim ]</span>
          <ul className="acy-footer__list">
            <li><IconPin size={15} /> <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a></li>
            <li><IconPhone size={15} /> <a href={CONTACT.tel}>{CONTACT.phone}</a></li>
            <li><IconWhatsApp size={15} /> <a href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer">WhatsApp hattı</a></li>
            <li><IconMail size={15} /> <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><IconClock size={15} /> <span>{CONTACT.hours}</span></li>
          </ul>
        </div>
        <div>
          <span className="acy-mono">[ Sayfalar ]</span>
          <ul className="acy-footer__list">
            <li><a href={u("/#hizmetler")}>{tx.servicesLabel}</a></li>
            <li><a href={u("/#hesaplama")}>{tx.calcsLabel}</a></li>
            <li><a href={u("/hakkimizda")}>{site.menu.about}</a></li>
            <li><a href={u("/ekibimiz")}>{site.menu.team}</a></li>
            <li><a href={u("/makaleler")}>{tx.articlesLabel}</a></li>
            <li><a href={u("/projelerimiz")}>{site.menu.projects}</a></li>
            <li><a href={u("/iletisim")}>İletişim ve Randevu</a></li>
          </ul>
        </div>
      </div>
      <div className="acy-wrap acy-footer__base">
        <p>{tx.footerDisclaimer}</p>
        <p>© {new Date().getFullYear()} {tx.copyright} · <a className="acy-credit" href="https://www.ipekyolumedia.com" target="_blank" rel="noopener">Tasarım: İpekyolu Media</a></p>
      </div>
      <div className="acy-wrap acy-footer__legal">
        <a href={u("/kvkk-aydinlatma-metni")}>KVKK Aydınlatma Metni</a>
        <a href={u("/acik-riza-metni")}>Açık Rıza Metni</a>
        <a href={u("/cerez-politikasi")}>Çerez Politikası</a>
        <button type="button" onClick={openCookiePrefs}>Çerez tercihleri</button>
      </div>
    </footer>
  );
}

export function PageShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="acy">
      <Header active={active} />
      <main>{children}</main>
      <Footer />
      <FloatingDock />
      <CookieConsent />
    </div>
  );
}
