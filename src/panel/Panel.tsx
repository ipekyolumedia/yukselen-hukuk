// @ts-nocheck
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ICERIK } from "../site/icerik";
import { calcConfig, CALC_META } from "../site/calcs";
import { asset, u } from "../lib/site";
import { BOLUMLER, farklar, LISTELER, sorunlar, yol } from "./alanlar";
import { checkWrite, history, publish, readContent } from "./github";
import { account, clearDraft, loadDraft, removeAccount, renameAccount, saveAccount, saveDraft, unlock } from "./kasa";
import { Ctx, Field, gets, Ico, ListEditor, Modal, puts, usePanel } from "./parca";
import "./panel.css";

const J = JSON.stringify;
// Eski sürümlerde bulunmayan alanlar varsayılanla tamamlanır.
const full = (c) => ({ ...ICERIK, ...c, images: { ...ICERIK.images, ...c.images }, menu: { ...ICERIK.menu, ...c.menu }, texts: { ...ICERIK.texts, ...c.texts }, seo: { ...ICERIK.seo, ...c.seo } });
const when = (d) => new Date(d).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

export function Panel() {
  const [acc, setAcc] = useState(account);
  const [ses, setSes] = useState(null);
  const [tour] = useState(() => location.hash === "#gez");
  const [note, setNote] = useState("");
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("yh_panel_tema") || "acik"; } catch { return "acik"; } });
  useEffect(() => { try { localStorage.setItem("yh_panel_tema", theme); } catch {} }, [theme]);
  const lock = useCallback((m = "") => { setSes(null); setNote(m); setAcc(account()); }, []);
  return (
    <div className="yp" data-tema={theme}>
      {ses || tour ? <Editor token={ses} tour={!ses} name={acc?.name || "Misafir"} setToken={setSes} onLock={lock} onAcc={() => setAcc(account())} theme={theme} setTheme={setTheme} />
        : <Gate acc={acc} note={note} onOpen={(t) => { setAcc(account()); setSes(t); }} onReset={() => setAcc(null)} />}
    </div>
  );
}

