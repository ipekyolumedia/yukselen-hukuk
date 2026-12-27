// Panelin GitHub bağlantısı. Kaydetme = depoya tek commit; siteyi GitHub Actions yeniden yayınlar.
// Erişim anahtarı yalnızca bellekte tutulur, koda veya depoya yazılmaz.
const REPO = "https://api.github.com/repos/ipekyolumedia/yukselen-hukuk";
const FILE = "src/site/icerik.json";
const BRANCH = "main";

export class ApiError extends Error {
  status: number;
  constructor(status: number, msg: string) { super(msg); this.status = status; }
}

async function call(token: string, path: string, init: { method?: string; body?: unknown } = {}) {
  let r: Response;
  try {
    r = await fetch(REPO + path, {
      method: init.method || "GET",
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      body: init.body ? JSON.stringify(init.body) : undefined,
    });
  } catch {
    throw new ApiError(0, "İnternet bağlantısı kurulamadı. Değişiklikleriniz bu cihazda duruyor, biraz sonra tekrar deneyin.");
  }
  if (r.ok) return r.json();
  if (r.status === 401) throw new ApiError(401, "Erişim anahtarı geçersiz veya süresi dolmuş. Hesap bölümünden yeni anahtar girin.");
  if (r.status === 403 || r.status === 404) throw new ApiError(r.status, "Bu anahtarın siteyi düzenleme izni yok. İpekyolu Media'dan yeni anahtar isteyin.");
  if (r.status === 409 || r.status === 422) throw new ApiError(409, "Site bu sırada başka bir yerden güncellendi. Tekrar deneyin.");
  throw new ApiError(r.status, "GitHub şu an yanıt vermiyor. Biraz sonra tekrar deneyin.");
}

const fromB64 = (b: string) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

export async function readContent(token: string, ref = BRANCH) {
  const j = await call(token, `/contents/${FILE}?ref=${encodeURIComponent(ref)}`);
  return { content: JSON.parse(fromB64(j.content)), sha: j.sha as string };
}

// Yazma iznini, siteyi değiştirmeyen boş bir kayıtla sınar.
export const checkWrite = (token: string) => call(token, "/git/blobs", { method: "POST", body: { content: "", encoding: "utf-8" } });

export async function history(token: string) {
  const l = await call(token, `/commits?path=${FILE}&sha=${BRANCH}&per_page=20`);
  return l.map((c: any) => ({ sha: c.sha as string, date: c.commit.author.date as string, msg: String(c.commit.message).split("\n")[0], by: c.commit.author.name as string }));
}

export async function publish(token: string, content: unknown, message: string, baseSha: string) {
  const live = await call(token, `/contents/${FILE}?ref=${BRANCH}`);
  if (live.sha !== baseSha) throw new ApiError(412, "Site, siz düzenlerken başka bir yerden güncellenmiş.");
  const head = await call(token, `/git/ref/heads/${BRANCH}`);
  const parent = await call(token, `/git/commits/${head.object.sha}`);

  // Yeni yüklenen görseller (data:) dosyaya çevrilir, içerikte yolları yazılır.
  const images = new Map<string, string>();
  const tree: any[] = [];
  const walk = async (v: any): Promise<any> => {
    if (typeof v === "string") {
      const m = v.match(/^data:image\/(webp|png|jpeg);base64,(.+)$/);
      if (!m) return v;
      if (!images.has(v)) {
        const blob = await call(token, "/git/blobs", { method: "POST", body: { content: m[2], encoding: "base64" } });
        const path = `assets/yukleme/${blob.sha.slice(0, 12)}.${m[1] === "jpeg" ? "jpg" : m[1]}`;
        images.set(v, path);
        tree.push({ path: "public/" + path, mode: "100644", type: "blob", sha: blob.sha });
      }
      return images.get(v);
    }
    if (Array.isArray(v)) { const a = []; for (const x of v) a.push(await walk(x)); return a; }
    if (v && typeof v === "object") { const o: any = {}; for (const k of Object.keys(v)) o[k] = await walk(v[k]); return o; }
    return v;
  };
  const next = await walk(content);
  const file = await call(token, "/git/blobs", { method: "POST", body: { content: JSON.stringify(next, null, 2) + "\n", encoding: "utf-8" } });
  tree.push({ path: FILE, mode: "100644", type: "blob", sha: file.sha });
  const t = await call(token, "/git/trees", { method: "POST", body: { base_tree: parent.tree.sha, tree } });
  const c = await call(token, "/git/commits", { method: "POST", body: { message, tree: t.sha, parents: [head.object.sha], author: { name: "Site yönetimi", email: "ipekyolumedia@users.noreply.github.com" } } });
  await call(token, `/git/refs/heads/${BRANCH}`, { method: "PATCH", body: { sha: c.sha, force: false } });
  return { commit: c.sha as string, sha: file.sha as string, content: next, images: Object.fromEntries([...images].map(([d, p]) => [p, d])) };
}
