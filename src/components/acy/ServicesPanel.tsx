import { useState } from "react";
import { SERVICES, wa } from "../../lib/acy-data";
import { IconArrowUR, IconPlus } from "./icons";

export function ServicesPanel() {
  const [area, setArea] = useState(SERVICES[0].id);
  const [item, setItem] = useState<number | null>(0);
  const s = SERVICES.find((x) => x.id === area)!;
  return (
    <div className="svc">
      <div className="svc__tabs" role="tablist" aria-label="Faaliyet alanları">
        {SERVICES.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === area}
            className={x.id === area ? "on" : ""}
            onClick={() => { setArea(x.id); setItem(0); }}
          >
            <span className="svc__no">{x.no}</span>
            <span>{x.title}</span>
          </button>
        ))}
      </div>
      <div className="svc__body" role="tabpanel">
        <div className="svc__head">
          <h3>{s.title}</h3>
          <p>{s.short}</p>
        </div>
        <ul className="svc__list">
          {s.items.map((it, i) => {
            const open = item === i;
            return (
              <li key={it.t} className={open ? "is-open" : undefined}>
                <button aria-expanded={open} onClick={() => setItem(open ? null : i)}>
                  <span>{it.t}</span>
                  <IconPlus size={18} className="svc__ico" />
                </button>
                {open && (
                  <div className="svc__desc">
                    <p>{it.d}</p>
                    <a href={wa(`Merhaba, ${s.title} kapsamında "${it.t}" konusunda görüşmek için randevu almak istiyorum.`)} target="_blank" rel="noopener noreferrer" className="svc__link">
                      Bu konuda randevu al <IconArrowUR size={14} />
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
