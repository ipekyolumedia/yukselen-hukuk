// @ts-nocheck
import { useState } from "react";
import { IconCalc } from "./icons";
import { Chips, Result, Seg, num, pct, tl } from "./CalcKit";

const Btn = ({ children }) => <button type="submit" className="cta-hesapla"><IconCalc size={19} /> {children}</button>;
const In = ({ label, ...p }) => <label className="calc__in"><span>{label}</span><input {...p} /></label>;
const Field = ({ legend, children }) => <fieldset className="calc__field"><legend>{legend}</legend>{children}</fieldset>;
const today = () => new Date().toISOString().slice(0, 10);
const D = (s) => new Date(s + "T00:00:00");
const days = (a, b) => Math.round((b.getTime() - a.getTime()) / 864e5);

/* ---------------- Kira artışı ---------------- */
const KIRA_RATES = [
  ["31.13", "Aralık 2026 · %31,13"],
  ["31.23", "Kasım 2026 · %31,23"],
];
export function KiraCalculator() {
  const [kira, setKira] = useState("");
  const [rate, setRate] = useState("31.13");
  const [bes, setBes] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const k = num(kira), r = num(rate);
    if (!k) return setErr("Lütfen mevcut aylık kira bedelini girin.");
    if (!r) return setErr("Lütfen artış oranını girin.");
    setErr("");
    const artis = (k * r) / 100, yeni = k + artis;
    const notes = ["Artış oranı, yenileme ayından önceki ay TÜİK'in açıkladığı TÜFE 12 aylık ortalamasıdır ve yasal üst sınırdır; taraflar daha düşük bir oran kararlaştırabilir."];
    if (bes) notes.push("5 yılı dolduran sözleşmelerde yeni kira bedeli, TÜFE ortalaması ve emsal kiralar gözetilerek hâkim tarafından hakkaniyete göre belirlenebilir (TBK m.344/3).");
    setRes({ big: tl(yeni), sub: `Yeni aylık kira · artış ${pct(r)}`, rows: [
      { k: "Mevcut aylık kira", v: tl(k) },
      { k: "Artış tutarı", v: tl(artis) },
      { k: "Yeni aylık kira", v: tl(yeni), strong: true },
      { k: "Yeni yıllık toplam", v: tl(yeni * 12) },
    ], notes, sum: `Mevcut kira ${tl(k)}, oran ${pct(r)}, yeni kira ${tl(yeni)}.` });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <In label="Mevcut aylık kira (TL)" inputMode="decimal" placeholder="Örn. 25000" value={kira} onChange={(e) => setKira(e.target.value)} />
        <Field legend="Yenileme ayı oranı (TÜFE 12 aylık ortalama)"><Chips value={rate} onChange={setRate} options={KIRA_RATES} /></Field>
        <In label="Uygulanacak oran (%)" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
        <label className="calc__check"><input type="checkbox" checked={bes} onChange={(e) => setBes(e.target.checked)} /> Kira sözleşmesi 5 yılı doldurdu</label>
        <Btn>Yeni kirayı hesapla</Btn>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <Result res={res} empty={{ h: "Mevcut kirayı ve oranı girin.", steps: ["Konut ve çatılı iş yerlerinde artış, TÜFE 12 aylık ortalamasını geçemez.", "Konutlardaki %25 sınırı 1 Temmuz 2024'te sona erdi.", "Ocak 2027 oranı açıklandığında oran alanını güncelleyebilirsiniz."], disc: "Türk Borçlar Kanunu m.344'e göre tahmini hesaplamadır." }} />
    </div>
  );
}

