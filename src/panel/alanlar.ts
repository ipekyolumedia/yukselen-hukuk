// Paneldeki bölümler ve alanlar. Yeni bir metni panele eklemek için ilgili bölüme bir satır eklemek yeterlidir.
// k: rich = başlık (vurgulanabilir), text = tek satır, area = paragraf, legal = uzun metin, image = görsel, url/tel/mail
export type Alan = { p: string; l: string; k?: string; h?: string; req?: boolean };
export type Grup = { t: string; d?: string; f: Alan[] };
export type Bolum = { id: string; t: string; d: string; g: string; ico: string; go: string; hash?: string; list?: string; groups?: Grup[] };

const T = (k: string, l: string, kind = "text", h?: string): Alan => ({ p: "texts." + k, l, k: kind, h });
const seo = (path: string): Grup => ({ t: "Google'da görünüm", d: "Arama sonuçlarında çıkan başlık ve açıklama.", f: [{ p: `seo|${path}|title`, l: "Başlık", req: true }, { p: `seo|${path}|description`, l: "Açıklama", k: "area" }] });

export const BOLUMLER: Bolum[] = [
  { id: "gorunum", g: "Site", ico: "palette", t: "Logo, slogan ve görseller", d: "Sitenin ilk izlenimi.", go: "/", groups: [
    { t: "Marka", f: [{ p: "images.logo", l: "Logo", k: "image", req: true, h: "Zemini saydam PNG en iyi sonucu verir." }, T("brandName", "Logonun yanındaki ad"), T("brandSub", "Adın altındaki küçük yazı")] },
    { t: "Açılış ve slogan", f: [T("heroTitle", "Slogan", "rich"), T("heroLabel", "Sloganın üstündeki küçük yazı"), T("heroLede", "Sloganın altındaki açıklama", "area")] },
    { t: "Arka plan görselleri", f: [{ p: "images.hero", l: "Açılış", k: "image" }, { p: "images.calculators", l: "Hesaplama araçları", k: "image" }, { p: "images.contact", l: "İletişim ve randevu", k: "image" }, { p: "images.projectsHeader", l: "Projelerimiz başlığı", k: "image", h: "Sağdaki tanıtım yazısının arkasında, koyulaştırılmış olarak görünür." }] },
  ] },
  { id: "menu", g: "Site", ico: "menu", t: "Menü ve sayfa adları", d: "Burada değişen ad menüde, butonlarda ve sayfa başında birlikte değişir.", go: "/", groups: [
    { t: "Menü", f: [["home", "Ana sayfa"], ["services", "Hizmetler"], ["calcs", "Hesaplamalar"], ["about", "Hakkımızda"], ["team", "Ekibimiz"], ["articles", "Makaleler"], ["projects", "Projelerimiz"], ["contact", "İletişim"], ["cta", "Randevu butonu"]].map(([k, l]) => ({ p: "menu." + k, l, req: true })) },
    { t: "Bölüm etiketleri", f: [T("servicesLabel", "Hizmetler butonu ve bölümü"), T("calcsLabel", "Hesaplama bölümü"), T("articlesLabel", "Makaleler sayfası")] },
  ] },
  { id: "anasayfa", g: "Sayfalar", ico: "home", t: "Ana sayfa", d: "Ekip şeridi ve randevu bölümünün yazıları.", go: "/", groups: [
    { t: "Ekip şeridi", f: [T("teamLabel", "Küçük etiket"), T("teamTitle", "Başlık", "rich", "Boş bırakırsanız başlık gösterilmez.")] },
    { t: "Randevu bölümü", f: [T("contactLabel", "Küçük etiket"), T("contactTitle", "Başlık", "rich"), T("contactLede", "Açıklama", "area")] },
    seo("/"),
  ] },
  { id: "hakkimizda", g: "Sayfalar", ico: "info", t: "Hakkımızda", d: "Tanıtım, vizyon, misyon ve bölüm başlıkları.", go: "/hakkimizda", groups: [
    { t: "Tanıtım", f: [T("aboutTitle", "Başlık", "rich"), T("aboutLede", "Tanıtım yazısı", "area")] },
    { t: "Kartlar", f: [T("visionLabel", "1. kart etiketi"), T("aboutVision", "Vizyon", "area"), T("missionLabel", "2. kart etiketi"), T("aboutMission", "Misyon", "area"), T("founderLabel", "3. kart etiketi"), T("aboutFounder", "Kurucu adı"), T("aboutFounderSub", "Kurucu alt yazısı")] },
    { t: "Bölüm başlıkları", f: [T("principlesTitle", "İlkeler"), T("galleryLabel", "Galeri etiketi"), T("galleryTitle", "Galeri başlığı", "rich"), T("faqLabel", "Sorular etiketi"), T("faqTitle", "Sorular başlığı", "rich")] },
    seo("/hakkimizda"),
  ] },
  { id: "ekip", g: "Sayfalar", ico: "users", t: "Ekip", d: "Profil ekleyin, düzenleyin, sıralayın veya kaldırın.", go: "/ekibimiz", list: "team", groups: [{ t: "Sayfa yazıları", f: [T("teamPageTitle", "Başlık", "rich"), T("teamPageLede", "Açıklama", "area")] }, seo("/ekibimiz")] },
  { id: "projeler", g: "Sayfalar", ico: "book", t: "Projeler ve kitaplar", d: "Kitaplar, plaketler ve ekleyeceğiniz diğer projeler.", go: "/projelerimiz", list: "projects", groups: [
    { t: "Sayfa yazıları", f: [{ p: "menu.projects", l: "Sayfanın adı", req: true, h: "Menüde ve butonlarda da değişir." }, T("projectsTitle", "Başlık", "rich"), T("projectsLede", "Tanıtım yazısı", "area"), { p: "images.projectsHeader", l: "Tanıtım yazısının arka planı", k: "image" }] },
    { t: "Yazılar bölümü", f: [T("writesLabel", "Küçük etiket"), T("writesTitle", "Başlık", "rich"), T("writesText", "Açıklama", "area")] },
    seo("/projelerimiz"),
  ] },
  { id: "makaleler", g: "Sayfalar", ico: "pen", t: "Makaleler", d: "Yeni yazı ekleyin veya mevcutları düzenleyin.", go: "/makaleler", list: "articles", groups: [{ t: "Sayfa yazıları", f: [T("articlesLabel", "Küçük etiket"), T("articlesTitle", "Başlık", "rich"), T("articlesLede", "Açıklama", "area")] }, seo("/makaleler")] },
  { id: "hizmetler", g: "Sayfalar", ico: "scale", t: "Hizmetler", d: "Faaliyet alanları ve alt başlıkları.", go: "/", hash: "hizmetler", list: "services" },
  { id: "galeri", g: "Sayfalar", ico: "image", t: "Ofis galerisi", d: "Hakkımızda sayfasındaki fotoğraflar. İlk fotoğraf büyük görünür.", go: "/hakkimizda", hash: "ofisimizden-kareler", list: "gallery" },
  { id: "ilkeler", g: "Sayfalar", ico: "check", t: "Çalışma ilkeleri", d: "Hakkımızda sayfasındaki ilkeler.", go: "/hakkimizda", list: "principles" },
  { id: "sss", g: "Sayfalar", ico: "help", t: "Sık sorulan sorular", d: "Soru ekleyin, düzenleyin veya kaldırın.", go: "/hakkimizda", list: "faq" },
  { id: "iletisim", g: "Ayarlar", ico: "phone", t: "İletişim bilgileri", d: "Telefon, adres, saatler ve dış bağlantılar.", go: "/iletisim", groups: [
    { t: "Bilgiler", f: [{ p: "contact.phone", l: "Telefon", k: "tel", req: true }, { p: "contact.whatsapp", l: "WhatsApp numarası", k: "wa", req: true, h: "90 ile başlayın, boşluk bırakmayın. Örnek: 905551112233" }, { p: "contact.email", l: "E-posta", k: "mail", req: true }, { p: "contact.address", l: "Adres", k: "area", req: true }, { p: "contact.hours", l: "Çalışma saatleri" }, { p: "contact.maps", l: "Google Haritalar bağlantısı", k: "url", req: true }] },
    { t: "Dış bağlantılar", d: "Boş bıraktığınız bağlantı sitede gösterilmez.", f: [{ p: "links.facebook", l: "Facebook", k: "url" }, { p: "links.fikir", l: "Fikir Coğrafyası", k: "url" }, { p: "links.dibace", l: "dibace.net", k: "url" }] },
    { t: "İletişim sayfası", f: [T("contactPageTitle", "Başlık", "rich"), T("contactPageLede", "Açıklama", "area"), T("formLabel", "Form etiketi"), T("formNote", "Formun altındaki not", "area")] },
    { t: "Sayfa altı", f: [T("footerSub", "Adın altındaki yazı"), T("footerAbout", "Kısa tanıtım", "area"), T("copyright", "Telif satırındaki ad")] },
    seo("/iletisim"),
  ] },
  { id: "hesaplama", g: "Ayarlar", ico: "calc", t: "Hesaplama araçları", d: "Araçları açın, kapatın ve sıralayın.", go: "/", hash: "hesaplama", list: "calcs", groups: [{ t: "Uyarı", f: [T("calcDisclaimer", "Araçların altındaki uyarı", "area")] }] },
  { id: "politikalar", g: "Ayarlar", ico: "shield", t: "Politikalar ve uyarılar", d: "KVKK, açık rıza, çerez metinleri ve yasal uyarılar.", go: "/kvkk-aydinlatma-metni", groups: [
    { t: "KVKK Aydınlatma Metni", f: [T("kvkkTitle", "Başlık"), T("kvkkText", "Metin", "legal")] },
    { t: "Açık Rıza Metni", f: [T("rizaTitle", "Başlık"), T("rizaText", "Metin", "legal")] },
    { t: "Çerez Politikası", f: [T("cookiePolicyTitle", "Başlık"), T("cookiePolicy", "Metin", "legal")] },
    { t: "Çerez bildirimi", f: [T("cookieTitle", "Başlık"), T("cookieText", "Metin", "area")] },
    { t: "Form onay kutuları", d: "*Yıldız* içindeki kısım ilgili metnin bağlantısı olur.", f: [T("kvkkCheck", "KVKK kutusu", "area"), T("rizaCheck", "Açık rıza kutusu", "area")] },
    { t: "Uyarılar", f: [T("footerDisclaimer", "Sayfa altı uyarısı", "area"), T("calcDisclaimer", "Hesaplama uyarısı", "area")] },
  ] },
];