function Gate({ acc, onOpen, note, onReset }) {
  const [f, setF] = useState({ name: "", token: "", pass: "", again: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [ask, setAsk] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = async (e) => {
    e.preventDefault(); setErr("");
    if (!acc) {
      if (f.name.trim().length < 2) return setErr("Adınızı yazın.");
      if (!f.token.trim()) return setErr("Erişim anahtarını yapıştırın.");
      if (f.pass.length < 10) return setErr("Şifre en az 10 karakter olmalı.");
      if (f.pass !== f.again) return setErr("Şifreler aynı değil.");
    }
    setBusy(true);
    try {
      if (acc) {
        let t;
        try { t = await unlock(f.pass); } catch { throw new Error("Şifre yanlış. Tekrar deneyin."); }
        onOpen(t);
      } else {
        const t = f.token.trim();
        await readContent(t); await checkWrite(t); await saveAccount(f.name.trim(), f.pass, t);
        onOpen(t);
      }
    } catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <main className="yp-gate" style={{ "--bg": `url(${asset(ICERIK.images.hero)})` }}>
      <div className="yp-gate__art"><p>{ICERIK.texts.heroTitle.replace(/\*/g, "")}</p></div>
      <form className="yp-gate__form" onSubmit={go}>
        <img src={asset(ICERIK.images.logo)} alt="" />
        <h1>{acc ? `Tekrar hoş geldiniz, ${acc.name}` : "Site yönetimi"}</h1>
        <p>{acc ? "Şifrenizi yazın, kaldığınız yerden devam edin." : "Bu cihazda ilk kez açılıyor. Kurulum bir kez yapılır, sonra yalnızca şifreniz sorulur."}</p>
        {note && <p className="yp-note">{note}</p>}
        {!acc && <>
          <label>Adınız<input value={f.name} onChange={set("name")} autoComplete="name" autoFocus /></label>
          <label>Erişim anahtarı<input type="password" value={f.token} onChange={set("token")} autoComplete="off" spellCheck={false} /><small>İpekyolu Media tarafından verilir.</small></label>
        </>}
        {acc && <input type="text" value={acc.name} autoComplete="username" readOnly hidden />}
        <label>{acc ? "Şifre" : "Yeni şifre"}<input type="password" value={f.pass} onChange={set("pass")} autoComplete={acc ? "current-password" : "new-password"} autoFocus={!!acc} />{!acc && <small>En az 10 karakter.</small>}</label>
        {!acc && <label>Yeni şifre, tekrar<input type="password" value={f.again} onChange={set("again")} autoComplete="new-password" /></label>}
        {err && <p className="yp-err" role="alert">{err}</p>}
        <button className="yp-btn yp-btn--main" disabled={busy}>{busy ? "Kontrol ediliyor…" : acc ? "Giriş yap" : "Kurulumu tamamla"}</button>
        {acc && (ask ? <p className="yp-gate__f">Şifre geri getirilemez. Kaydı silip erişim anahtarıyla yeniden kurabilirsiniz; taslağınız korunur. <button type="button" className="yp-btn yp-btn--text" onClick={() => { removeAccount(); onReset(); }}>Kaydı sil ve yeniden kur</button></p> : <button type="button" className="yp-btn yp-btn--text" onClick={() => setAsk(true)}>Şifremi unuttum</button>)}
        <a href={u("/")}>Siteye dön</a>
      </form>
    </main>
  );
}

function Editor({ token, tour, name, setToken, onLock, onAcc, theme, setTheme }) {
  const [doc, setDoc] = useState(null);
  const [err, setErr] = useState("");
  const [sec, setSec] = useState("ozet");
  const [focus, setFocus] = useState(null);
  const [toast, setToast] = useState(null);
  const [dlg, setDlg] = useState(null);
  const [showErr, setShowErr] = useState(false);
  const [pub, setPub] = useState(null);
  const [nav, setNav] = useState(false);
  const [pv, setPv] = useState(false);
  const [past, setPast] = useState([]);
  const last = useRef({ p: "", t: 0 });
  const main = useRef(null);

  const say = useCallback((m, act) => setToast({ m, act, k: Date.now() }), []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), toast.act ? 8000 : 5000); return () => clearTimeout(t); }, [toast]);

  const load = useCallback(async () => {
    setErr("");
    try {
      const live = tour ? { content: ICERIK, sha: "gezinti" } : await readContent(token);
      const c = full(live.content), d = tour ? null : await loadDraft();
      const own = d && J(d.draft) !== J(d.base);
      if (own) { setDoc({ draft: full(d.draft), base: c, sha: d.sha, live: live.sha, thumbs: d.thumbs || {} }); say("Taslağınız geri yüklendi."); }
      else setDoc({ draft: c, base: c, sha: live.sha, live: live.sha, thumbs: d?.thumbs || {} });
    } catch (e) { setErr(e.message); }
  }, [token, tour]);
  useEffect(() => { load(); }, []);

  // Taslak bu cihazda kendiliğinden saklanır.
  useEffect(() => { if (!doc || tour) return; const t = setTimeout(() => saveDraft({ draft: doc.draft, base: doc.base, sha: doc.sha, thumbs: doc.thumbs }).catch(() => say("Taslak bu cihaza kaydedilemedi. Yayınlamadan sayfayı kapatmayın.")), 400); return () => clearTimeout(t); }, [doc]);

  // 30 dakika işlem yapılmazsa kilitlenir; taslak korunur.
  useEffect(() => {
    if (tour) return;
    let t; const reset = () => { clearTimeout(t); t = setTimeout(() => onLock("30 dakika işlem yapılmadığı için panel kilitlendi. Taslağınız duruyor."), 30 * 60e3); };
    reset(); const ev = ["pointerdown", "keydown"]; ev.forEach((x) => window.addEventListener(x, reset));
    return () => { clearTimeout(t); ev.forEach((x) => window.removeEventListener(x, reset)); };
  }, []);

  const docRef = useRef(null); docRef.current = doc;
  const set = useCallback((p, v, step) => {
    const cur = docRef.current, now = Date.now();
    if (step || last.current.p !== p || now - last.current.t > 1500) setPast((s) => [...s.slice(-60), cur.draft]);
    last.current = { p: step ? "" : p, t: now };
    setDoc((d) => ({ ...d, draft: puts(d.draft, yol(p), v) }));
  }, []);
  const undo = useCallback(() => setPast((s) => {
    if (!s.length) return s;
    last.current = { p: "", t: 0 };
    const prev = s[s.length - 1];
    queueMicrotask(() => setDoc((d) => ({ ...d, draft: prev })));
    return s.slice(0, -1);
  }), []);

  const diff = useMemo(() => (doc ? farklar(doc.base, doc.draft) : []), [doc?.base, doc?.draft]);
  const bad = useMemo(() => (doc ? sorunlar(doc.draft) : []), [doc?.draft]);

  const goto = useCallback((id, p, add) => {
    setSec(id); setNav(false); setDlg(null); setFocus(p ? { p, k: Date.now() } : null);
    if (!p) main.current?.scrollTo(0, 0);
    const find = (n) => setTimeout(() => {
      const el = add ? document.querySelector(`[data-add="${add}"]`) : p && document.querySelector(`[data-p="${CSS.escape(p)}"]`);
      if (!el) return n && find(n - 1);
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      if (add) return el.click();
      el.classList.add("is-hit"); setTimeout(() => el.classList.remove("is-hit"), 1600);
      el.querySelector("input:not([type=file]),textarea,button")?.focus({ preventScroll: true });
    }, 70);
    if (p || add) find(6);
  }, []);

  useEffect(() => {
    const k = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const c = e.key.toLowerCase();
      if (c === "s") { e.preventDefault(); setDlg("yayin"); }
      if (c === "k") { e.preventDefault(); setDlg("ara"); }
      if (c === "z" && !e.shiftKey && !document.querySelector("dialog[open]")) { e.preventDefault(); undo(); }
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  const doPublish = async (msg) => {
    setPub({ s: "kayit" });
    try {
      const r = await publish(token, doc.draft, msg, doc.sha);
      setDoc((d) => ({ draft: r.content, base: r.content, sha: r.sha, live: r.sha, thumbs: { ...d.thumbs, ...r.images } }));
      setPast([]); setShowErr(false); setPub({ s: "hazirlik" });
      for (let i = 0; i < 60; i++) {
        await new Promise((ok) => setTimeout(ok, 5000));
        const v = await fetch(u("/surum.json?t=" + Date.now()), { cache: "no-store" }).then((x) => x.json()).catch(() => null);
        if (v?.surum === r.commit) { setPub({ s: "tamam" }); setDoc((d) => ({ ...d, thumbs: {} })); return; }
      }
      setPub({ s: "uzun" });
    } catch (e) {
      if (e.status === 412) { setPub(null); setDlg(null); const l = await readContent(token).catch(() => null); if (l) setDoc((d) => ({ ...d, live: l.sha, base: full(l.content) })); return; }
      setPub({ s: "hata", m: e.message || "Yayınlanamadı. Tekrar deneyin." });
    }
  };

  if (!doc) return <div className="yp-wait">{err ? <><h1>Panel açılamadı</h1><p>{err}</p><button className="yp-btn yp-btn--main" onClick={load}>Tekrar dene</button><button className="yp-btn yp-btn--text" onClick={() => { removeAccount(); onLock("Yeni erişim anahtarını girin."); }}>Yeni anahtar gir</button></> : <p>Siteniz açılıyor…</p>}</div>;

  const b = BOLUMLER.find((x) => x.id === sec);
  const ctx = { get: (p) => gets(doc.draft, p), set, thumbs: doc.thumbs, say, undo, showErr, focus };
  const conflict = doc.live !== doc.sha;
  const open = () => { if (bad.length) setShowErr(true); setPub((p) => (p?.s === "hazirlik" || p?.s === "kayit" ? p : null)); setDlg("yayin"); };
  return (
    <Ctx.Provider value={ctx}>
      <div className={`yp-app${nav ? " nav-on" : ""}${pv ? " pv-on" : ""}`}>
        <aside className="yp-side">
          <div className="yp-side__top"><img src={doc.thumbs[doc.draft.images.logo] || asset(doc.draft.images.logo)} alt="" /><span><b>{doc.draft.texts.brandName}</b><small>Site yönetimi</small></span></div>
          <button className="yp-find" onClick={() => setDlg("ara")}><Ico n="search" s={16} /> Ne değiştirmek istiyorsunuz? <kbd>Ctrl K</kbd></button>
          <nav aria-label="Panel bölümleri">
            <NavBtn ico="star" t="Genel bakış" on={sec === "ozet"} f={() => goto("ozet")} />
            {["Site", "Sayfalar", "Ayarlar"].map((g) => <div key={g}><h3>{g}</h3>{BOLUMLER.filter((x) => x.g === g).map((x) => <NavBtn key={x.id} ico={x.ico} t={x.t} on={sec === x.id} n={diff.filter((d) => d.b === x.id).length} f={() => goto(x.id)} />)}</div>)}
            <div><h3>Hesap</h3><NavBtn ico="clock" t="Yayın geçmişi" on={sec === "gecmis"} f={() => goto("gecmis")} /><NavBtn ico="key" t="Hesabım" on={sec === "hesap"} f={() => goto("hesap")} /></div>
          </nav>
        </aside>
        <button className="yp-shade" aria-label="Menüyü kapat" onClick={() => setNav(false)} />
        <div className="yp-body">
          <header className="yp-top">
            <button className="yp-icon yp-burger" aria-label="Menüyü aç" onClick={() => setNav(true)}><Ico n="menu" /></button>
            <p className="yp-state" aria-live="polite"><i className={diff.length ? "is-draft" : ""} />{pub?.s === "hazirlik" ? "Site hazırlanıyor" : diff.length ? `${diff.length} değişiklik yayın bekliyor` : "Site güncel"}</p>
            <button className="yp-icon" aria-label="Son değişikliği geri al" title="Geri al (Ctrl Z)" disabled={!past.length} onClick={undo}><Ico n="undo" /></button>
            <button className="yp-icon yp-tema" aria-label={theme === "koyu" ? "Açık görünüm" : "Koyu görünüm"} onClick={() => setTheme(theme === "koyu" ? "acik" : "koyu")}><Ico n="moon" /></button>
            <button className="yp-btn yp-btn--soft yp-pvbtn" onClick={() => setPv(!pv)}><Ico n="eye" /> <span>{pv ? "Düzenlemeye dön" : "Önizle"}</span></button>
            <button className="yp-btn yp-btn--main" onClick={open} disabled={!diff.length && !pub}><Ico n="send" /> Yayınla</button>
          </header>
          {tour && <p className="yp-banner">Gezinti modu: her şeyi deneyebilirsiniz, hiçbir değişiklik siteye kaydedilmez.</p>}
          {conflict && <div className="yp-banner is-warn"><span>Site başka bir cihazdan güncellenmiş. Taslağınızla devam ederseniz o güncellemenin yerine sizinki geçer.</span><button className="yp-btn yp-btn--soft" onClick={async () => { await clearDraft(); setPast([]); load(); }}>Güncel hâlini al</button><button className="yp-btn yp-btn--text" onClick={() => setDoc((d) => ({ ...d, sha: d.live }))}>Taslağımla devam et</button></div>}
          <main className="yp-main" ref={main} key={sec}>
            {sec === "ozet" && <Overview name={name} tour={tour} doc={doc} diff={diff} goto={goto} />}
            {sec === "gecmis" && <Past token={token} tour={tour} onRestore={(c, d) => { setPast((s) => [...s, doc.draft]); setDoc((x) => ({ ...x, draft: full(c) })); say(`${when(d)} sürümü taslağa alındı. Yayınlayınca siteye geçer.`, { t: "Geri al", f: undo }); }} />}
            {sec === "hesap" && <Account token={token} tour={tour} name={name} say={say} onAcc={onAcc} setToken={setToken} onLock={onLock} />}
            {b && <Section b={b} />}
          </main>
        </div>
        <Preview doc={doc} b={b} onClose={() => setPv(false)} />
      </div>
      {dlg === "ara" && <Search draft={doc.draft} onClose={() => setDlg(null)} goto={goto} />}
      {dlg === "yayin" && <Publish tour={tour} diff={diff} bad={bad} pub={pub} conflict={conflict} onGo={doPublish} onClose={() => { setDlg(null); if (["tamam", "hata", "uzun"].includes(pub?.s)) setPub(null); }} goto={goto} />}
      {toast && <div className="yp-toast" role="status" key={toast.k}>{toast.m}{toast.act && <button onClick={() => { toast.act.f(); setToast(null); }}>{toast.act.t}</button>}</div>}
    </Ctx.Provider>
  );
}

const NavBtn = ({ ico, t, on, n, f }) => <button className={on ? "on" : ""} aria-current={on ? "page" : undefined} onClick={f}><Ico n={ico} /> <span>{t}</span>{n > 0 && <em aria-label={`${n} değişiklik`}>{n}</em>}</button>;

function Section({ b }) {
  return (
    <>
      <div className="yp-head"><h1>{b.t}</h1><p>{b.d}</p></div>
      {b.list && (b.list === "calcs" ? <Calcs /> : <section className="yp-card"><ListEditor k={b.list} path={b.list} /></section>)}
      {(b.groups || []).map((g) => <section className="yp-card" key={g.t}><h2>{g.t}</h2>{g.d && <p className="yp-card__d">{g.d}</p>}{g.f.map((a) => <Field key={a.p} a={a} />)}</section>)}
    </>
  );
}

function Calcs() {
  const { get, set } = usePanel();
  const list = calcConfig(get("calcs"));
  const put = (l) => set("calcs", l, true);
  return (
    <section className="yp-card"><div className="yp-list">
      {list.map((c, i) => (
        <div className="yp-item" key={c.id}><div className="yp-item__h">
          <label className="yp-switch"><input type="checkbox" role="switch" checked={c.on} onChange={() => put(list.map((x) => (x.id === c.id ? { ...x, on: !x.on } : x)))} /><i /><b>{CALC_META.find((m) => m.id === c.id).t}</b><small>{c.on ? "Açık" : "Kapalı"}</small></label>
          <button className="yp-icon" aria-label="Yukarı taşı" disabled={!i} onClick={() => { const n = [...list]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; put(n); }}><Ico n="up" /></button>
          <button className="yp-icon" aria-label="Aşağı taşı" disabled={i === list.length - 1} onClick={() => { const n = [...list]; [n[i + 1], n[i]] = [n[i], n[i + 1]]; put(n); }}><Ico n="down" /></button>
        </div></div>
      ))}
    </div></section>
  );
}

function Overview({ name, tour, doc, diff, goto }) {
  const c = doc.draft, h = new Date().getHours();
  const hi = h < 6 ? "İyi geceler" : h < 12 ? "Günaydın" : h < 18 ? "İyi günler" : "İyi akşamlar";
  const todo = [];
  c.team.forEach((m, i) => { if (!m.photo) todo.push({ t: `${m.name || "Ekip üyesi"} için fotoğraf ekleyin`, b: "ekip", p: `team.${i}.photo` }); });
  c.projects.forEach((g, i) => g.items.forEach((x, j) => { for (const [k, l] of [["image", "görsel"], ["desc", "açıklama"], ["link", "bağlantı"]]) if (!x[k]) todo.push({ t: `${x.title || "Yeni proje"}: ${l} eksik`, b: "projeler", p: `projects.${i}.items.${j}.${k}` }); }));
  c.articles.forEach((x, i) => { if (!x.image) todo.push({ t: `${x.title || "Yeni makale"}: görsel eksik`, b: "makaleler", p: `articles.${i}.image` }); });
  if (!c.images.projectsHeader) todo.push({ t: "Projelerimiz başlık görselini ekleyin", b: "projeler", p: "images.projectsHeader" });
  const quick = [["book", "Kitap ekle", () => goto("projeler", "projects.0.title", "projects.0.items")], ["users", "Kişi ekle", () => goto("ekip", null, "team")], ["pen", "Makale yaz", () => goto("makaleler", null, "articles")], ["star", "Sloganı değiştir", () => goto("gorunum", "texts.heroTitle")], ["image", "Fotoğraf ekle", () => goto("galeri", null, "gallery")], ["shield", "Politikaları düzenle", () => goto("politikalar")]];
  return (
    <>
      <div className="yp-hero" style={{ "--bg": `url(${doc.thumbs[c.images.hero] || asset(c.images.hero)})` }}>
        <h1>{hi}{tour ? "" : `, ${name}`}</h1>
        <p>{diff.length ? `${diff.length} değişikliğiniz yayınlanmayı bekliyor.` : "Siteniz güncel. Bugün ne yapmak istersiniz?"}</p>
        <a href={u("/")} target="_blank" rel="noopener">Siteyi aç <Ico n="out" s={15} /></a>
      </div>
      <div className="yp-quick">{quick.map(([i, t, f]) => <button key={t} onClick={f}><Ico n={i} s={22} /><b>{t}</b></button>)}</div>
      {diff.length > 0 && <section className="yp-card"><h2>Yayın bekleyenler</h2><ul className="yp-lines">{diff.slice(0, 8).map((d, i) => <li key={i}><button onClick={() => goto(d.b)}><b>{d.bt}</b><span>{d.m}</span></button></li>)}</ul></section>}
      {todo.length > 0 && <section className="yp-card"><h2>Siteyi zenginleştirin</h2><p className="yp-card__d">Zorunlu değil; tamamladıkça bu liste kısalır.</p><ul className="yp-lines">{todo.slice(0, 6).map((d) => <li key={d.p}><button onClick={() => goto(d.b, d.p)}><span>{d.t}</span><Ico n="pen" s={15} /></button></li>)}</ul></section>}
    </>
  );
}

function Past({ token, tour, onRestore }) {
  const [l, setL] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  useEffect(() => { if (!tour) history(token).then(setL, (e) => setErr(e.message)); }, []);
  return (
    <>
      <div className="yp-head"><h1>Yayın geçmişi</h1><p>Son 20 yayın. Eski bir sürümü taslağa alıp inceleyebilir, isterseniz yeniden yayınlayabilirsiniz.</p></div>
      <section className="yp-card">
        {tour && <p className="yp-empty">Geçmiş, giriş yapınca görünür.</p>}
        {err && <p className="yp-err">{err}</p>}
        {!tour && !l && !err && <p className="yp-empty">Yükleniyor…</p>}
        {l && <ul className="yp-past">{l.map((x, i) => <li key={x.sha}><span><b>{x.msg}</b><small>{when(x.date)}{i === 0 ? " · şu anki sürüm" : ""}</small></span>{i > 0 && <button className="yp-btn yp-btn--soft" disabled={!!busy} onClick={async () => { setBusy(x.sha); setErr(""); try { onRestore((await readContent(token, x.sha)).content, x.date); } catch (e) { setErr(e.status ? e.message : "Bu sürüm panelden önceki biçimde kaydedilmiş, açılamıyor."); } setBusy(""); }}>{busy === x.sha ? "Alınıyor…" : "Taslağa al"}</button>}</li>)}</ul>}
      </section>
    </>
  );
}

function Account({ token, tour, name, say, onAcc, setToken, onLock }) {
  const [n, setN] = useState(name);
  const [f, setF] = useState({ old: "", a: "", b: "", key: "", kp: "" });
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  const [sure, setSure] = useState(false);
  const s = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const run = (k, fn) => async (e) => { e.preventDefault(); setErr({}); setBusy(true); try { await fn(); } catch (x) { setErr({ [k]: x.message }); } setBusy(false); };
  const test = (p) => unlock(p).catch(() => { throw new Error("Mevcut şifre yanlış."); });
  if (tour) return <div className="yp-head"><h1>Hesabım</h1><p>Ad, şifre ve erişim anahtarı ayarları giriş yapınca burada görünür.</p></div>;
  return (
    <>
      <div className="yp-head"><h1>Hesabım</h1><p>Bu ayarlar yalnızca bu cihaz için geçerlidir.</p></div>
      <form className="yp-card" onSubmit={run("n", async () => { if (n.trim().length < 2) throw new Error("Adınızı yazın."); renameAccount(n.trim()); onAcc(); say("Adınız güncellendi."); })}>
        <h2>Ad</h2>
        <label className="yp-field"><span className="yp-field__l">Panelde görünen ad</span><input value={n} onChange={(e) => setN(e.target.value)} autoComplete="name" /></label>
        {err.n && <p className="yp-err">{err.n}</p>}<button className="yp-btn yp-btn--soft" disabled={busy || n === name}>Adı kaydet</button>
      </form>
      <form className="yp-card" onSubmit={run("p", async () => { if (f.a.length < 10) throw new Error("Yeni şifre en az 10 karakter olmalı."); if (f.a !== f.b) throw new Error("Yeni şifreler aynı değil."); await test(f.old); await saveAccount(name, f.a, token); setF({ old: "", a: "", b: "", key: "", kp: "" }); say("Şifreniz değişti."); })}>
        <h2>Şifre</h2>
        <label className="yp-field"><span className="yp-field__l">Mevcut şifre</span><input type="password" value={f.old} onChange={s("old")} autoComplete="current-password" /></label>
        <label className="yp-field"><span className="yp-field__l">Yeni şifre</span><input type="password" value={f.a} onChange={s("a")} autoComplete="new-password" /><small className="yp-field__h">En az 10 karakter.</small></label>
        <label className="yp-field"><span className="yp-field__l">Yeni şifre, tekrar</span><input type="password" value={f.b} onChange={s("b")} autoComplete="new-password" /></label>
        {err.p && <p className="yp-err">{err.p}</p>}<button className="yp-btn yp-btn--soft" disabled={busy || !f.old || !f.a}>Şifreyi değiştir</button>
      </form>
      <form className="yp-card" onSubmit={run("k", async () => { const t = f.key.trim(); await test(f.kp); await readContent(t); await checkWrite(t); await saveAccount(name, f.kp, t); setToken(t); setF({ old: "", a: "", b: "", key: "", kp: "" }); say("Erişim anahtarı yenilendi."); })}>
        <h2>Erişim anahtarı</h2><p className="yp-card__d">Süresi dolduğunda İpekyolu Media'dan aldığınız yeni anahtarı buraya girin.</p>
        <label className="yp-field"><span className="yp-field__l">Yeni anahtar</span><input type="password" value={f.key} onChange={s("key")} autoComplete="off" /></label>
        <label className="yp-field"><span className="yp-field__l">Şifreniz</span><input type="password" value={f.kp} onChange={s("kp")} autoComplete="current-password" /></label>
        {err.k && <p className="yp-err">{err.k}</p>}<button className="yp-btn yp-btn--soft" disabled={busy || !f.key || !f.kp}>Anahtarı yenile</button>
      </form>
      <section className="yp-card">
        <h2>Oturum</h2>
        <div className="yp-row"><button className="yp-btn yp-btn--soft" onClick={() => onLock()}><Ico n="lock" /> Paneli kilitle</button>
          {sure ? <><button className="yp-btn yp-btn--del" onClick={async () => { await clearDraft(); removeAccount(); onLock("Bu cihazdaki kayıt silindi."); }}>Kaydı ve taslağı sil</button><button className="yp-btn yp-btn--text" onClick={() => setSure(false)}>Vazgeç</button></> : <button className="yp-btn yp-btn--text" onClick={() => setSure(true)}>Bu cihazdan kaldır</button>}</div>
      </section>
    </>
  );
}

function Preview({ doc, b, onClose }) {
  const fr = useRef(null), box = useRef(null);
  const [ready, setReady] = useState(0);
  const [phone, setPhone] = useState(false);
  const [size, setSize] = useState({ w: 400, h: 600 });
  useEffect(() => { const o = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height })); o.observe(box.current); return () => o.disconnect(); }, []);
  useEffect(() => { const f = (e) => { if (e.origin === location.origin && e.source === fr.current?.contentWindow && e.data?.type === "yh-hazir") setReady((x) => x + 1); }; window.addEventListener("message", f); return () => window.removeEventListener("message", f); }, []);
  const post = (m) => fr.current?.contentWindow?.postMessage(m, location.origin);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      const keys = Object.keys(doc.thumbs);
      const swap = (v) => (typeof v === "string" ? doc.thumbs[v] || v : Array.isArray(v) ? v.map(swap) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x)])) : v);
      post({ type: "yh-icerik", icerik: keys.length ? swap(doc.draft) : doc.draft });
    }, 120);
    return () => clearTimeout(t);
  }, [doc.draft, doc.thumbs, ready]);
  useEffect(() => { if (ready) post({ type: "yh-git", path: b?.go || "/", hash: b?.hash }); }, [b?.id, ready]);
  const w = phone ? 390 : 1280, k = Math.min(1, size.w / w);
  const legal = b?.id === "politikalar";
  return (
    <aside className="yp-pv" aria-label="Canlı önizleme">
      <div className="yp-pv__bar"><b>Canlı önizleme</b>
        {legal && <select aria-label="Önizlenen metin" onChange={(e) => post({ type: "yh-git", path: e.target.value })}><option value="/kvkk-aydinlatma-metni">KVKK</option><option value="/acik-riza-metni">Açık rıza</option><option value="/cerez-politikasi">Çerez</option></select>}
        <button className={`yp-icon${phone ? "" : " on"}`} aria-label="Bilgisayar görünümü" aria-pressed={!phone} onClick={() => setPhone(false)}><Ico n="desk" /></button><button className={`yp-icon${phone ? " on" : ""}`} aria-label="Telefon görünümü" aria-pressed={phone} onClick={() => setPhone(true)}><Ico n="mobile" /></button>
        <button className="yp-icon yp-pv__x" aria-label="Önizlemeyi kapat" onClick={onClose}><Ico n="close" /></button></div>
      <div className="yp-pv__box" ref={box}><iframe ref={fr} title="Site önizlemesi" src={u("/") + "?onizleme=1"} style={{ width: w, height: size.h / k, transform: `scale(${k})`, marginLeft: Math.max(0, (size.w - w * k) / 2) }} /></div>
    </aside>
  );
}

