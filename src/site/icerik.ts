import data from "./icerik.json";

// Sitenin tüm içeriği icerik.json dosyasındadır ve yönetim panelinden (/yonetim) değiştirilir.
// Panelin canlı önizlemesi, kaydedilmemiş taslağı setIcerik ile sayfaya uygular.
export type Icerik = typeof data;
export let ICERIK: Icerik = data;

const listeners = new Set<() => void>();
export const onIcerik = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
export const getIcerik = () => ICERIK;
export function setIcerik(next: Icerik) { ICERIK = next; listeners.forEach((fn) => fn()); }