export const LISTELER: Record<string, { one: string; name: string; sub?: string; img?: string; f: Alan[]; blank: () => any }> = {
  team: { one: "Kişi", name: "name", sub: "title", img: "photo", f: [{ p: "photo", l: "Fotoğraf", k: "image", h: "Boşsa adın baş harfleri gösterilir." }, { p: "name", l: "Ad soyad", req: true }, { p: "title", l: "Unvan" }, { p: "bio", l: "Özgeçmiş", k: "legal", h: "Paragrafları boş satırla ayırın." }], blank: () => ({ name: "", title: "", photo: "", bio: "" }) },
  projects: { one: "Alt başlık", name: "title", sub: "desc", f: [{ p: "title", l: "Alt başlık", req: true, h: "Örnek: Kitaplarımız, Plaketler, Söyleşiler" }, { p: "desc", l: "Kısa açıklama", k: "area" }, { p: "style", l: "Görünüm", k: "style" }], blank: () => ({ title: "", desc: "", style: "card", items: [] }) },
  items: { one: "Proje", name: "title", sub: "info", img: "image", f: [{ p: "image", l: "Kapak veya görsel", k: "image" }, { p: "title", l: "Ad", req: true }, { p: "info", l: "Bilgi satırı", h: "Örnek: Armoni Yayıncılık · 2023 · 184 sayfa" }, { p: "desc", l: "Açıklama", k: "area" }, { p: "link", l: "Bağlantı", k: "url", h: "Boş bırakılabilir." }], blank: () => ({ title: "", info: "", desc: "", link: "", image: "" }) },
  articles: { one: "Makale", name: "title", sub: "category", img: "image", f: [{ p: "title", l: "Başlık", req: true }, { p: "category", l: "Kategori" }, { p: "date", l: "Tarih", k: "date", req: true }, { p: "image", l: "Görsel", k: "image" }, { p: "summary", l: "Özet", k: "area" }, { p: "body", l: "Yazı", k: "legal" }], blank: () => ({ title: "", category: "", date: new Date().toLocaleDateString("sv"), image: "", summary: "", body: "" }) },
  services: { one: "Hizmet", name: "title", sub: "short", f: [{ p: "title", l: "Hizmet adı", req: true }, { p: "short", l: "Kısa açıklama", k: "area" }], blank: () => ({ no: "", title: "", short: "", items: [] }) },
  sitems: { one: "Alt hizmet", name: "t", f: [{ p: "t", l: "Başlık", req: true }, { p: "d", l: "Açıklama", k: "area" }], blank: () => ({ t: "", d: "" }) },
  gallery: { one: "Fotoğraf", name: "caption", img: "image", f: [{ p: "image", l: "Fotoğraf", k: "image", req: true }, { p: "caption", l: "Fotoğraf yazısı", h: "Boş bırakılabilir." }], blank: () => ({ image: "", caption: "" }) },
  principles: { one: "İlke", name: "t", sub: "d", f: [{ p: "t", l: "Başlık", req: true }, { p: "d", l: "Açıklama", k: "area" }], blank: () => ({ t: "", d: "" }) },
  faq: { one: "Soru", name: "q", sub: "a", f: [{ p: "q", l: "Soru", req: true }, { p: "a", l: "Cevap", k: "area" }], blank: () => ({ q: "", a: "" }) },
};