function Search({ draft, onClose, goto }) {
  const [q, setQ] = useState("");
  const all = useMemo(() => {
    const o = [];
    const list = (b, key, arr, base) => arr.forEach((it, i) => { const L = LISTELER[key]; o.push({ b: b.id, bt: b.t, l: it[L.name] || L.one, v: L.f.map((a) => (a.k === "image" ? "" : it[a.p])).join(" "), p: `${base}.${i}.${L.f.find((a) => a.p === L.name)?.p || L.f[0].p}` }); if (it.items) list(b, key === "services" ? "sitems" : "items", it.items, `${base}.${i}.items`); });
    for (const b of BOLUMLER) {
      o.push({ b: b.id, bt: b.g, l: b.t, v: b.d });
      if (b.list && b.list !== "calcs") list(b, b.list, draft[b.list], b.list);
      for (const g of b.groups || []) for (const a of g.f) o.push({ b: b.id, bt: b.t, l: `${g.t}: ${a.l}`, v: a.k === "image" ? "görsel" : String(gets(draft, a.p) || ""), p: a.p });
    }
    return o;
  }, []);
  const low = (s) => s.toLocaleLowerCase("tr"), w = low(q).split(/\s+/).filter(Boolean);
  const hit = w.length ? all.filter((x) => w.every((k) => low(x.l + " " + x.bt + " " + x.v).includes(k))).sort((a, b) => Number(low(b.l).includes(w[0])) - Number(low(a.l).includes(w[0]))).slice(0, 12) : all.filter((x) => !x.p);
  return (
    <Modal onClose={onClose}>
      <form className="yp-search" onSubmit={(e) => { e.preventDefault(); if (hit[0]) goto(hit[0].b, hit[0].p); }}><Ico n="search" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Slogan, kitap adı, telefon…" aria-label="Panelde ara" /></form>
      <ul className="yp-lines yp-hits">{hit.map((x, i) => <li key={i}><button onClick={() => goto(x.b, x.p)}><b>{x.l}</b><span>{x.p ? x.v.slice(0, 90) || x.bt : x.v}</span></button></li>)}{!hit.length && <li className="yp-empty">Eşleşen bir şey bulunamadı.</li>}</ul>
    </Modal>
  );
}