/* ---------------- Faiz ---------------- */
const YASAL = [
  ["2006-05-01", 9],
  ["2024-06-01", 24],
  ["2026-07-31", 31],
];
export function FaizCalculator() {
  const [ana, setAna] = useState("");
  const [bas, setBas] = useState("");
  const [bit, setBit] = useState(today());
  const [tur, setTur] = useState("yasal");
  const [oran, setOran] = useState("39.75");
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const a = num(ana);
    if (!a) return setErr("Lütfen ana para tutarını girin.");
    if (!bas || !bit) return setErr("Lütfen başlangıç ve bitiş tarihlerini girin.");
    const s = D(bas), e = D(bit);
    const total = days(s, e);
    if (total <= 0) return setErr("Bitiş tarihi başlangıçtan sonra olmalı.");
    setErr("");
    const rows = [];
    let faiz = 0;
    if (tur === "yasal") {
      for (let i = 0; i < YASAL.length; i++) {
        const ps = D(YASAL[i][0]), pe = i + 1 < YASAL.length ? D(YASAL[i + 1][0]) : null;
        const from = s > ps ? s : ps;
        const to = pe && pe < e ? pe : e;
        const d = days(from, to);
        if (d <= 0) continue;
        const f = (a * YASAL[i][1] * d) / 36500;
        faiz += f;
        rows.push({ k: `${from.toLocaleDateString("tr-TR")} - ${to.toLocaleDateString("tr-TR")}`, v: tl(f), s: `${d} gün × %${YASAL[i][1]}` });
      }
    } else {
      const r = num(oran);
      if (!r) return setErr("Lütfen yıllık faiz oranını girin.");
      faiz = (a * r * total) / 36500;
      rows.push({ k: `${total} gün × ${pct(r)}`, v: tl(faiz) });
    }
    rows.unshift({ k: "Ana para", v: tl(a) }, { k: "Toplam gün", v: `${total} gün` });
    rows.push({ k: "İşlemiş faiz", v: tl(faiz), strong: true }, { k: "Ana para + faiz", v: tl(a + faiz) });
    const notes = tur === "yasal"
      ? ["Yasal faiz oranları: %9 (31.05.2024'e kadar), %24 (01.06.2024 - 30.07.2026), %31 (31.07.2026'dan itibaren, 7589 sayılı Kanun).", "Basit faiz, 365 gün esasıyla hesaplanır."]
      : ["Ticari işlerde temerrüt faizi TCMB avans faizidir; oran dönemsel olarak değişir, güncel oranı kontrol ederek girin.", "Basit faiz, 365 gün esasıyla hesaplanır."];
    setRes({ big: tl(faiz), sub: tur === "yasal" ? "İşlemiş yasal faiz" : "İşlemiş faiz", rows, notes, sum: `Ana para ${tl(a)}, ${bas} - ${bit}, faiz ${tl(faiz)}.` });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <In label="Ana para (TL)" inputMode="decimal" placeholder="Örn. 150000" value={ana} onChange={(e) => setAna(e.target.value)} />
        <div className="calc__two">
          <In label="Faiz başlangıcı (temerrüt)" type="date" value={bas} onChange={(e) => setBas(e.target.value)} />
          <In label="Hesap tarihi" type="date" value={bit} onChange={(e) => setBit(e.target.value)} />
        </div>
        <Field legend="Faiz türü"><Seg sm value={tur} onChange={(v) => { setTur(v); if (v === "avans") setOran("39.75"); }} options={[["yasal", "Yasal faiz"], ["avans", "Ticari (avans)"], ["ozel", "Sözleşme oranı"]]} /></Field>
        {tur !== "yasal" && <In label="Yıllık faiz oranı (%)" inputMode="decimal" value={oran} onChange={(e) => setOran(e.target.value)} />}
        <Btn>Faizi hesapla</Btn>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <Result res={res} empty={{ h: "Ana parayı ve tarihleri girin.", steps: ["Yasal faiz dönem dönem doğru oranla hesaplanır.", "Ticari işlerde avans faizi, sözleşmede oran varsa o oran uygulanır.", "Sonuç işlemiş faizi ve toplam alacağı gösterir."], disc: "3095 sayılı Kanun'a göre tahmini, basit faiz hesabıdır." }} />
    </div>
  );
}

