import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { setIcerik } from "@/site/icerik";
import "@/fonts.css";
import "@/acy.css";

// Başlık ve açıklama sayfa HTML'inde hazır gelir; gezinirken React güncelleyebilsin diye ilk kopyalar kaldırılır.
document.querySelectorAll('title, meta[name="description"]').forEach((el) => el.remove());

// Yönetim panelinin canlı önizlemesi: yalnızca aynı adresteki panelden gelen taslağı uygular.
if (window.parent !== window && new URLSearchParams(location.search).has("onizleme")) {
  (window as any).__yhPreview = true;
  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin || e.source !== window.parent) return;
    if (e.data?.type === "yh-icerik") setIcerik(e.data.icerik);
    if (e.data?.type === "yh-git") router.navigate({ to: e.data.path, hash: e.data.hash }).then(() => e.data.hash
      ? setTimeout(() => document.getElementById(e.data.hash)?.scrollIntoView({ block: "start" }), 150)
      : window.scrollTo(0, 0));
  });
  window.parent.postMessage({ type: "yh-hazir" }, location.origin);
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

const router = createRouter({
  routeTree,
  basepath: BASE,
  scrollRestoration: true,
  defaultPreloadStaleTime: 0,
  defaultPendingMs: 400,
  defaultPendingComponent: () => (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f3f0ea", color: "#111a26", fontFamily: "Inter, sans-serif" }}>Yükleniyor…</div>
  ),
  defaultErrorComponent: () => (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f3f0ea", color: "#111a26", fontFamily: "Inter, sans-serif", textAlign: "center", padding: 20 }}>
      <div><h1>Sayfa şu an yüklenemedi</h1><p>Lütfen bağlantınızı kontrol edip sayfayı yenileyin.</p><button onClick={() => window.location.reload()} style={{ padding: "12px 18px", borderRadius: 12, border: 0, background: "#1b2a3f", color: "#ebe2cc", fontWeight: 600 }}>Yenile</button></div>
    </div>
  ),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Site içi bağlantıları sayfa yenilemeden aç (aynı sekme, sol tık, site adresi altında).
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as HTMLElement | null)?.closest?.("a");
  if (!a || a.target || a.hasAttribute("download")) return;
  const href = a.getAttribute("href") || "";
  if (!href.startsWith(BASE + "/") && href !== BASE) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin) return;
  e.preventDefault();
  const path = url.pathname.slice(BASE.length) || "/";
  if (path === location.pathname.slice(BASE.length) && url.hash) {
    history.pushState(null, "", url.pathname + url.search + url.hash);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  router.navigate({ to: path, hash: url.hash ? url.hash.slice(1) : undefined }).then(() => {
    if (url.hash) setTimeout(() => {
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    else window.scrollTo(0, 0);
  });
});

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
