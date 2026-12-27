// @ts-nocheck
import { wa } from "../../lib/acy-data";
import { IconWhatsApp } from "./icons";

export const tl = (n) => (isFinite(n) ? n : 0).toLocaleString("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 2 });
export const num = (s) => {
  const t = String(s ?? "").trim();
  if (!t) return 0;
  const v = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t.replace(/\.(?=\d{3}(\D|$))/g, "");
  return Number(v) || 0;
};
export const pct = (n) => `%${n.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}`;

export function Result({ res, empty, waLabel = "Sonucu avukata gönder" }) {
  return (
    <div className="calc__out" aria-live="polite">
      {res ? (
        <>
          <span className="acy-mono acy-mono--light">[ Tahmini sonuç ]</span>
          <p className="calc__big">{res.big}</p>
          <p className="calc__bigsub">{res.sub}</p>
          <dl className="calc__rows">
            {res.rows.map((r) => (
              <div key={r.k} className={r.strong ? "is-strong" : undefined}><dt>{r.k}</dt><dd>{r.v}{r.s && <small>{r.s}</small>}</dd></div>
            ))}
          </dl>
          {res.notes?.length > 0 && <ul className="calc__notes">{res.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
          <a className="cta-wasend" href={wa(`Merhaba, sitenizdeki hesaplama aracıyla bir hesap yaptım, değerlendirmenizi rica ederim.\n${res.sum || res.sub + ": " + res.big}`)} target="_blank" rel="noopener noreferrer"><IconWhatsApp size={17} /> {waLabel}</a>
        </>
      ) : (
        <div className="calc__empty">
          <span className="acy-mono acy-mono--light">[ Nasıl çalışır ]</span>
          <p className="calc__emptyh">{empty.h}</p>
          <ol>{empty.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <p className="calc__disc">{empty.disc}</p>
        </div>
      )}
    </div>
  );
}

export function Seg({ value, onChange, options, sm }) {
  return (
    <div className={`calc__seg${sm ? " calc__seg--sm" : ""}`} role="radiogroup">
      {options.map(([v, l]) => (
        <button type="button" key={String(v)} role="radio" aria-checked={value === v} className={value === v ? "on" : ""} onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  );
}

export function Chips({ value, onChange, options }) {
  return (
    <div className="calc__chips">
      {options.map(([v, l]) => (
        <button type="button" key={String(v)} className={value === v ? "on" : ""} aria-pressed={value === v} onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  );
}
