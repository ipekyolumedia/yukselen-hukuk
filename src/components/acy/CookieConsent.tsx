// @ts-nocheck
import { useEffect, useState } from "react";
import { u, useTexts } from "../../lib/site";

const KEY = "yh_cookie";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ ...v, at: new Date().toISOString() })); } catch {} };
export const openCookiePrefs = () => window.dispatchEvent(new Event("yh-cookie-open"));

export function CookieConsent() {
  const tx = useTexts();
  const [show, setShow] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const [c, setC] = useState({ analytics: false, marketing: false });
  useEffect(() => {
    const v = read();
    if (!v) setShow(true); else setC({ analytics: !!v.analytics, marketing: !!v.marketing });
    const open = () => { setShow(true); setPrefs(true); };
    window.addEventListener("yh-cookie-open", open);
    return () => window.removeEventListener("yh-cookie-open", open);
  }, []);
  if (!show || window.__yhPreview) return null;
  const save = (v) => { write({ necessary: true, ...v }); setC(v); setShow(false); setPrefs(false); };
  return (
    <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-title">
      <div className="ck__box">
        <b id="ck-title" className="ck__title">{tx.cookieTitle}</b>
        <p className="ck__text">{tx.cookieText} <a href={u("/cerez-politikasi")}>{tx.cookiePolicyTitle}</a></p>
        {prefs && (
          <div className="ck__prefs">
            <label className="ck__row is-locked"><input type="checkbox" checked disabled /><span><b>Zorunlu</b><small>Sitenin çalışması için gereklidir; kapatılamaz.</small></span></label>
            <label className="ck__row"><input type="checkbox" checked={c.analytics} onChange={(e) => setC({ ...c, analytics: e.target.checked })} /><span><b>Analitik</b><small>Şu anda kullanılmıyor; ileride yalnızca onayınızla etkinleşir.</small></span></label>
            <label className="ck__row"><input type="checkbox" checked={c.marketing} onChange={(e) => setC({ ...c, marketing: e.target.checked })} /><span><b>Pazarlama</b><small>Şu anda kullanılmıyor; ileride yalnızca onayınızla etkinleşir.</small></span></label>
          </div>
        )}
        <div className="ck__btns">
          <button type="button" className="ck__btn ck__btn--primary" onClick={() => save({ analytics: true, marketing: true })}>Tümünü kabul et</button>
          <button type="button" className="ck__btn" onClick={() => save({ analytics: false, marketing: false })}>Yalnızca zorunlu</button>
          {prefs ? (
            <button type="button" className="ck__btn" onClick={() => save(c)}>Seçimi kaydet</button>
          ) : (
            <button type="button" className="ck__btn" onClick={() => setPrefs(true)}>Tercihleri yönet</button>
          )}
        </div>
      </div>
    </div>
  );
}
