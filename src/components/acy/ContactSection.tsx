// @ts-nocheck
import { useState } from "react";
import { CONTACT, SERVICES, wa } from "../../lib/acy-data";
import { asset, rich, u, useSite, useTexts } from "../../lib/site";
import { IconArrowUR, IconCalendar, IconClock, IconMail, IconPhone, IconPin, IconWhatsApp } from "./icons";

export function ContactSection({ id = "iletisim", heading = true }) {
  const site = useSite();
  const tx = useTexts();
  const bg = asset(site.images.contact);
  const [f, setF] = useState({ ad: "", tel: "", konu: SERVICES[0].title, tarih: "", saat: "Fark etmez", sekil: "Ofiste yüz yüze", not: "" });
  const [err, setErr] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [riza, setRiza] = useState(false);
  const linkify = (text, href) => String(text || "").split(/\*([^*]+)\*/).map((part, j) => (j % 2 ? <a key={j} href={u(href)} target="_blank" rel="noopener noreferrer">{part}</a> : part));
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const send = (e) => {
    e.preventDefault();
    if (!f.ad.trim() || !f.tel.trim()) { setErr("Lütfen adınızı ve telefon numaranızı yazın."); return; }
    if (!kvkk || !riza) { setErr("Devam etmek için KVKK Aydınlatma Metni'ni okuduğunuzu ve açık rıza verdiğinizi işaretleyin."); return; }
    setErr("");
    const tarih = f.tarih ? new Date(f.tarih + "T00:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long" }) : "Esnek";
    const msg = `Merhaba, randevu talebim:\nAd Soyad: ${f.ad}\nTelefon: ${f.tel}\nKonu: ${f.konu}\nGörüşme şekli: ${f.sekil}\nTercih ettiğim tarih: ${tarih}\nSaat aralığı: ${f.saat}${f.not.trim() ? `\nNot: ${f.not}` : ""}`;
    window.open(wa(msg), "_blank", "noopener,noreferrer");
  };
  const minDate = new Date().toISOString().slice(0, 10);
  return (
    <section id={id} className={"cbg cbg--cover"} style={{ "--cbg": `url(${bg})` }}>
      <div className="acy-wrap cbg__grid">
        <div className="cbg__info">
          {heading && (
            <>
              <span className="acy-mono acy-mono--light">[ İletişim · Randevu ]</span>
              <h2>{rich(tx.contactTitle)}</h2>
              <p>{tx.contactLede}</p>
            </>
          )}
          <a className="cbg__route" href={CONTACT.maps} target="_blank" rel="noopener noreferrer">
            <span className="cbg__routeico"><IconPin size={20} /></span>
            <span><small>Konum · yol tarifi al</small><b>{CONTACT.address}</b></span>
            <IconArrowUR size={17} />
          </a>
          <div className="cbg__cards">
            <a href={CONTACT.tel}><IconPhone size={18} /><span><small>Telefon</small><b>Hemen arayın</b></span></a>
            <a href={wa("Merhaba, bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={18} /><span><small>WhatsApp</small><b>Hemen yazın</b></span></a>
            <a href={`mailto:${CONTACT.email}`}><IconMail size={18} /><span><small>E-posta</small><b>{CONTACT.email}</b></span></a>
            <div><IconClock size={18} /><span><small>Çalışma saatleri</small><b>{CONTACT.hours}</b></span></div>
          </div>
        </div>
        <form className="rform rform--glass" onSubmit={send}>
          <span className="acy-mono acy-mono--light">[ Randevu formu ]</span>
          <div className="rform__two">
            <label><span>Ad soyad *</span><input value={f.ad} onChange={set("ad")} autoComplete="name" /></label>
            <label><span>Telefon *</span><input value={f.tel} onChange={set("tel")} inputMode="tel" autoComplete="tel" /></label>
          </div>
          <label><span>Konu</span>
            <select value={f.konu} onChange={set("konu")}>
              {SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}
              <option>Hesaplama sonucu hakkında</option>
              <option>Diğer</option>
            </select>
          </label>
          <div className="rform__two">
            <label><span>Tercih ettiğiniz tarih</span><input type="date" min={minDate} value={f.tarih} onChange={set("tarih")} /></label>
            <label><span>Saat aralığı</span>
              <select value={f.saat} onChange={set("saat")}>
                <option>09:00 - 12:00</option>
                <option>12:00 - 14:00</option>
                <option>14:00 - 17:00</option>
                <option>Fark etmez</option>
              </select>
            </label>
          </div>
          <fieldset className="rform__seg">
            <legend>Görüşme şekli</legend>
            {["Ofiste yüz yüze", "Telefonla", "Online"].map((s) => (
              <button type="button" key={s} className={f.sekil === s ? "on" : ""} aria-pressed={f.sekil === s} onClick={() => setF((x) => ({ ...x, sekil: s }))}>{s}</button>
            ))}
          </fieldset>
          <label><span>Kısa not (isteğe bağlı)</span><textarea rows={3} value={f.not} onChange={set("not")} /></label>
          <label className="rform__check"><input type="checkbox" checked={kvkk} onChange={(e) => setKvkk(e.target.checked)} required /> <span>{linkify(tx.kvkkCheck, "/kvkk-aydinlatma-metni")}</span></label>
          <label className="rform__check"><input type="checkbox" checked={riza} onChange={(e) => setRiza(e.target.checked)} required /> <span>{linkify(tx.rizaCheck, "/acik-riza-metni")}</span></label>
          <button type="submit" className="cta-form"><IconCalendar size={18} /> Randevu talebini gönder</button>
          {err && <p className="calc__err" role="alert">{err}</p>}
          <p className="rform__kvkk">Talebiniz WhatsApp üzerinden iletilir; bilgileriniz yalnızca randevu oluşturmak için kullanılır.</p>
        </form>
      </div>
    </section>
  );
}
