// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/acy/Chrome";
import { asset, rich, seoHead, useSite, useTexts } from "@/lib/site";
import { IconArrowUR } from "@/components/acy/icons";

export const Route = createFileRoute("/projelerimiz")({
  head: seoHead("/projelerimiz"),
  component: Projelerimiz,
});

const IconFb = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" /></svg>);
const IconPen = ({ size = 20 }) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4" /></svg>);

function Cover({ b }) {
  if (b.image) return <img className="book__img" src={asset(b.image)} alt={`${b.title} kapağı`} loading="lazy" />;
  return (
    <div className="book__ph" aria-hidden="true">
      <span>METİN KAZAN</span>
      <b>{b.title}</b>
      <img src={asset("assets/logo-mark-light.svg")} alt="" width={30} height={30} />
    </div>
  );
}

function Projelerimiz() {
  const { projects = [], links = {}, images } = useSite();
  const pbg = images.projectsHeader && asset(images.projectsHeader);
  const tx = useTexts();
  const writes = [
    { href: links.fikir, t: "Fikir Coğrafyası", s: "Deneme yazıları", I: IconPen },
    { href: links.dibace, t: "dibace.net", s: "Zamanın İzinde yazıları", I: IconPen },
    { href: links.facebook, t: "Facebook", s: "Duyurular ve paylaşımlar", I: IconFb },
  ].filter((w) => w.href);
  return (
    <PageShell active="projelerimiz">
      <section className="phead">
        <div className="acy-wrap phead__grid">
          <div>
            <span className="acy-mono">[ Projelerimiz ]</span>
            <h1>{rich(tx.projectsTitle)}</h1>
          </div>
          {pbg ? <p className="phead__img" style={{ "--pbg": `url(${pbg})` }}><span>{tx.projectsLede}</span></p> : <p>{tx.projectsLede}</p>}
        </div>
      </section>
      {(projects || []).map((cat) => (
        <section key={cat.id} id={cat.id} className="books">
          <div className="acy-wrap">
            <span className="acy-mono">[ {cat.title} · {cat.items.length} ]</span>
            {cat.desc && <p className="books__desc">{cat.desc}</p>}
            {cat.items.length === 0 ? (
              <p className="empty">Bu bölüme yakında içerik eklenecek.</p>
            ) : (
              <div className={`books__grid${cat.style === "card" ? " books__grid--card" : ""}`}>
                {cat.items.map((b) => {
                  const Tag = b.link ? "a" : "div";
                  const ext = b.link ? { href: b.link, target: "_blank", rel: "noopener noreferrer" } : {};
                  return cat.style === "card" ? (
                    <Tag key={b.id} className="pcard" {...ext}>
                      {b.image ? <img src={asset(b.image)} alt={b.title} loading="lazy" /> : <div className="pcard__ph" aria-hidden="true"><img src={asset("assets/logo-mark-light.svg")} alt="" width={40} height={40} /></div>}
                      <div className="book__txt">
                        <h3>{b.title}</h3>
                        {b.info && <small>{b.info}</small>}
                        {b.desc && <p>{b.desc}</p>}
                        {b.link && <span className="book__go">İncele <IconArrowUR size={14} /></span>}
                      </div>
                    </Tag>
                  ) : (
                    <Tag key={b.id} className="book" {...ext}>
                      <Cover b={b} />
                      <div className="book__txt">
                        <h3>{b.title}</h3>
                        {b.info && <small>{b.info}</small>}
                        {b.desc && <p>{b.desc}</p>}
                        {b.link && <span className="book__go">Kitabı incele <IconArrowUR size={14} /></span>}
                      </div>
                    </Tag>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      ))}
      <section className="writes">
        <div className="acy-wrap writes__in">
          <div>
            <span className="acy-mono acy-mono--light">[ Yazılarımız ]</span>
            <h2>{rich(tx.writesTitle)}</h2>
            <p>Güncel yazılara yayımlandıkları sitelerden ulaşabilir, duyurular için Facebook sayfamızı takip edebilirsiniz.</p>
          </div>
          <div className="writes__btns">
            {writes.map(({ href, t, s, I }) => (
              <a key={t} href={href} target="_blank" rel="noopener noreferrer">
                <span className="writes__ico"><I size={20} /></span>
                <span><b>{t}</b><small>{s}</small></span>
                <IconArrowUR size={16} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
