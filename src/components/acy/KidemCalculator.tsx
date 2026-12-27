import { useState } from "react";
import { wa } from "../../lib/acy-data";
import { IconCalc, IconWhatsApp } from "./icons";

export const KIDEM_TAVAN = 73729.87; // 01.07.2026 - 31.12.2026
const DAMGA = 0.00759;
const tl = (n: number) => n.toLocaleString("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 2 });
const num = (s: string) => Number(String(s).replace(/\./g, "").replace(",", ".")) || 0;

type Row = { k: string; v: string; sub?: string; strong?: boolean };

export function KidemCalculator() {
  const [giris, setGiris] = useState("");
  const [cikis, setCikis] = useState("");
  const [ucret, setUcret] = useState("");
  const [ek, setEk] = useState("");
  const [hak, setHak] = useState(true);
  const [ihbarHak, setIhbarHak] = useState(true);
  const [gv, setGv] = useState(15);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<{ rows: Row[]; notes: string[]; big: string; sub: string; sum: string } | null>(null);

  const run = () => {
    if (!giris || !cikis) return setErr("Lütfen işe giriş ve işten çıkış tarihlerini girin.");
    const g = new Date(giris + "T00:00:00"), c = new Date(cikis + "T00:00:00");
    const days = Math.round((c.getTime() - g.getTime()) / 864e5) + 1;
    if (days <= 0) return setErr("Çıkış tarihi giriş tarihinden sonra olmalı.");
    const brut = num(ucret);
    if (!brut) return setErr("Lütfen brüt aylık ücreti girin.");
    setErr("");
    const giy = brut + num(ek);
    const y = Math.floor(days / 365), rem = days % 365;
    const notes: string[] = [];
    let kBrut = 0;
    if (!hak) notes.push("Seçtiğiniz fesih şeklinde kıdem tazminatı doğmadığı varsayıldı.");
    else if (days < 365) notes.push("Kıdem tazminatı için aynı işverende en az 1 yıl çalışma gerekir.");
    else {
      const baz = Math.min(giy, KIDEM_TAVAN);
      if (giy > KIDEM_TAVAN) notes.push(`Giydirilmiş ücret tavanı aştığı için ${tl(KIDEM_TAVAN)} tavan esas alındı.`);
      kBrut = (baz * days) / 365;
    }
    const kDamga = kBrut * DAMGA;
    const kNet = kBrut - kDamga;
    const weeks = days < 182 ? 2 : days < 548 ? 4 : days < 1095 ? 6 : 8;
    const iBrut = ihbarHak ? (giy / 30) * weeks * 7 : 0;
    const iGv = iBrut * (gv / 100), iDamga = iBrut * DAMGA;
    const iNet = iBrut - iGv - iDamga;
    if (!ihbarHak) notes.push("İhbar süresine uyulduğu veya ihbar tazminatı doğmadığı varsayıldı.");
    notes.push("Kıdem tazminatından yalnızca damga vergisi, ihbar tazminatından gelir ve damga vergisi kesilir.");
    const rows: Row[] = [
      { k: "Çalışma süresi", v: `${y} yıl ${rem} gün`, sub: `${days} gün` },
      { k: "Giydirilmiş brüt ücret", v: tl(giy) },
      { k: "Kıdem tazminatı (brüt)", v: tl(kBrut), sub: `Damga vergisi: ${tl(kDamga)}` },
      { k: "Kıdem tazminatı (net)", v: tl(kNet), strong: true },
      { k: `İhbar tazminatı (${weeks} hafta, brüt)`, v: tl(iBrut), sub: `Gelir vergisi %${gv}: ${tl(iGv)} · Damga: ${tl(iDamga)}` },
      { k: "İhbar tazminatı (net)", v: tl(iNet), strong: true },
    ];
    const total = kNet + iNet;
    setRes({ rows, notes, big: tl(total), sub: "Tahmini net toplam (kıdem + ihbar)", sum: `Çalışma: ${y} yıl ${rem} gün, brüt ücret ${tl(giy)}. Tahmini net kıdem ${tl(kNet)}, net ihbar ${tl(iNet)}.` });
  };

  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <div className="calc__two">
          <label className="calc__in"><span>İşe giriş tarihi</span><input type="date" value={giris} onChange={(e) => setGiris(e.target.value)} /></label>
          <label className="calc__in"><span>İşten çıkış tarihi</span><input type="date" value={cikis} onChange={(e) => setCikis(e.target.value)} /></label>
        </div>
        <div className="calc__two">
          <label className="calc__in"><span>Brüt aylık ücret (TL)</span><input inputMode="decimal" placeholder="Örn. 40000" value={ucret} onChange={(e) => setUcret(e.target.value)} /></label>
          <label className="calc__in"><span>Düzenli ek ödemeler, aylık brüt (TL)</span><input inputMode="decimal" placeholder="Yemek, yol, prim…" value={ek} onChange={(e) => setEk(e.target.value)} /></label>
        </div>
        <label className="calc__check"><input type="checkbox" checked={hak} onChange={(e) => setHak(e.target.checked)} /> Kıdem hakkı doğuran fesih (işveren feshi, haklı nedenle istifa, emeklilik, askerlik, evlilik vb.)</label>
        <label className="calc__check"><input type="checkbox" checked={ihbarHak} onChange={(e) => setIhbarHak(e.target.checked)} /> İşveren, ihbar süresi vermeden feshetti</label>
        <fieldset className="calc__field">
          <legend>Gelir vergisi dilimi (ihbar için)</legend>
          <div className="calc__seg calc__seg--sm" role="radiogroup">
            {[15, 20, 27, 35].map((r) => (
              <button type="button" key={r} role="radio" aria-checked={gv === r} className={gv === r ? "on" : ""} onClick={() => setGv(r)}>%{r}</button>
            ))}
          </div>
        </fieldset>
        <button type="submit" className="cta-hesapla"><IconCalc size={19} /> Tazminatı hesapla</button>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <div className="calc__out" aria-live="polite">
        {res ? (
          <>
            <span className="acy-mono acy-mono--light">[ Tahmini sonuç ]</span>
            <p className="calc__big">{res.big}</p>
            <p className="calc__bigsub">{res.sub}</p>
            <dl className="calc__rows">
              {res.rows.map((r) => (
                <div key={r.k} className={r.strong ? "is-strong" : undefined}><dt>{r.k}</dt><dd>{r.v}{r.sub && <small>{r.sub}</small>}</dd></div>
              ))}
            </dl>
            <ul className="calc__notes">{res.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            <a className="cta-wasend" href={wa(`Merhaba, sitenizdeki kıdem-ihbar hesaplama aracıyla bir hesap yaptım, değerlendirmenizi rica ederim.\n${res.sum}`)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={17} /> Sonucu avukata gönder</a>
          </>
        ) : (
          <div className="calc__empty">
            <span className="acy-mono acy-mono--light">[ Nasıl çalışır ]</span>
            <p className="calc__emptyh">Tarihleri ve brüt ücretinizi girin.</p>
            <ol>
              <li>Kıdem: her tam yıl için 30 günlük giydirilmiş brüt ücret.</li>
              <li>Tavan (01.07 - 31.12.2026): {tl(KIDEM_TAVAN)}.</li>
              <li>İhbar: çalışma süresine göre 2, 4, 6 veya 8 haftalık ücret.</li>
            </ol>
            <p className="calc__disc">Sonuçlar 1475 ve 4857 sayılı Kanunlara göre tahminidir. Fazla mesai, izin ve diğer alacaklar dahil değildir.</p>
          </div>
        )}
      </div>
    </div>
  );
}
