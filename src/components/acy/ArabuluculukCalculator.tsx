import { useState } from "react";
import { wa } from "../../lib/acy-data";
import { IconCalc, IconWhatsApp } from "./icons";

const tl = (n: number) => n.toLocaleString("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 2 });
const num = (s: string) => Number(String(s).replace(/\./g, "").replace(",", ".")) || 0;

type T = { id: string; label: string; rates: [number, number, number, number]; zorunlu: boolean; min: number };
const TYPES: T[] = [
  { id: "is", label: "İşçi - işveren", rates: [1130, 2460, 2560, 2660], zorunlu: true, min: 9000 },
  { id: "ticari", label: "Ticari", rates: [1500, 3200, 3300, 3400], zorunlu: true, min: 13000 },
  { id: "tuketici", label: "Tüketici", rates: [1000, 2200, 2300, 2400], zorunlu: true, min: 9000 },
  { id: "kira", label: "Kira, komşuluk, kat mülkiyeti", rates: [1170, 2540, 2640, 2740], zorunlu: true, min: 9000 },
  { id: "ortaklik", label: "Ortaklığın giderilmesi", rates: [1170, 2540, 2640, 2740], zorunlu: true, min: 13000 },
  { id: "aile", label: "Aile (ihtiyari)", rates: [1000, 2200, 2300, 2400], zorunlu: false, min: 9000 },
];
const PARTIES = ["2 taraf", "3 - 5", "6 - 10", "11 ve üzeri"];
const SLABS: [number, number][] = [[600000, 0.06], [960000, 0.05], [1560000, 0.04], [3120000, 0.03], [9360000, 0.02], [12480000, 0.015], [24960000, 0.01], [Infinity, 0.005]];

function nispi(amount: number) {
  let left = amount, fee = 0;
  for (const [w, r] of SLABS) { const p = Math.min(left, w); fee += p * r; left -= p; if (left <= 0) break; }
  return fee;
}

export function ArabuluculukCalculator() {
  const [type, setType] = useState("is");
  const [p, setP] = useState(0);
  const [ok, setOk] = useState(true);
  const [amount, setAmount] = useState("");
  const [hours, setHours] = useState("2");
  const [res, setRes] = useState<{ big: string; sub: string; rows: { k: string; v: string; strong?: boolean }[]; notes: string[]; sum: string } | null>(null);
  const t = TYPES.find((x) => x.id === type)!;

  const run = () => {
    const hourly = p === 0 ? t.rates[0] * 2 : t.rates[p];
    const h = Math.max(1, num(hours) || 2);
    const notes: string[] = [];
    const rows: { k: string; v: string; strong?: boolean }[] = [];
    let total = 0;
    if (ok) {
      const a = num(amount);
      if (a > 0) {
        const n = nispi(a);
        total = Math.max(n, t.min);
        rows.push({ k: "Anlaşma bedeli", v: tl(a) }, { k: "Nispi tarifeye göre", v: tl(n) }, { k: "Asgari ücret", v: tl(t.min) });
        if (n < t.min) notes.push("Nispi hesap asgari ücretin altında kaldığı için asgari ücret esas alındı.");
      } else {
        total = Math.max(hourly * h, t.min);
        rows.push({ k: "Saatlik ücret (toplam)", v: tl(hourly) }, { k: "Görüşme süresi", v: `${h} saat` });
        notes.push("Konusu para olmayan anlaşmalarda saat ücreti esas alınır; asgari tutarın altına inilmez.");
      }
      rows.push({ k: "Arabuluculuk ücreti", v: tl(total), strong: true });
      rows.push({ k: p === 0 ? "Taraf başına (eşit)" : "Taraflar arasında", v: p === 0 ? tl(total / 2) : "Eşit bölünür" });
      notes.push("Anlaşma hâlinde ücret, aksi kararlaştırılmadıkça taraflarca eşit ödenir.");
    } else {
      total = hourly * h;
      rows.push({ k: "Saatlik ücret (toplam)", v: tl(hourly) }, { k: "Görüşme süresi", v: `${h} saat` }, { k: "Toplam ücret", v: tl(total), strong: true });
      if (t.zorunlu) {
        const bakanlik = hourly * Math.min(2, h);
        const kalan = total - bakanlik;
        rows.push({ k: "Adalet Bakanlığı öder (ilk 2 saat)", v: tl(bakanlik) }, { k: "Taraflarca ödenecek", v: tl(kalan), strong: true });
        if (p === 0) rows.push({ k: "Taraf başına", v: tl(kalan / 2) });
        notes.push("Zorunlu arabuluculukta anlaşma olmazsa ilk iki saatin ücreti Bakanlık bütçesinden karşılanır; sonraki süre ve masraf, yargılama giderine eklenir.");
      } else {
        notes.push("İhtiyari arabuluculukta ücret, aksi kararlaştırılmadıkça taraflarca eşit ödenir.");
      }
    }
    notes.push("2026 Yılı Arabuluculuk Asgari Ücret Tarifesi (RG 26.12.2025, 33119) esas alınmıştır; tek arabulucu varsayılmıştır.");
    setRes({ big: tl(total), sub: `${t.label} · ${PARTIES[p]} · ${ok ? "anlaşma" : "anlaşmama"}`, rows, notes, sum: `${t.label}, ${PARTIES[p]}, ${ok ? "anlaşma" : "anlaşmama"}. Tahmini arabuluculuk ücreti: ${tl(total)}.` });
  };

  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <fieldset className="calc__field">
          <legend>Uyuşmazlık türü</legend>
          <div className="calc__chips">
            {TYPES.map((x) => (
              <button type="button" key={x.id} className={type === x.id ? "on" : ""} aria-pressed={type === x.id} onClick={() => setType(x.id)}>{x.label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="calc__field">
          <legend>Taraf sayısı</legend>
          <div className="calc__seg calc__seg--sm" role="radiogroup">
            {PARTIES.map((l, i) => <button type="button" key={l} role="radio" aria-checked={p === i} className={p === i ? "on" : ""} onClick={() => setP(i)}>{l}</button>)}
          </div>
        </fieldset>
        <fieldset className="calc__field">
          <legend>Sonuç</legend>
          <div className="calc__seg" role="radiogroup">
            <button type="button" role="radio" aria-checked={ok} className={ok ? "on" : ""} onClick={() => setOk(true)}>Anlaşma sağlandı</button>
            <button type="button" role="radio" aria-checked={!ok} className={!ok ? "on" : ""} onClick={() => setOk(false)}>Anlaşma sağlanamadı</button>
          </div>
        </fieldset>
        <div className="calc__two">
          {ok && <label className="calc__in"><span>Anlaşma bedeli (TL)</span><input inputMode="decimal" placeholder="Para dışı ise boş bırakın" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>}
          <label className="calc__in"><span>Görüşme süresi (saat)</span><input type="number" min={1} value={hours} onChange={(e) => setHours(e.target.value)} /></label>
        </div>
        <button type="submit" className="cta-hesapla"><IconCalc size={19} /> Ücreti hesapla</button>
      </form>
      <div className="calc__out" aria-live="polite">
        {res ? (
          <>
            <span className="acy-mono acy-mono--light">[ Tahmini sonuç ]</span>
            <p className="calc__big">{res.big}</p>
            <p className="calc__bigsub">{res.sub}</p>
            <dl className="calc__rows">
              {res.rows.map((r) => <div key={r.k} className={r.strong ? "is-strong" : undefined}><dt>{r.k}</dt><dd>{r.v}</dd></div>)}
            </dl>
            <ul className="calc__notes">{res.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            <a className="cta-wasend" href={wa(`Merhaba, arabuluculuk süreci hakkında bilgi almak istiyorum.\n${res.sum}`)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={17} /> Arabulucuya danışın</a>
          </>
        ) : (
          <div className="calc__empty">
            <span className="acy-mono acy-mono--light">[ Nasıl çalışır ]</span>
            <p className="calc__emptyh">Uyuşmazlık türünü ve sonucu seçin.</p>
            <ol>
              <li>Anlaşmada ücret, anlaşma bedeline göre dilimli hesaplanır.</li>
              <li>Asgari: 9.000 TL, ticari ve ortaklığın giderilmesinde 13.000 TL.</li>
              <li>Anlaşmazlıkta saat ücreti uygulanır.</li>
            </ol>
            <p className="calc__disc">Sonuçlar 2026 tarifesine göre tahminidir; seri uyuşmazlıklar ve özel durumlar dahil değildir.</p>
          </div>
        )}
      </div>
    </div>
  );
}
