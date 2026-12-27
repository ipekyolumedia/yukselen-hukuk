// @ts-nocheck
// Hesaplama araçlarının listesi (açma/kapama ve sıralama: icerik.json → calcs).
export const CALC_META = [
  { id: "infaz", t: "İnfaz hesaplama" },
  { id: "kidem", t: "Kıdem ve ihbar" },
  { id: "arabuluculuk", t: "Arabuluculuk ücreti" },
  { id: "kira", t: "Kira artışı" },
  { id: "faiz", t: "Faiz hesaplama" },
  { id: "vekalet", t: "Vekâlet ücreti" },
  { id: "harc", t: "Dava harcı" },
  { id: "tapu", t: "Tapu harcı" },
  { id: "miras", t: "Miras payı" },
  { id: "iscilik", t: "Fazla mesai ve izin" },
];

// Kaydedilmiş sıra + açık/kapalı bilgisini, listede olmayan yeni araçları da ekleyerek döndürür.
export function calcConfig(saved) {
  const list = Array.isArray(saved) ? saved.filter((c) => CALC_META.some((m) => m.id === c.id)) : [];
  for (const m of CALC_META) if (!list.some((c) => c.id === m.id)) list.push({ id: m.id, on: true });
  return list.map((c) => ({ id: c.id, on: c.on !== false }));
}
export const enabledCalcs = (saved) => calcConfig(saved).filter((c) => c.on).map((c) => c.id);
