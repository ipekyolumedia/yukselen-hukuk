// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/acy/Chrome";
import { fmtDate, rich, seoHead, useSite, useTexts, u, asset } from "@/lib/site";
import { IconArrowUR } from "@/components/acy/icons";

export const Route = createFileRoute("/makaleler/")({
  head: seoHead("/makaleler"),
  component: Makaleler,
});

function Makaleler() {
  const { articles = [] } = useSite();
  const tx = useTexts();
  const cats = [...new Set(articles.map((a) => a.category || "Genel"))];
  const [cat, setCat] = useState("Tümü");
  const list = articles.filter((a) => cat === "Tümü" || (a.category || "Genel") === cat);
  return (
    <PageShell active="makaleler">
      <section className="phead">
        <div className="acy-wrap phead__grid">
          <div>
            <span className="acy-mono">[ Makalelerimiz ]</span>
            <h1>{rich(tx.articlesTitle)}</h1>
          </div>
          <p>{tx.articlesLede}</p>
        </div>
      </section>
      <section className="arts2">
        <div className="acy-wrap">
          <div className="arts2__cats" role="tablist">
            {["Tümü", ...cats].map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          {list.length === 0 ? (
            <p className="empty">Bu kategoride henüz makale yok.</p>
          ) : (
            <div className="arts2__grid">
              {list.map((a) => (
                <a key={a.id} className="acard" href={u(`/makaleler/${a.id}`)}>
                  {a.image && <img src={asset(a.image)} alt="" loading="lazy" />}
                  <span className="acy-mono">[ {a.category || "Genel"} · {fmtDate(a.date)} ]</span>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                  <span className="acard__go">Devamını oku <IconArrowUR size={14} /></span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