/* ---------------- Vekalet ücreti (AAÜT) ---------------- */
const AAUT_SLABS = [[800000, 16], [800000, 15], [1600000, 14], [1600000, 13], [2400000, 11], [3200000, 8], [4000000, 5], [4800000, 3], [5600000, 2], [Infinity, 1]];
const MAKTU = [
  ["asliye", "Asliye hukuk / aile", 62000],
  ["sulh", "Sulh hukuk", 40000],
  ["tuketici", "Tüketici mahkemesi", 30000],
  ["idare", "İdare (duruşmasız)", 40000],
  ["icramah", "İcra mahkemesi", 15000],
  ["icra", "İcra takibi", 12500],
];
export function VekaletCalculator() {
  const [deger, setDeger] = useState("");
  const [yer, setYer] = useState("asliye");
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const v = num(deger);
    if (!v) return setErr("Lütfen dava veya takip değerini girin.");
    setErr("");
    let left = v, nispi = 0;
    const rows = [];
    for (const [w, r] of AAUT_SLABS) {
      const p = Math.min(left, w);
      if (p <= 0) break;
      nispi += (p * r) / 100;
      rows.push({ k: `${tl(p)} × %${r}`, v: tl((p * r) / 100) });
      left -= p;
    }
    const m = MAKTU.find((x) => x[0] === yer);
    const ucret = Math.max(nispi, m[2]);
    const out = [{ k: "Dava / takip değeri", v: tl(v) }, ...rows, { k: "Nispi ücret toplamı", v: tl(nispi) }, { k: `Maktu alt sınır (${m[1]})`, v: tl(m[2]) }, { k: "Asgari vekâlet ücreti", v: tl(ucret), strong: true }];
    const notes = ["Nispi ücret, ilgili yargı yerinin maktu ücretinden az olamaz.", "Tutarlara KDV dahil değildir.", "Davanın kısmen kabulü, feragat, kabul ve sulh gibi hâllerde tarifenin özel hükümleri uygulanır."];
    setRes({ big: tl(ucret), sub: `${m[1]} · asgari vekâlet ücreti`, rows: out, notes, sum: `Değer ${tl(v)}, ${m[1]}: asgari vekâlet ücreti ${tl(ucret)}.` });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <In label="Dava / takip değeri (TL)" inputMode="decimal" placeholder="Örn. 1000000" value={deger} onChange={(e) => setDeger(e.target.value)} />
        <Field legend="Yargı yeri"><Chips value={yer} onChange={setYer} options={MAKTU.map((m) => [m[0], m[1]])} /></Field>
        <Btn>Vekâlet ücretini hesapla</Btn>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <Result res={res} empty={{ h: "Dava değerini ve yargı yerini girin.", steps: ["İlk 800.000 TL için %16'dan başlayan dilimli hesap.", "Sonuç maktu alt sınırla karşılaştırılır.", "Karşı vekâlet ücreti ve sözleşme ücretinin alt sınırını gösterir."], disc: "03.11.2026 tarihli ve 33419 sayılı Resmî Gazete'de yayımlanan Avukatlık Asgari Ücret Tarifesi'ne göre tahminidir." }} />
    </div>
  );
}

