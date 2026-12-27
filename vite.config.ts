import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import ICERIK from "./src/site/icerik.json";

const SITE = "https://ipekyolumedia.github.io/yukselen-hukuk";
const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));
const out = path("./web-dist");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Her sayfa için kendi başlığıyla ayrı bir HTML dosyası yazar; böylece adresler doğrudan açılır (404 yönlendirmesi gerekmez).
function writePages() {
  const html = readFileSync(out + "/index.html", "utf8");
  const pages: Record<string, { title: string; description: string }> = { ...ICERIK.seo };
  for (const a of ICERIK.articles) pages["/makaleler/" + a.id] = { title: a.title + " | Yükselen Hukuk & Arabuluculuk", description: a.summary };
  const render = (p: string, s: { title: string; description: string }) => {
    const d = s.description || ICERIK.seo["/"].description;
    return html
      .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(s.title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(d))
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(s.title))
      .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(d))
      .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + SITE + p);
  };
  for (const [p, s] of Object.entries(pages)) {
    const files = p === "/" ? ["/index.html"] : p === "/makaleler" ? [p + ".html", p + "/index.html"] : [p + ".html"];
    for (const f of files) {
      mkdirSync(dirname(out + f), { recursive: true });
      writeFileSync(out + f, render(p, s));
    }
  }
  // Bilinmeyen adresler: uygulama "Sayfa bulunamadı" ekranını gösterir.
  writeFileSync(out + "/404.html", html.replace(/\s*<link rel="canonical"[^>]*>/, ""));
  // Yönetim sayfası arama sonuçlarında çıkmasın; site haritasına da girmez.
  writeFileSync(out + "/yonetim.html", html.replace(/\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />'));
  // Panel, yayının tamamlandığını bu dosyadan anlar.
  writeFileSync(out + "/surum.json", JSON.stringify({ surum: process.env.GITHUB_SHA || "yerel" }));
  writeFileSync(out + "/.nojekyll", "");
  writeFileSync(out + "/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
}

export default defineConfig({
  root: "web",
  base: "/yukselen-hukuk/",
  publicDir: path("./public"),
  resolve: { alias: { "@": path("./src") } },
  build: { outDir: out, emptyOutDir: true },
  plugins: [
    tanstackRouter({
      target: "react",
      routesDirectory: path("./web/routes"),
      generatedRouteTree: path("./web/routeTree.gen.ts"),
      autoCodeSplitting: true,
    }),
    react(),
    { name: "sayfalar", apply: "build", closeBundle: writePages },
  ],
});
