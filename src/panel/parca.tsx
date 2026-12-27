// @ts-nocheck
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { asset } from "../lib/site";
import { hata, LISTELER, slug, yol } from "./alanlar";

export const Ctx = createContext(null);
export const usePanel = () => useContext(Ctx);

const P = {
  palette: "M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-.7-1.4-.7-2.3c0-1 .8-1.7 1.9-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8ZM7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
  menu: "M4 6h16M4 12h16M4 18h10", home: "m4 11 8-7 8 7v9h-5v-6H9v6H4z", info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",
  users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7.5M18 15.5c2.500.8 4 2.700 4 5.500",
  book: "M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1h14M9 7h6", pen: "M4 20h4L19 9l-4-4L4 16zM13.500 6.500l4 4",
  scale: "M12 4v16M7 20h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z", image: "M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 8.500h.01",
  check: "M4 12.500 9 18 20 6.500", help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 17h.01",
  phone: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z", calc: "M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",
  shield: "M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6zM9 12l2 2 4-4", clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2", key: "M8 19a5 5 0 1 1 4.600-7H21v4h-3v-1.500h-5.400A5 5 0 0 1 8 19ZM8 14h.01",
  up: "m6 15 6-6 6 6", down: "m6 9 6 6 6-6", trash: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6", plus: "M12 5v14M5 12h14", grip: "M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01",
  undo: "M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6", eye: "M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l5 5", close: "M6 6l12 12M18 6 6 18",
  lock: "M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3", moon: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z", mobile: "M7 2h10v20H7zM11 18.500h2", desk: "M3 4h18v12H3zM9 20h6M12 16v4", send: "M12 19V5M6 11l6-6 6 6", out: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6", star: "m12 4 2.400 5.200 5.600.6-4.200 3.800 1.200 5.600L12 16.400 7 19.200l1.200-5.600L4 9.800l5.600-.6z",
};
export const Ico = ({ n, s = 18 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;

export function Modal({ onClose, title, children, wide }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} className={`yp-modal${wide ? " is-wide" : ""}`} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="yp-modal__in">
        {title && <header><h2>{title}</h2><button type="button" className="yp-icon" aria-label="Kapat" onClick={onClose}><Ico n="close" /></button></header>}
        {children}
      </div>
    </dialog>
  );
}

async function shrink(file) {
  let bmp;
  try { bmp = await createImageBitmap(file); } catch { throw new Error("Bu dosya açılamadı. JPG, PNG veya WebP seçin."); }
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  let d = c.toDataURL("image/webp", 0.82);
  if (!d.startsWith("data:image/webp")) d = file.type === "image/png" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.85);
  return d;
}

function ImageField({ v, onChange, label }) {
  const { thumbs, say } = usePanel();
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const inp = useRef(null);
  const take = async (file) => {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif|avif)$/.test(file.type)) return say("Bu dosya türü desteklenmiyor. JPG, PNG veya WebP seçin.");
    setBusy(true);
    try { onChange(await shrink(file)); } catch (e) { say(e.message); }
    setBusy(false);
  };
  return (
    <div className={`yp-img${over ? " is-over" : ""}${v ? " has" : ""}`} onDragOver={(e) => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setOver(true); } }} onDragLeave={() => setOver(false)} onDrop={(e) => { if (!e.dataTransfer.files.length) return; e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}>
      {v ? <img src={thumbs[v] || asset(v)} alt="" /> : <span className="yp-img__none"><Ico n="image" s={24} /></span>}
      <div>
        <button type="button" className="yp-btn yp-btn--soft" onClick={() => inp.current.click()} aria-label={`${label}: görsel seç`}>{busy ? "Hazırlanıyor…" : v ? "Değiştir" : "Görsel seç"}</button>
        {v && <button type="button" className="yp-btn yp-btn--text" onClick={() => onChange("")} aria-label={`${label}: görseli kaldır`}>Kaldır</button>}
        <small>veya dosyayı buraya sürükleyin</small>
      </div>
      <input ref={inp} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { take(e.target.files[0]); e.target.value = ""; }} />
    </div>
  );
}

