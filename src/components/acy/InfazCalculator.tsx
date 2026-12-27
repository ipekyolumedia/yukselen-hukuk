import { useEffect, useState } from "react";
import { wa } from "../../lib/acy-data";
import { IconCalc, IconWhatsApp } from "./icons";

type Kind = "sureli" | "muebbet" | "agir";
type Cat = "adi" | "agir23" | "agir34";
type Rep = "yok" | "mukerrir" | "ikinci";

const Y = 360;
const M = 30;

const CATS: { id: Cat; label: string; hint: string; ratio: number; frac: string; acikWindow: number }[] = [
  { id: "adi", label: "Genel suçlar", hint: "Hırsızlık, dolandırıcılık, basit yaralama, tehdit, hakaret, mala zarar verme vb.", ratio: 1 / 2, frac: "1/2", acikWindow: 7 },
  { id: "agir23", label: "Kasten öldürme ve benzeri", hint: "Kasten öldürme, işkence, eziyet, aile içi yaralama, basit cinsel saldırı, özel hayata karşı suçlar, örgüt kurma (TCK 220).", ratio: 2 / 3, frac: "2/3", acikWindow: 7 },
  { id: "agir34", label: "Uyuşturucu ticareti, cinsel istismar, terör", hint: "Uyuşturucu imal ve ticareti (TCK 188), nitelikli cinsel saldırı, çocuğun cinsel istismarı, terör suçları, devletin güvenliğine karşı suçlar.", ratio: 3 / 4, frac: "3/4", acikWindow: 3 },
];

function fmt(days: number) {
  if (days <= 0) return "0 gün";
  const y = Math.floor(days / Y);
  const m = Math.floor((days % Y) / M);
  const d = Math.round(days % M);
  return [y ? `${y} yıl` : "", m ? `${m} ay` : "", d ? `${d} gün` : ""].filter(Boolean).join(" ") || "0 gün";
}

function addDur(start: Date, days: number) {
  const n = Math.max(0, Math.round(days));
  const r = new Date(start.getTime());
  r.setFullYear(r.getFullYear() + Math.floor(n / Y));
  r.setMonth(r.getMonth() + Math.floor((n % Y) / M));
  r.setDate(r.getDate() + (n % M));
  return r;
}

function fmtDate(d: Date) {
  return d.toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });
}