function Publish({ tour, diff, bad, pub, conflict, onGo, onClose, goto }) {
  const steps = { kayit: 0, hazirlik: 1, tamam: 2 };
  if (pub && pub.s in steps) return (
    <Modal onClose={onClose} title={pub.s === "tamam" ? "Siteniz güncellendi" : "Yayınlanıyor"}>
      <ol className="yp-steps">{["Değişiklikler kaydediliyor", "Site hazırlanıyor", "Yayında"].map((t, i) => <li key={t} className={i < steps[pub.s] || pub.s === "tamam" ? "ok" : i === steps[pub.s] ? "now" : ""}><i>{(i < steps[pub.s] || pub.s === "tamam") && <Ico n="check" s={14} />}</i>{t}</li>)}</ol>
      {pub.s === "hazirlik" && <p>Genellikle 1-2 dakika sürer. Bu pencereyi kapatıp düzenlemeye devam edebilirsiniz.</p>}
      <div className="yp-row">{pub.s === "tamam" && <a className="yp-btn yp-btn--main" href={u("/")} target="_blank" rel="noopener">Siteyi aç</a>}<button className="yp-btn yp-btn--soft" onClick={onClose}>{pub.s === "tamam" ? "Kapat" : "Düzenlemeye devam et"}</button></div>
    </Modal>
  );
  if (pub?.s === "uzun") return <Modal onClose={onClose} title="Yayın beklenenden uzun sürüyor"><p>Değişiklikleriniz kaydedildi. Site birkaç dakika içinde güncellenmezse İpekyolu Media'ya haber verin.</p><button className="yp-btn yp-btn--soft" onClick={onClose}>Kapat</button></Modal>;
  const names = [...new Set(diff.map((d) => d.bt))];
  return (
    <Modal onClose={onClose} title="Değişiklikleri yayınla">
      {pub?.s === "hata" && <p className="yp-err" role="alert">{pub.m}</p>}
      {bad.length > 0 ? <><p>Yayınlamadan önce şunları düzeltin:</p><ul className="yp-lines">{bad.map((x, i) => <li key={i}><button onClick={() => goto(x.b, x.p)}><span>{x.m}</span><Ico n="pen" s={15} /></button></li>)}</ul></>
        : !diff.length ? <p>Yayınlanacak bir değişiklik yok.</p>
        : <><ul className="yp-lines">{diff.map((d, i) => <li key={i}><button onClick={() => goto(d.b)}><b>{d.bt}</b><span>{d.m}</span></button></li>)}</ul>{tour && <p className="yp-note">Gezinti modundasınız. Yayınlamak için erişim anahtarıyla giriş yapın.</p>}{conflict && <p className="yp-note">Önce sayfanın üstündeki uyarıdan güncel hâlini alın veya taslağınızla devam edin.</p>}</>}
      <div className="yp-row"><button className="yp-btn yp-btn--main" disabled={tour || conflict || !!bad.length || !diff.length} onClick={() => onGo(`İçerik güncellendi: ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` ve ${names.length - 3} bölüm` : ""}`)}><Ico n="send" /> Yayınla</button><button className="yp-btn yp-btn--text" onClick={onClose}>Vazgeç</button></div>
    </Modal>
  );
}