// Metin alanı içeriğe göre uzar.
function Area({ rows = 2, max = 520, ...p }) {
  const ref = useRef(null);
  useEffect(() => { const t = ref.current; t.style.height = "auto"; t.style.height = Math.min(max, t.scrollHeight + 2) + "px"; }, [p.value]);
  return <textarea ref={ref} rows={rows} {...p} />;
}

export function Field({ a, path }) {
  const { get, set, showErr } = usePanel();
  const p = path || a.p;
  const v = get(p) ?? "";
  const id = useId();
  const box = useRef(null);
  const [touched, setTouched] = useState(false);
  const err = (touched || showErr) && hata(a, v);
  const on = (x) => set(p, x);
  const common = { id, value: v, onChange: (e) => on(e.target.value), onBlur: () => setTouched(true), "aria-invalid": !!err, "aria-describedby": id + "h" };
  const wrap = (before, after) => {
    const t = box.current.querySelector("textarea"), s = t.selectionStart, e = t.selectionEnd;
    if (s === e && after) return t.focus();
    on(v.slice(0, s) + before + v.slice(s, e) + after + v.slice(e));
    setTimeout(() => { t.focus(); t.setSelectionRange(s + before.length, e + before.length); });
  };
  let input;
  if (a.k === "image") input = <ImageField v={v} onChange={on} label={a.l} />;
  else if (a.k === "rich") input = <><Area {...common} /><div className="yp-tools"><button type="button" onClick={() => wrap("*", "*")}><Ico n="star" s={14} /> Seçili kelimeyi vurgula</button>{v.includes("*") && <button type="button" onClick={() => on(v.replace(/\*/g, ""))}>Vurguyu kaldır</button>}</div></>;
  else if (a.k === "legal") input = <><Area rows={8} {...common} /><div className="yp-tools"><button type="button" onClick={() => { const t = box.current.querySelector("textarea"), s = t.selectionStart, h = "Yeni ara başlık", pre = v.slice(0, s).replace(/\s*$/, ""), start = (pre ? pre + "\n\n" : "") + "## "; on(start + h + "\n\n" + v.slice(s).replace(/^\s*/, "")); setTimeout(() => { t.focus(); t.setSelectionRange(start.length, start.length + h.length); }); }}><Ico n="plus" s={14} /> Ara başlık ekle</button><span>Paragrafları boş satırla ayırın</span></div></>;
  else if (a.k === "area") input = <Area {...common} />;
  else if (a.k === "style") input = <div className="yp-seg">{[["book", "Kitap kapağı"], ["card", "Geniş kart"]].map(([k, l]) => <button key={k} type="button" aria-pressed={v === k} className={v === k ? "on" : ""} onClick={() => on(k)}>{l}</button>)}</div>;
  else input = <input type={{ date: "date", mail: "email", tel: "tel", url: "url" }[a.k] || "text"} inputMode={a.k === "wa" ? "numeric" : undefined} {...common} />;
  const Label = a.k === "image" || a.k === "style" ? "span" : "label";
  return (
    <div className={`yp-field${err ? " is-err" : ""}`} data-p={p} ref={box}>
      <Label className="yp-field__l" htmlFor={Label === "label" ? id : undefined}>{a.l}</Label>
      {input}
      <small id={id + "h"} className="yp-field__h">{err || a.h}</small>
    </div>
  );
}

const fold = (arr, key) => (key === "services" ? arr.map((x, i) => ({ ...x, no: String(i + 1).padStart(2, "0") })) : arr);

