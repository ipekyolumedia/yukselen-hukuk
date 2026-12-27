// @ts-nocheck
import { useState } from "react";
import { CONTACT, RANDEVU_TEXT, wa } from "../../lib/acy-data";
import { useSite, useTexts, u, asset } from "../../lib/site";
import { CookieConsent, openCookiePrefs } from "./CookieConsent";
import { IconArrowUR, IconClose, IconMail, IconMenu, IconPhone, IconPin, IconWhatsApp, IconClock } from "./icons";

const NAV = [
  { href: "/", label: "Ana Sayfa", key: "home" },
  { href: "/#hizmetler", label: "Hizmetler", key: "hizmet" },
  { href: "/#hesaplama", label: "Hesaplamalar", key: "hesap" },
  { href: "/hakkimizda", label: "Hakkımızda", key: "hakkimizda" },
  { href: "/ekibimiz", label: "Ekibimiz", key: "ekibimiz" },
  { href: "/makaleler", label: "Makaleler", key: "makaleler" },
  { href: "/projelerimiz", label: "Projelerimiz", key: "projelerimiz" },
  { href: "/iletisim", label: "İletişim", key: "iletisim" },
];

export function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const site = useSite();
  const logo = asset(site.images.logo);
  return (
    <header className="acy-header">
      <div className="acy-wrap acy-header__in">
        <a href={u("/")} className="acy-brand" aria-label="Yükselen Hukuk ana sayfa">
          <img src={logo} alt="" width={38} height={38} />
          <span className="acy-brand__txt">
            <b>YÜKSELEN HUKUK</b>
            <small>&amp; Arabuluculuk · Av. Metin Kazan</small>
          </span>
        </a>
        <nav className="acy-nav" aria-label="Ana menü">
          {NAV.map((n) => (
            <a key={n.key} href={u(n.href)} className={active === n.key ? "is-active" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="acy-headcta" href={wa(RANDEVU_TEXT)} target="_blank" rel="noopener noreferrer">
          Randevu Al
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
              {n.label}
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
            <span><b>YÜKSELEN HUKUK</b><small>&amp; Arabuluculuk</small></span>
          </div>
          <p>Av. Arb. Metin Kazan · Ankara Etimesgut'ta avukatlık, arabuluculuk ve hukuki danışmanlık hizmeti.</p>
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
            <li><a href={u("/#hizmetler")}>Hizmetlerimiz</a></li>
            <li><a href={u("/#hesaplama")}>Hesaplama Araçları</a></li>
            <li><a href={u("/hakkimizda")}>Hakkımızda</a></li>
            <li><a href={u("/ekibimiz")}>Ekibimiz</a></li>
            <li><a href={u("/makaleler")}>Makalelerimiz</a></li>
            <li><a href={u("/projelerimiz")}>Projelerimiz</a></li>
            <li><a href={u("/iletisim")}>İletişim ve Randevu</a></li>
          </ul>
        </div>
      </div>
      <div className="acy-wrap acy-footer__base">
        <p>{tx.footerDisclaimer}</p>
        <p>© {new Date().getFullYear()} Yükselen Hukuk &amp; Arabuluculuk · <a className="acy-credit" href="https://www.ipekyolumedia.com" target="_blank" rel="noopener">Tasarım: İpekyolu Media</a></p>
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