// "seo|/yol|title" ve "texts.x" biçimindeki yolları diziye çevirir.
export const yol = (p: string) => (p.includes("|") ? p.split("|") : p.split("."));

export const slug = (s: string) => s.toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" } as any)[c]).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

export function hata(a: Alan, v: any): string {
  const s = String(v ?? "").trim();
  if (!s) return a.req ? (a.k === "image" ? "Görsel ekleyin." : "Bu alan boş bırakılamaz.") : "";
  if (a.k === "url" && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(s)) return "Bağlantı https:// ile başlamalı.";
  if (a.k === "mail" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return "Geçerli bir e-posta yazın.";
  if (a.k === "wa" && !/^90\d{10}$/.test(s)) return "90 ile başlayan 12 rakam yazın.";
  if (a.k === "tel" && !/^(90|0)?\d{10}$/.test(s.replace(/\D/g, ""))) return "Telefon numarası eksik veya hatalı.";
  return "";
}

export type Sorun = { b: string; p: string; m: string };
export function sorunlar(c: any): Sorun[] {
  const out: Sorun[] = [];
  const get = (o: any, p: string) => yol(p).reduce((x, k) => x?.[k], o);
  const list = (b: string, key: string, arr: any[], base: string) => arr.forEach((it, i) => {
    for (const a of LISTELER[key].f) { const m = hata(a, it[a.p]); if (m) out.push({ b, p: `${base}.${i}.${a.p}`, m: `${it[LISTELER[key].name] || LISTELER[key].one}: ${a.l}. ${m}` }); }
    if (it.items) list(b, key === "services" ? "sitems" : "items", it.items, `${base}.${i}.items`);
  });
  for (const b of BOLUMLER) {
    for (const g of b.groups || []) for (const a of g.f) { const m = hata(a, get(c, a.p)); if (m && !out.some((x) => x.p === a.p)) out.push({ b: b.id, p: a.p, m: `${a.l}. ${m}` }); }
    if (b.list && b.list !== "calcs") list(b.id, b.list, c[b.list], b.list);
  }
  if (!c.services.length) out.push({ b: "hizmetler", p: "services", m: "En az bir hizmet bulunmalı." });
  for (const s of c.services) if (!s.items.length) out.push({ b: "hizmetler", p: "services", m: `${s.title || "Hizmet"}: en az bir alt hizmet ekleyin.` });
  return out;
}

export type Fark = { b: string; bt: string; m: string };
export function farklar(a: any, b: any): Fark[] {
  const out: Fark[] = [], seen = new Set<string>();
  const J = JSON.stringify, get = (o: any, p: string) => yol(p).reduce((x, k) => x?.[k], o);
  for (const s of BOLUMLER) {
    for (const g of s.groups || []) for (const f of g.f) {
      if (seen.has(f.p) || J(get(a, f.p) ?? "") === J(get(b, f.p) ?? "")) continue;
      seen.add(f.p); out.push({ b: s.id, bt: s.t, m: `${g.t}: ${f.l}` });
    }
    if (!s.list) continue;
    const A: any[] = a[s.list] || [], B: any[] = b[s.list] || [];
    const nm = (x: any) => x[LISTELER[s.list!]?.name] || LISTELER[s.list!]?.one || "Araç";
    const before = out.length;
    for (const y of B) { const x = A.find((z) => z.id === y.id); if (!x) out.push({ b: s.id, bt: s.t, m: `Eklendi: ${nm(y)}` }); else if (J(x) !== J(y)) out.push({ b: s.id, bt: s.t, m: `Değişti: ${s.list === "calcs" ? "açık/kapalı durumu" : nm(y)}` }); }
    for (const x of A) if (!B.some((z) => z.id === x.id)) out.push({ b: s.id, bt: s.t, m: `Kaldırıldı: ${nm(x)}` });
    if (out.length === before && J(A) !== J(B)) out.push({ b: s.id, bt: s.t, m: "Sıralama değişti" });
  }
  return out;
}
