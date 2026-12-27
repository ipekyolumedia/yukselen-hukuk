// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/acy/Chrome";
import { RANDEVU_TEXT, wa } from "@/lib/acy-data";
import { fmtDate, paragraphs, useSite, u, asset } from "@/lib/site";
import { ICERIK } from "@/site/icerik";
import { IconArrow, IconWhatsApp } from "@/components/acy/icons";

export const Route = createFileRoute("/makaleler/$id")({
  head: ({ params }) => {
    const a = ICERIK.articles.find((x) => x.id === params.id);
    return { meta: [{ title: `${a?.title || "Makale"} | Yükselen Hukuk & Arabuluculuk` }, ...(a ? [{ name: "description", content: a.summary }] : [])] };
  },
  component: Makale,
});

function Makale() {
  const { id } = Route.useParams();
  const { articles = [] } = useSite();
  const a = articles.find((x) => x.id === id);
  const others = articles.filter((x) => x.id !== id).slice(0, 3);
  return (
    <PageShell active="makaleler">
      <section className="art">
        <div className="acy-wrap art__wrap">
          <a className="art__back" href={u("/makaleler")}><IconArrow size={15} className="flip" /> Tüm makaleler</a>
          {!a ? (
            <>
              <h1>Makale bulunamadı</h1>
              <p>Aradığınız yazı kaldırılmış veya taşınmış olabilir.</p>
            </>
          ) : (
            <article>
              <span className="acy-mono">[ {a.category || "Genel"} · {fmtDate(a.date)} ]</span>
              <h1>{a.title}</h1>
              {a.summary && <p className="art__lede">{a.summary}</p>}
              {a.image && <img className="art__img" src={asset(a.image)} alt="" />}
              <div className="art__body">
                {paragraphs(a.body).map((p, i) => (p.startsWith("## ") ? <h2 key={i}>{p.slice(3)}</h2> : <p key={i}>{p}</p>))}
              </div>
              <div className="art__cta">
                <p>Bu konuda size özel bir değerlendirme mi gerekiyor?</p>
                <a className="cta-ask" href={wa(`Merhaba, "${a.title}" yazınızla ilgili görüşmek istiyorum.`)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={17} /> WhatsApp'tan sorun</a>
              </div>
            </article>
          )}
          {others.length > 0 && (
            <div className="art__more">
              <span className="acy-mono">[ Diğer yazılar ]</span>
              {others.map((o) => <a key={o.id} href={u(`/makaleler/${o.id}`)}>{o.title}</a>)}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
