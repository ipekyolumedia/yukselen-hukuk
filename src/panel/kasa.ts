// Cihazdaki kayıtlar: şifreyle kilitlenmiş erişim anahtarı (localStorage) ve taslak (IndexedDB).
const KEY = "yh_yonetim";
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u));
const un = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function derive(pass: string, salt: Uint8Array) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", iterations: 600_000, salt: salt as BufferSource }, k, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

export type Account = { name: string; salt: string; iv: string; data: string };
export function account(): Account | null {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}
export async function saveAccount(name: string, pass: string, token: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await derive(pass, salt), new TextEncoder().encode(token));
  localStorage.setItem(KEY, JSON.stringify({ name, salt: b64(salt), iv: b64(iv), data: b64(new Uint8Array(data)) }));
}
export function renameAccount(name: string) {
  const a = account();
  if (a) localStorage.setItem(KEY, JSON.stringify({ ...a, name }));
}
// Şifre yanlışsa hata verir.
export async function unlock(pass: string) {
  const a = account()!;
  const d = await crypto.subtle.decrypt({ name: "AES-GCM", iv: un(a.iv) }, await derive(pass, un(a.salt)), un(a.data));
  return new TextDecoder().decode(d);
}
export const removeAccount = () => localStorage.removeItem(KEY);

function db(): Promise<IDBDatabase> {
  return new Promise((ok, no) => {
    const r = indexedDB.open("yh_yonetim", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("k");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}
async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await db();
  return new Promise((ok, no) => {
    const r = fn(d.transaction("k", mode).objectStore("k"));
    r.onsuccess = () => { ok(r.result); d.close(); };
    r.onerror = () => { no(r.error); d.close(); };
  });
}
export const loadDraft = () => tx<any>("readonly", (s) => s.get("taslak")).catch(() => null);
export const saveDraft = (v: unknown) => tx("readwrite", (s) => s.put(v, "taslak"));
export const clearDraft = () => tx("readwrite", (s) => s.delete("taslak")).catch(() => null);