/* ---------------- Dava harcı ---------------- */
export function HarcCalculator() {
  const [deger, setDeger] = useState("");
  const [mah, setMah] = useState("asliye");
  const [tur, setTur] = useState("nispi");
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const basvurma = mah === "asliye" ? 732 : 335.2;
    const rows = [{ k: "Başvurma harcı", v: tl(basvurma) }];
    let pesin = 0, karar = 0;
    if (tur === "maktu") {
      pesin = 732; karar = 732;
      rows.push({ k: "Peşin karar ve ilam harcı (maktu)", v: tl(pesin) });
    } else {
      const v = num(deger);
      if (!v) return setErr("Lütfen dava değerini girin.");
      karar = Math.max((v * 68.31) / 1000, 732);
      pesin = tur === "cismani" ? karar / 20 : karar / 4;
      rows.unshift({ k: "Dava değeri", v: tl(v) });
      rows.push({ k: "Karar ve ilam harcı (binde 68,31)", v: tl(karar) }, { k: tur === "cismani" ? "Peşin harç (1/20)" : "Peşin harç (1/4)", v: tl(pesin) }, { k: "Karar sonrası kalan harç", v: tl(karar - pesin) });
    }
    setErr("");
    const total = basvurma + pesin;
    rows.push({ k: "Dava açılırken ödenecek harç", v: tl(total), strong: true });
    setRes({ big: tl(total), sub: "Dava açılışında ödenecek harç toplamı", rows, notes: ["Gider avansı (tebligat, bilirkişi, tanık giderleri) ayrıca yatırılır.", "Vekâletname suret harcı ve pulu bu hesaba dahil değildir."], sum: `Dava açılışında ödenecek harç: ${tl(total)}.` });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <Field legend="Mahkeme"><Seg value={mah} onChange={setMah} options={[["asliye", "Asliye / aile / iş"], ["sulh", "Sulh hukuk"]]} /></Field>
        <Field legend="Dava türü"><Seg sm value={tur} onChange={setTur} options={[["nispi", "Para alacağı"], ["cismani", "Ölüm / cismani zarar"], ["maktu", "Değeri belli değil"]]} /></Field>
        {tur !== "maktu" && <In label="Dava değeri (TL)" inputMode="decimal" placeholder="Örn. 1000000" value={deger} onChange={(e) => setDeger(e.target.value)} />}
        <Btn>Harcı hesapla</Btn>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <Result res={res} empty={{ h: "Mahkemeyi ve dava değerini girin.", steps: ["Başvurma harcı: asliye 732 TL, sulh 335,20 TL.", "Nispi harç binde 68,31; dörtte biri peşin alınır.", "Ölüm ve cismani zarar tazminatında peşin harç yirmide birdir."], disc: "492 sayılı Harçlar Kanunu 2026 tarifesine göre tahminidir; 2027 tarifesiyle tutarlar değişebilir." }} />
    </div>
  );
}

/* ---------------- Tapu harcı ---------------- */
export function TapuCalculator() {
  const [bedel, setBedel] = useState("");
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const b = num(bedel);
    if (!b) return setErr("Lütfen satış bedelini girin.");
    setErr("");
    const h = (b * 20) / 1000;
    setRes({ big: tl(h * 2), sub: "Toplam tapu harcı (alıcı + satıcı)", rows: [
      { k: "Beyan edilen satış bedeli", v: tl(b) },
      { k: "Alıcı payı (binde 20)", v: tl(h) },
      { k: "Satıcı payı (binde 20)", v: tl(h) },
      { k: "Toplam harç", v: tl(h * 2), strong: true },
    ], notes: ["Satış bedeli, taşınmazın emlak vergi değerinden ve gerçek değerinden düşük beyan edilemez.", "Döner sermaye ücreti ve varsa diğer masraflar ayrıca ödenir.", "Taraflar harcın tamamının birine ödetilmesini kararlaştırabilir."], sum: `Satış bedeli ${tl(b)}, toplam tapu harcı ${tl(h * 2)}.` });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <In label="Satış bedeli (TL)" inputMode="decimal" placeholder="Örn. 3500000" value={bedel} onChange={(e) => setBedel(e.target.value)} />
        <Btn>Tapu harcını hesapla</Btn>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <Result res={res} empty={{ h: "Satış bedelini girin.", steps: ["Alıcı ve satıcı ayrı ayrı binde 20 öder.", "Toplam harç satış bedelinin %4'üdür.", "Döner sermaye ücreti ayrıca alınır."], disc: "492 sayılı Harçlar Kanunu (4) sayılı tarifeye göre tahminidir." }} />
    </div>
  );
}

