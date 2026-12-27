// @ts-nocheck
import { PageShell } from "./Chrome";
import { paragraphs, useTexts } from "../../lib/site";

export function LegalPage({ titleKey, bodyKey, label }) {
  const tx = useTexts();
  return (
    <PageShell active="">
      <section className="art">
        <div className="acy-wrap art__wrap">
          <span className="acy-mono">[ {label} ]</span>
          <h1>{tx[titleKey]}</h1>
          <div className="art__body">
            {paragraphs(tx[bodyKey]).map((p, i) => (p.startsWith("## ") ? <h2 key={i}>{p.slice(3)}</h2> : <p key={i}>{p}</p>))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
