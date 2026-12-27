// @ts-nocheck
import { createRootRoute, HeadContent, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: Root,
  notFoundComponent: () => (
    <div className="acy acy-404" style={{ minHeight: "100vh" }}>
      <span className="acy-mono">[ 404 ]</span>
      <h1>Sayfa bulunamadı</h1>
      <p>Aradığınız sayfa taşınmış veya kaldırılmış olabilir.</p>
      <Link to="/" className="cta-band">Ana sayfaya dön</Link>
    </div>
  ),
});

function Root() {
  return (
    <>
      <HeadContent />
      <Outlet />
    </>
  );
}