/* ---------------- Miras payı ---------------- */
const fr = (x) => {
  const map = { 1: "Tamamı", 0.75: "3/4", 0.5: "1/2", 0.25: "1/4", 0.125: "1/8", 0.375: "3/8" };
  return map[x] || `%${(x * 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 })}`;
};
export function MirasCalculator() {
  const [es, setEs] = useState(true);
  const [z, setZ] = useState("altsoy");
  const [n, setN] = useState("2");
  const [tereke, setTereke] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const T = num(tereke);
    const rows = [];
    const notes = [];
    const add = (k, share) => rows.push({ k, v: fr(share), s: T ? tl(T * share) : undefined });
    if (z === "altsoy") {
      const c = Math.max(1, Math.floor(num(n)) || 1);
      const esPay = es ? 0.25 : 0;
      if (es) add("Sağ kalan eş", esPay);
      const each = (1 - esPay) / c;
      for (let i = 1; i <= c; i++) add(`${i}. çocuk`, each);
      notes.push("Ölmüş bir çocuğun payı, varsa onun çocuklarına (torunlara) geçer.");
    } else if (z === "anababa") {
      const esPay = es ? 0.5 : 0;
      if (es) add("Sağ kalan eş", esPay);
      add("Anne", (1 - esPay) / 2);
      add("Baba", (1 - esPay) / 2);
      notes.push("Anne veya babadan biri ölmüşse payı kendi altsoyuna (mirasbırakanın kardeşlerine) geçer; altsoyu yoksa diğer tarafa kalır.");
    } else if (z === "buyuk") {
      const esPay = es ? 0.75 : 0;
      if (es) add("Sağ kalan eş", esPay);
      add("Büyükanne ve büyükbabalar", 1 - esPay);
      notes.push("Büyükanne ve büyükbabaların payı, anne ve baba tarafına yarı yarıya ayrılır.");
    } else {
      if (es) add("Sağ kalan eş", 1);
      else rows.push({ k: "Yasal mirasçı yok", v: "Devlet" });
    }
    notes.push("Vasiyetname, saklı paylar ve mirastan çıkarma gibi durumlar sonucu değiştirebilir.");
    rows.unshift(...(T ? [{ k: "Tereke değeri", v: tl(T) }] : []));
    setRes({ big: es && z !== "yok" ? `Eş: ${fr(z === "altsoy" ? 0.25 : z === "anababa" ? 0.5 : 0.75)}` : z === "yok" ? (es ? "Eş: Tamamı" : "Devlet") : "Paylaştırma", sub: "Yasal miras payları (TMK m.495-501)", rows, notes, sum: rows.map((r) => `${r.k}: ${r.v}`).join(", ") });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <Field legend="Sağ kalan eş var mı?"><Seg value={es} onChange={setEs} options={[[true, "Evet"], [false, "Hayır"]]} /></Field>
        <Field legend="Mirasçılar"><Chips value={z} onChange={setZ} options={[["altsoy", "Çocuklar (altsoy)"], ["anababa", "Çocuk yok · anne-baba"], ["buyuk", "Büyükanne-büyükbaba"], ["yok", "Başka mirasçı yok"]]} /></Field>
        <div className="calc__two">
          {z === "altsoy" && <In label="Çocuk sayısı" type="number" min={1} value={n} onChange={(e) => setN(e.target.value)} />}
          <In label="Tereke değeri (TL, isteğe bağlı)" inputMode="decimal" value={tereke} onChange={(e) => setTereke(e.target.value)} />
        </div>
        <Btn>Payları hesapla</Btn>
      </form>
      <Result res={res} empty={{ h: "Eşi ve mirasçıları seçin.", steps: ["Eş, çocuklarla birlikte terekenin 1/4'ünü alır.", "Anne-baba ile birlikte 1/2, büyükanne-büyükbaba ile 3/4 alır.", "Tereke değerini girerseniz tutarlar da gösterilir."], disc: "4721 sayılı Türk Medeni Kanunu'na göre yasal mirasçılık için genel bir hesaptır." }} />
    </div>
  );
}

