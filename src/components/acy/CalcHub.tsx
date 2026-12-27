// @ts-nocheck
import { useEffect, useState } from "react";
import { useSite, useTexts } from "../../lib/site";
import { enabledCalcs } from "../../site/calcs";
import { InfazCalculator } from "./InfazCalculator";
import { KidemCalculator } from "./KidemCalculator";
import { ArabuluculukCalculator } from "./ArabuluculukCalculator";
import { FaizCalculator, HarcCalculator, IscilikCalculator, KiraCalculator, MirasCalculator, TapuCalculator, VekaletCalculator } from "./MoreCalcs";

export const CALC_TABS = [
  { id: "infaz", t: "İnfaz hesaplama", s: "Tahliye ve denetimli serbestlik", d: "Kesinleşen ceza, suç tarihi ve suç türüne göre denetimli serbestlik, açık cezaevi, koşullu salıverilme ve tahliye tarihlerini tahmini olarak hesaplayın.", C: InfazCalculator },
  { id: "kidem", t: "Kıdem ve ihbar", s: "2026 tavanıyla brüt ve net", d: "Çalışma süreniz ve brüt ücretinize göre kıdem ve ihbar tazminatınızı, vergi kesintileriyle birlikte tahmini olarak görün.", C: KidemCalculator },
  { id: "arabuluculuk", t: "Arabuluculuk ücreti", s: "2026 asgari ücret tarifesi", d: "Uyuşmazlık türü, taraf sayısı ve sonuca göre arabuluculuk ücretini ve Bakanlık tarafından karşılanan kısmı hesaplayın.", C: ArabuluculukCalculator },
  { id: "kira", t: "Kira artışı", s: "TÜFE 12 aylık ortalama", d: "Mevcut kira bedeli ve yenileme ayının yasal oranına göre yeni kira bedelini hesaplayın.", C: KiraCalculator },
  { id: "faiz", t: "Faiz hesaplama", s: "Yasal ve ticari faiz", d: "Ana para ve tarih aralığına göre yasal faizi dönem dönem, ticari (avans) veya sözleşme faizini tek oranla hesaplayın.", C: FaizCalculator },
  { id: "vekalet", t: "Vekâlet ücreti", s: "AAÜT 2026 dilimleri", d: "Dava veya takip değerine göre Avukatlık Asgari Ücret Tarifesi'ndeki asgari vekâlet ücretini hesaplayın.", C: VekaletCalculator },
  { id: "harc", t: "Dava harcı", s: "Başvurma ve peşin harç", d: "Mahkeme ve dava değerine göre dava açılırken ödenecek başvurma ve peşin karar harcını hesaplayın.", C: HarcCalculator },
  { id: "tapu", t: "Tapu harcı", s: "Alıcı ve satıcı payı", d: "Taşınmaz satışında alıcı ve satıcının ödeyeceği tapu harcını hesaplayın.", C: TapuCalculator },
  { id: "miras", t: "Miras payı", s: "Yasal mirasçı payları", d: "Sağ kalan eş ve mirasçı zümresine göre yasal miras paylarını ve tutarlarını görün.", C: MirasCalculator },
  { id: "iscilik", t: "Fazla mesai ve izin", s: "İşçilik alacakları", d: "Brüt ücretinize göre fazla mesai ücretini, yıllık izin hakkınızı ve kullanılmayan izin ücretini hesaplayın.", C: IscilikCalculator },
];

export function CalcHub() {
  const site = useSite();
  const tx = useTexts();
  const order = enabledCalcs(site.calcs);
  const TABS = order.map((id) => CALC_TABS.find((x) => x.id === id)).filter(Boolean);
  const [sel, setTab] = useState(TABS[0]?.id);
  const tab = TABS.some((x) => x.id === sel) ? sel : TABS[0]?.id;
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.replace("#", "");
      if (TABS.some((x) => x.id === h)) setTab(h);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [order.join(",")]);
  if (!TABS.length) return null;
  const i = TABS.findIndex((x) => x.id === tab);
  const cur = TABS[i];
  const C = cur.C;
  return (
    <>
      <div className="infaz__head">
        <div>
          <span className="acy-mono">[ Hesaplama araçları · {String(i + 1).padStart(2, "0")}/{String(TABS.length).padStart(2, "0")} ]</span>
          <h2>{cur.t}</h2>
        </div>
        <p>{cur.d}</p>
      </div>
      <div className="ctabs" role="tablist" aria-label="Hesaplama araçları">
        {TABS.map((x, k) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? "on" : ""} onClick={() => setTab(x.id)}>
            <span className="ctabs__no">{String(k + 1).padStart(2, "0")}</span>
            <span className="ctabs__t"><b>{x.t}</b><small>{x.s}</small></span>
          </button>
        ))}
      </div>
      <div role="tabpanel"><C /></div>
      {tx.calcDisclaimer && <p className="calc__warn" role="note">{tx.calcDisclaimer}</p>}
    </>
  );
}