function iso(d: Date) {
  const p = (x: number) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

type Row = { k: string; v: string; sub?: string; strong?: boolean };
type Result = { rows: Row[]; notes: string[]; headline: string; headlineSub: string; summary: string };

function compute(input: {
  kind: Kind; y: number; m: number; d: number; cat: Cat; rep: Rep; sucTarihi: string; giris: string;
  mahsup: number; teror: boolean; cocuk: boolean;
}): Result | string {
  const { kind, cat, rep, mahsup, teror, cocuk } = input;
  if (!input.sucTarihi) return "Lütfen suç tarihini girin.";
  if (!input.giris) return "Lütfen cezaevine giriş (infaza başlama) tarihini girin.";
  const suc = new Date(input.sucTarihi + "T00:00:00");
  const giris = new Date(input.giris + "T00:00:00");
  const c = CATS.find((x) => x.id === cat)!;
  const notes: string[] = [];
  const mah = Math.max(0, Math.floor(mahsup || 0));

  if (kind !== "sureli") {
    const agir = kind === "agir";
    const years = rep !== "yok" ? (agir ? 39 : 33) : teror ? (agir ? 36 : 30) : agir ? 30 : 24;
    const ks = years * Y;
    const ksDate = addDur(giris, ks - mah);
    notes.push("Müebbet cezalarda koşullu salıverilme süresi kanunda sabit yıl olarak belirlenmiştir; denetimli serbestlik ve bihakkın tahliye hesabı uygulanmaz.");
    notes.push("Birden fazla müebbet veya müebbetle birlikte süreli ceza bulunan dosyalarda süreler artar (m.107/3).");
    const summary = `Ceza: ${agir ? "Ağırlaştırılmış müebbet" : "Müebbet"} | Tekerrür: ${rep} | Mahsup: ${mah} gün | Koşullu salıverilme: ${years} yıl (tahmini tarih ${fmtDate(ksDate)})`;
    return {
      headline: `${years} yıl`,
      headlineSub: "Koşullu salıverilme için kurumda geçirilmesi gereken süre",
      rows: [
        { k: "Koşullu salıverilme tarihi (tahmini)", v: fmtDate(ksDate), strong: true },
        { k: "Mahsup edilen süre", v: fmt(mah) },
        { k: "Denetimli serbestlik", v: "Uygulanmaz" },
      ],
      notes,
      summary,
    };
  }

  const total = Math.max(0, input.y) * Y + Math.max(0, input.m) * M + Math.max(0, input.d);
  if (total <= 0) return "Lütfen hapis cezasının süresini girin.";

  let ratio = c.ratio;
  let frac = c.frac;
  if (rep === "mukerrir" && ratio < 2 / 3) { ratio = 2 / 3; frac = "2/3"; }
  if (rep === "ikinci" && ratio < 3 / 4) { ratio = 3 / 4; frac = "3/4"; }
  const ks = Math.ceil(total * ratio);

  let regime = "";
  let dsYears = 1;
  let minClosed = 0;
  if (suc >= new Date("2025-06-04T00:00:00")) {
    regime = "04.06.2025 sonrası (7550 sayılı Kanun)";
    minClosed = Math.max(5, Math.ceil(ks / 10));
    notes.push("04.06.2025 ve sonrasında işlenen suçlarda koşullu salıverilme süresinin en az 1/10'u (asgari 5 gün) kapalı kurumda geçirilir; girdi-çıktı uygulaması yoktur.");
  } else if (suc >= new Date("2023-07-31T00:00:00")) {
    regime = "31.07.2023 - 04.06.2025 arası (genel rejim)";
  } else if (suc >= new Date("2020-03-30T00:00:00")) {
    regime = "30.03.2020 - 31.07.2023 arası";
    if (cat === "adi" && rep === "yok") { dsYears = 4; notes.push("Bu tarih aralığındaki genel suçlarda geçici maddeler nedeniyle 1 yıla ek 3 yıl denetimli serbestlik hesaba katılmıştır."); }
  } else {
    regime = "30.03.2020 öncesi";
    if (cat === "adi" && rep === "yok") { dsYears = 6; notes.push("30.03.2020 öncesi genel suçlarda geçici maddelerle tanınan ek denetimli serbestlik süreleri (3 + 3 yıl) hesaba katılmıştır."); }
  }
  const ds = dsYears * Y;
  const kurumda = Math.max(ks - ds, minClosed, 0);
  const kurumdaKalan = Math.max(kurumda - mah, 0);
  const dsOut = addDur(giris, kurumdaKalan);
  const ksDate = addDur(giris, Math.max(ks - mah, 0));
  const bihakkin = addDur(giris, Math.max(total - mah, 0));

  let acik = "";
  if (total <= 3 * Y && cat !== "agir34") {
    acik = "Doğrudan açık cezaevi (kasten 3 yıl ve altı)";
  } else {
    const minAcik = total >= 10 * Y ? Math.ceil(total / 10) : 30;
    const at = Math.max(ks - c.acikWindow * Y, minAcik);
    acik = at >= kurumda ? "Denetimli serbestlikten önce ayrılma beklenmez" : fmtDate(addDur(giris, Math.max(at - mah, 0)));
  }

  if (ks <= ds && minClosed === 0) notes.push("Koşullu salıverilme süresi denetimli serbestlik süresini aşmadığı için iyi hâl ve diğer şartlar varsa cezanın tamamı denetimli serbestlikle infaz edilebilir.");
  if (rep !== "yok") notes.push("Mükerrirler hakkında ayrıca mükerrirlere özgü infaz rejimi ve cezanın bitiminden sonra denetim süresi uygulanır.");
  if (cocuk) notes.push("Suç tarihinde 18 yaşından küçük olanlar için m.107/5 kapsamında özel hesap yapılır (18.08.2026 tarihli 7593 sayılı Kanunla değişti). Bu sonuç yetişkin kurallarıyla yapılmış kaba bir tahmindir.");
  notes.push("Tüm tarihler iyi hâl şartına bağlıdır; disiplin cezaları, ek hükümler ve müddetname bu sonuçları değiştirebilir.");

  const summary = `Ceza: ${fmt(total)} | Suç tarihi: ${input.sucTarihi} | Suç türü: ${c.label} | Tekerrür: ${rep} | Mahsup: ${mah} gün | KS süresi: ${fmt(ks)} (${frac}) | Cezaevinde tahmini: ${fmt(kurumdaKalan)} | DS'ye çıkış: ${fmtDate(dsOut)} | KS tarihi: ${fmtDate(ksDate)}`;

  return {
    headline: fmt(kurumdaKalan),
    headlineSub: "Cezaevinde kalınacak tahmini süre (mahsup sonrası)",
    rows: [
      { k: "Denetimli serbestliğe çıkış", v: fmtDate(dsOut), strong: true },
      { k: "Açık cezaevine ayrılma", v: acik },
      { k: "Koşullu salıverilme tarihi", v: fmtDate(ksDate), sub: `${fmt(ks)} · oran ${frac}` },
      { k: "Bihakkın tahliye (ceza bitişi)", v: fmtDate(bihakkin) },
      { k: "Denetimli serbestlik süresi", v: `${dsYears} yıl`, sub: regime },
      { k: "Mahsup edilen süre", v: fmt(mah) },
    ],
    notes,
    summary,
  };
}

export function InfazCalculator() {
  const [kind, setKind] = useState<Kind>("sureli");
  const [y, setY] = useState(3);
  const [m, setM] = useState(0);
  const [d, setD] = useState(0);
  const [cat, setCat] = useState<Cat>("adi");
  const [rep, setRep] = useState<Rep>("yok");
  const [sucTarihi, setSucTarihi] = useState("");
  const [giris, setGiris] = useState("");
  const [mahsup, setMahsup] = useState(0);
  const [teror, setTeror] = useState(false);
  const [cocuk, setCocuk] = useState(false);
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    setGiris(iso(new Date()));
  }, []);

  const run = () => {
    const r = compute({ kind, y, m, d, cat, rep, sucTarihi, giris, mahsup, teror, cocuk });
    if (typeof r === "string") { setErr(r); setRes(null); return; }
    setErr("");
    setRes(r);
  };

  const num = (v: string) => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };

  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <fieldset className="calc__field">
          <legend>Ceza türü</legend>
          <div className="calc__seg" role="radiogroup">
            {([["sureli", "Süreli hapis"], ["muebbet", "Müebbet"], ["agir", "Ağırlaştırılmış müebbet"]] as [Kind, string][]).map(([k, l]) => (
              <button type="button" key={k} role="radio" aria-checked={kind === k} className={kind === k ? "on" : ""} onClick={() => setKind(k)}>{l}</button>
            ))}
          </div>
        </fieldset>

        {kind === "sureli" ? (
          <fieldset className="calc__field">
            <legend>Kesinleşen hapis cezası</legend>
            <div className="calc__dur">
              <label><input type="number" min={0} max={60} value={y} onChange={(e) => setY(num(e.target.value))} /><span>yıl</span></label>
              <label><input type="number" min={0} max={11} value={m} onChange={(e) => setM(num(e.target.value))} /><span>ay</span></label>
              <label><input type="number" min={0} max={29} value={d} onChange={(e) => setD(num(e.target.value))} /><span>gün</span></label>
            </div>
          </fieldset>
        ) : (
          <label className="calc__check">
            <input type="checkbox" checked={teror} onChange={(e) => setTeror(e.target.checked)} />
            <span>Terör veya örgüt faaliyeti kapsamında</span>
          </label>
        )}

        {kind === "sureli" && (
          <fieldset className="calc__field">
            <legend>Suç türü</legend>
            <div className="calc__cats">
              {CATS.map((c) => (
                <button type="button" key={c.id} className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id)} aria-pressed={cat === c.id}>
                  <span className="calc__catfrac">{c.frac}</span>
                  <span className="calc__catlbl">{c.label}</span>
                  <small>{c.hint}</small>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="calc__two">
          <label className="calc__in"><span>Suç tarihi</span><input type="date" value={sucTarihi} onChange={(e) => setSucTarihi(e.target.value)} required /></label>
          <label className="calc__in"><span>Cezaevine giriş tarihi</span><input type="date" value={giris} onChange={(e) => setGiris(e.target.value)} required /></label>
        </div>

        <div className="calc__two">
          <fieldset className="calc__field">
            <legend>Tekerrür</legend>
            <div className="calc__seg calc__seg--sm" role="radiogroup">
              {([["yok", "Yok"], ["mukerrir", "Mükerrir"], ["ikinci", "2. kez mükerrir"]] as [Rep, string][]).map(([k, l]) => (
                <button type="button" key={k} role="radio" aria-checked={rep === k} className={rep === k ? "on" : ""} onClick={() => setRep(k)}>{l}</button>
              ))}
            </div>
          </fieldset>
          <label className="calc__in"><span>Gözaltı ve tutukluluk (gün)</span><input type="number" min={0} value={mahsup} onChange={(e) => setMahsup(num(e.target.value))} /></label>
        </div>

        {kind === "sureli" && (
          <label className="calc__check">
            <input type="checkbox" checked={cocuk} onChange={(e) => setCocuk(e.target.checked)} />
            <span>Suç tarihinde 18 yaşından küçüktü</span>
          </label>
        )}

        <button type="submit" className="cta-hesapla">
          <IconCalc size={19} /> Hesapla
        </button>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>

      <div className="calc__out" aria-live="polite">
        {res ? (
          <>
            <span className="acy-mono acy-mono--light">[ Tahmini sonuç ]</span>
            <p className="calc__big">{res.headline}</p>
            <p className="calc__bigsub">{res.headlineSub}</p>
            <dl className="calc__rows">
              {res.rows.map((r) => (
                <div key={r.k} className={r.strong ? "is-strong" : undefined}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}{r.sub && <small>{r.sub}</small>}</dd>
                </div>
              ))}
            </dl>
            <ul className="calc__notes">
              {res.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <a className="cta-wasend" href={wa(`Merhaba, sitenizdeki infaz hesaplama aracıyla bir hesap yaptım, değerlendirmenizi rica ederim.\n${res.summary}`)} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={18} /> Sonucu avukata gönder
            </a>
          </>
        ) : (
          <div className="calc__empty">
            <span className="acy-mono acy-mono--light">[ Nasıl çalışır ]</span>
            <p className="calc__emptyh">Cezayı, suç tarihini ve suç türünü girin.</p>
            <ol>
              <li>Suç türüne göre koşullu salıverilme oranı (1/2, 2/3, 3/4) uygulanır.</li>
              <li>Suç tarihine göre yürürlükteki denetimli serbestlik rejimi seçilir.</li>
              <li>Gözaltı ve tutuklulukta geçen süre mahsup edilir.</li>
              <li>Denetimli serbestlik, açık cezaevi ve tahliye tarihleri gösterilir.</li>
            </ol>
            <p className="calc__disc">Sonuçlar 5275 sayılı Kanun ve geçici maddelere göre yapılan tahminlerdir. Kesin süre için müddetnamenin avukat tarafından incelenmesi gerekir.</p>
          </div>
        )}
      </div>
    </div>
  );
}