/* ---------------- Fazla mesai ve yıllık izin ---------------- */
export function IscilikCalculator() {
  const [ucret, setUcret] = useState("");
  const [saat, setSaat] = useState("");
  const [yil, setYil] = useState("1");
  const [genc, setGenc] = useState(false);
  const [gun, setGun] = useState("");
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);
  const run = () => {
    const u = num(ucret);
    if (!u) return setErr("Lütfen brüt aylık ücreti girin.");
    setErr("");
    const y = Math.max(0, num(yil));
    let hak = y < 1 ? 0 : y <= 5 ? 14 : y < 15 ? 20 : 26;
    if (genc && y >= 1) hak = Math.max(hak, 20);
    const saatlik = u / 225;
    const fm = saatlik * 1.5 * num(saat);
    const g = gun === "" ? 0 : num(gun);
    const izin = (u / 30) * g;
    const rows = [
      { k: "Saatlik brüt ücret (aylık / 225)", v: tl(saatlik) },
      { k: `Fazla mesai (${num(saat) || 0} saat × %150)`, v: tl(fm), strong: true },
      { k: "Yıllık izin hakkı", v: hak ? `${hak} iş günü / yıl` : "Henüz doğmadı" },
      { k: `Kullanılmayan izin ücreti (${g || 0} gün)`, v: tl(izin), strong: true },
      { k: "Toplam brüt alacak", v: tl(fm + izin) },
    ];
    setRes({ big: tl(fm + izin), sub: "Fazla mesai + kullanılmayan izin (brüt)", rows, notes: ["Fazla çalışma, haftalık 45 saati aşan çalışmadır ve saat ücretinin %50 fazlasıyla ödenir.", "Kullanılmayan yıllık izin ücreti, sözleşme sona erdiğinde son ücret üzerinden ödenir.", "Tutarlar brüttür; gelir ve damga vergisi kesilir."], sum: `Brüt ücret ${tl(u)}: fazla mesai ${tl(fm)}, izin ücreti ${tl(izin)}.` });
  };
  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => { e.preventDefault(); run(); }}>
        <In label="Brüt aylık ücret (TL)" inputMode="decimal" placeholder="Örn. 40000" value={ucret} onChange={(e) => setUcret(e.target.value)} />
        <In label="Toplam fazla mesai (saat)" inputMode="decimal" placeholder="Örn. 120" value={saat} onChange={(e) => setSaat(e.target.value)} />
        <div className="calc__two">
          <In label="Kıdem (yıl)" inputMode="decimal" value={yil} onChange={(e) => setYil(e.target.value)} />
          <In label="Kullanılmayan izin (gün)" inputMode="decimal" placeholder="Örn. 14" value={gun} onChange={(e) => setGun(e.target.value)} />
        </div>
        <label className="calc__check"><input type="checkbox" checked={genc} onChange={(e) => setGenc(e.target.checked)} /> 18 yaşından küçük veya 50 yaşından büyük</label>
        <Btn>Alacakları hesapla</Btn>
        {err && <p className="calc__err" role="alert">{err}</p>}
      </form>
      <Result res={res} empty={{ h: "Ücretinizi ve çalışma bilgilerinizi girin.", steps: ["Saat ücreti: aylık brüt ücret / 225.", "Fazla mesai: saat ücreti × 1,5.", "İzin hakkı: 1-5 yıl (5 yıl dahil) 14, 5 yıldan fazla 15 yıldan az 20, 15 yıl ve üzeri 26 gün."], disc: "4857 sayılı İş Kanunu m.41 ve m.53-59'a göre tahminidir." }} />
    </div>
  );
}
