// @ts-nocheck
import { useRef } from "react";
import { initials, rich, useSite, useTexts, u, asset } from "../../lib/site";
import { IconArrow, IconArrowUR } from "./icons";

export function Avatar({ m, size = 120 }) {
  return m.photo ? (
    <img className="avatar" src={asset(m.photo)} alt={m.name} width={size} height={size} loading="lazy" />
  ) : (
    <span className="avatar avatar--mono" aria-hidden="true">{initials(m.name)}</span>
  );
}

export function TeamStrip() {
  const { team = [] } = useSite();
  const tx = useTexts();
  const ref = useRef(null);
  const go = (d) => ref.current?.scrollBy({ left: d * 240, behavior: "smooth" });
  if (!team.length) return null;
  return (
    <section className="team">
      <div className="acy-wrap">
        <div className="team__head">
          <div>
            <span className="acy-mono">[ {tx.teamLabel} ]</span>
            {tx.teamTitle && <h2>{rich(tx.teamTitle)}</h2>}
          </div>
          <div className="team__nav">
            <button aria-label="Geri kaydır" onClick={() => go(-1)}><IconArrow size={18} className="flip" /></button>
            <button aria-label="İleri kaydır" onClick={() => go(1)}><IconArrow size={18} /></button>
          </div>
        </div>
        <div className="team__rail" ref={ref}>
          {team.map((m) => (
            <a key={m.id} className="team__item" href={u(`/ekibimiz#${m.id}`)}>
              <Avatar m={m} />
              <b>{m.name}</b>
              <small>{m.title}</small>
            </a>
          ))}
          <a className="team__item team__item--all" href={u("/ekibimiz")}>
            <span className="avatar avatar--all"><IconArrowUR size={26} /></span>
            <b>Tüm ekip</b>
            <small>Profilleri inceleyin</small>
          </a>
        </div>
      </div>
    </section>
  );
}
