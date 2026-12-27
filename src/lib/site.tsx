// @ts-nocheck
import { Fragment, useSyncExternalStore } from "react";
import { getIcerik, ICERIK, onIcerik } from "../site/icerik";

// Tüm içerik src/site/icerik.json dosyasından gelir; site hiçbir sunucuya istek göndermez.
export const useSite = () => useSyncExternalStore(onIcerik, getIcerik);
export const useTexts = () => useSite().texts;

// Site GitHub Pages'te alt klasörde (BASE_URL) çalışır; bağlantı ve görsel yolları buna göre kurulur.
const BASE = String(import.meta.env.BASE_URL || "/").replace(/\/$/, "");
export const u = (path = "/") => BASE + (path.startsWith("/") ? path : "/" + path);
export const asset = (p) => /^data:image\//.test(p) ? p : u("/" + String(p).replace(/^\/+/, ""));

// Köşeli parantezli küçük etiket; boş bırakılırsa gösterilmez.
export const Mono = ({ t, light, children }) => (t ? <span className={`acy-mono${light ? " acy-mono--light" : ""}`}>[ {t}{children} ]</span> : null);

export const seoHead = (path) => () => {
  const s = ICERIK.seo[path];
  return { meta: [{ title: s.title }, ...(s.description ? [{ name: "description", content: s.description }] : [])] };
};

export function splitAddress(a) {
  const s = String(a || "");
  const i = s.indexOf(",");
  if (i < 0) return [s, ""];
  return [s.slice(0, i).trim(), s.slice(i + 1).trim().replace(/\s*\/\s*ANKARA$/i, "")];
}

export function initials(name) {
  return String(name || "")
    .replace(/^(Av\.|Arb\.|Dr\.|Prof\.|Doç\.)\s*/gi, "")
    .replace(/(Av\.|Arb\.)\s*/g, "")
    .split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

export function fmtDate(d) {
  if (!d) return "";
  const t = new Date(d + "T00:00:00");
  if (isNaN(t.getTime())) return d;
  return t.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
}

export function paragraphs(body) {
  return String(body || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

// Başlık yazımı: yeni satır = alt satır, *kelime* = vurgulu (altın, italik).
export function rich(text) {
  return String(text || "").split("\n").map((line, i, all) => (
    <Fragment key={i}>
      {line.split(/\*([^*]+)\*/).map((part, j) => (j % 2 ? <em key={j}>{part}</em> : part))}
      {i < all.length - 1 && <br />}
    </Fragment>
  ));
}
