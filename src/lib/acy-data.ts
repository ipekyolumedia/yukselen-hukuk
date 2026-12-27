import { ICERIK, onIcerik } from "../site/icerik";

function telOf(phone: string) {
  const d = phone.replace(/\D/g, "");
  return `tel:+${d.startsWith("90") ? d : "90" + d.replace(/^0/, "")}`;
}

const contactOf = () => ({ ...ICERIK.contact, waNumber: ICERIK.contact.whatsapp, tel: telOf(ICERIK.contact.phone) });
export let CONTACT = contactOf();
onIcerik(() => { CONTACT = contactOf(); SERVICES = ICERIK.services; });

export function wa(text: string) {
  return `https://wa.me/${CONTACT.waNumber}?text=${encodeURIComponent(text)}`;
}

export const RANDEVU_TEXT = "Merhaba, Yükselen Hukuk & Arabuluculuk ile görüşmek için randevu almak istiyorum.";

export type ServiceItem = { t: string; d: string };
export type Service = { id: string; no: string; title: string; short: string; items: ServiceItem[] };

export let SERVICES: Service[] = ICERIK.services;