export function ListEditor({ k, path, nested }) {
  const { get, set, thumbs, say, undo, focus } = usePanel();
  const L = LISTELER[k];
  const arr = get(path) || [];
  const [open, setOpen] = useState(null);
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const kid = k === "projects" ? "items" : k === "services" ? "sitems" : null;
  // Arama ve "ekle" kısayolları doğru kartı açar.
  useEffect(() => {
    if (!focus?.p?.startsWith(path + ".")) return;
    setOpen(Number(focus.p.slice(path.length + 1).split(".")[0]));
  }, [focus]);
  const put = (n) => set(path, fold(n, k), true);
  const move = (i, j) => {
    if (j < 0 || j >= arr.length || i === j) return;
    const n = [...arr]; const [x] = n.splice(i, 1); n.splice(j, 0, x); put(n); setOpen(null);
  };
  const add = () => {
    const it = L.blank();
    if (k !== "sitems") it.id = `${slug(L.one)}-${Date.now().toString(36)}`;
    put([...arr, it]); setOpen(arr.length);
    setTimeout(() => document.querySelector(`[data-p="${path}.${arr.length}.${L.f.find((f) => f.k !== "image")?.p}"] input, [data-p="${path}.${arr.length}.${L.f.find((f) => f.k !== "image")?.p}"] textarea`)?.focus(), 60);
  };
  const del = (i) => { put(arr.filter((_, j) => j !== i)); setOpen(null); say(`${arr[i][L.name] || L.one} kaldırıldı.`, { t: "Geri al", f: undo }); };
  return (
    <div className={`yp-list${nested ? " is-nested" : ""}`}>
      {arr.length === 0 && <p className="yp-empty">Henüz {L.one.toLocaleLowerCase("tr")} yok.</p>}
      {arr.map((it, i) => {
        const on = open === i, img = L.img && it[L.img];
        return (
          <div key={it.id || i} className={`yp-item${on ? " is-open" : ""}${over === i && drag !== i ? " is-over" : ""}${drag === i ? " is-drag" : ""}`} onDragOver={(e) => { if (drag === null) return; e.preventDefault(); e.stopPropagation(); setOver(i); }} onDrop={(e) => { if (drag === null) return; e.preventDefault(); e.stopPropagation(); move(drag, i); setDrag(null); setOver(null); }}>
            <div className="yp-item__h">
              <span className="yp-grip" draggable title="Sürükleyerek sıralayın" onDragStart={(e) => { e.stopPropagation(); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", ""); setDrag(i); }} onDragEnd={() => { setDrag(null); setOver(null); }}><Ico n="grip" /></span>
              <button type="button" className="yp-item__t" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
                {L.img && (img ? <img src={thumbs[img] || asset(img)} alt="" className={k === "items" ? "is-book" : ""} /> : <i><Ico n="image" s={16} /></i>)}
                <span><b>{it[L.name] || (k === "gallery" ? `Fotoğraf ${i + 1}` : `Yeni ${L.one.toLocaleLowerCase("tr")}`)}</b>{kid ? <small>{it.items.length} {LISTELER[kid].one.toLocaleLowerCase("tr")}</small> : L.sub && it[L.sub] && <small>{it[L.sub]}</small>}</span>
              </button>
              <button type="button" className="yp-icon" aria-label="Yukarı taşı" disabled={i === 0} onClick={() => move(i, i - 1)}><Ico n="up" /></button>
              <button type="button" className="yp-icon" aria-label="Aşağı taşı" disabled={i === arr.length - 1} onClick={() => move(i, i + 1)}><Ico n="down" /></button>
              <button type="button" className="yp-icon yp-icon--del" aria-label="Kaldır" onClick={() => del(i)}><Ico n="trash" /></button>
            </div>
            {on && (
              <div className="yp-item__b">
                {L.f.map((a) => <Field key={a.p} a={a} path={`${path}.${i}.${a.p}`} />)}
                {kid && <><h4>{k === "projects" ? "Bu başlıktaki projeler" : "Alt hizmetler"}</h4><ListEditor k={kid} path={`${path}.${i}.items`} nested /></>}
              </div>
            )}
          </div>
        );
      })}
      <button type="button" className="yp-add" data-add={path} onClick={add}><Ico n="plus" /> {L.one} ekle</button>
    </div>
  );
}

export const puts = (o, keys, v) => {
  if (!keys.length) return v;
  const [k, ...r] = keys;
  if (Array.isArray(o)) { const a = [...o]; a[Number(k)] = puts(a[Number(k)], r, v); return a; }
  return { ...o, [k]: puts(o?.[k], r, v) };
};
export const gets = (o, p) => yol(p).reduce((x, k) => x?.[k], o);
