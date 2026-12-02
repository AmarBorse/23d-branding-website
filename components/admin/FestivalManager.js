"use client";
import { useEffect, useRef, useState } from "react";
import { uploadImage } from "./upload";

const titleFromFile = (name) => name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim().replace(/\b\w/g, (c) => c.toUpperCase()).slice(0, 80);
const GROUPS = { sample: "Sample designs", custom: "Customised posts" };

// Admin: everything on the Festival Posts page — posts, the two packages, WhatsApp number and festival list.
export default function FestivalManager() {
  const [data, setData] = useState(null);
  const [storage, setStorage] = useState(true);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const fileInput = useRef(null);
  const uploadGroup = useRef("sample");

  useEffect(() => {
    fetch("/api/admin/festival").then((r) => r.json()).then((d) => {
      setStorage(d.storage);
      setData({ whatsapp: d.whatsapp || "", packages: d.packages, festivals: d.festivals || "", posts: d.posts || [] });
    });
  }, []);
  useEffect(() => { if (msg) { const t = setTimeout(() => setMsg(""), 3500); return () => clearTimeout(t); } }, [msg]);
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const change = (fn) => { setData((d) => fn(structuredClone(d))); setDirty(true); };

  const save = async (next = data, okMsg = "Saved. The Festival Posts page is updated.") => {
    setSaving(true); setError("");
    const res = await fetch("/api/admin/festival", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(next) });
    const d = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok) { setError(d.error || "Could not save."); return false; }
    setData({ whatsapp: d.whatsapp, packages: d.packages, festivals: d.festivals, posts: d.posts });
    setDirty(false); setMsg(okMsg);
    return true;
  };

  const pickFiles = (group) => { uploadGroup.current = group; fileInput.current?.click(); };
  const upload = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    setError("");
    const added = [];
    for (let i = 0; i < files.length; i++) {
      setBusy(`Uploading ${i + 1} of ${files.length}…`);
      try {
        const url = await uploadImage(files[i], "festival");
        added.push({ id: `f${Date.now().toString(36)}${i}`, image: url, title: titleFromFile(files[i].name), group: uploadGroup.current });
      } catch (err) { setError(err.message || "Upload failed."); break; }
    }
    setBusy("");
    if (added.length) {
      const next = { ...data, posts: [...data.posts, ...added] };
      setData(next);
      await save(next, `${added.length} post${added.length > 1 ? "s" : ""} added.`);
    }
  };

  const movePost = (id, dir) => change((d) => {
    const i = d.posts.findIndex((p) => p.id === id);
    const g = d.posts[i].group;
    let j = i + dir;
    while (j >= 0 && j < d.posts.length && d.posts[j].group !== g) j += dir;
    if (j >= 0 && j < d.posts.length) [d.posts[i], d.posts[j]] = [d.posts[j], d.posts[i]];
    return d;
  });

  if (!data) return <div className="adm-wrap"><p className="adm-muted">Loading…</p></div>;
  const wa = data.whatsapp.replace(/\D/g, "");
  const waFull = wa.length === 10 ? `91${wa}` : wa;

  return (
    <div className="adm-wrap">
      <div className="adm-top">
        <div>
          <h1>Festival Posts</h1>
          <p className="adm-muted">Posts, package prices and the WhatsApp number for the <a href="/festival-posts" target="_blank" rel="noreferrer" className="adm-link">Festival Posts page ↗</a></p>
        </div>
      </div>
      {msg && <div className="adm-toast">{msg}</div>}
      {!storage && <div className="adm-card adm-warn"><h2>Storage not connected</h2><p>Connect storage first (see the Projects tab). Until then the page shows the default packages.</p></div>}

      {/* WhatsApp */}
      <section className="adm-card">
        <h2>WhatsApp number</h2>
        <label className="adm-field">
          <span>Number with country code</span>
          <small>Visitors tap the WhatsApp buttons to message this number directly. Example: 919876543210 (a 10-digit Indian number also works).</small>
          <input value={data.whatsapp} onChange={(e) => change((d) => { d.whatsapp = e.target.value; return d; })} placeholder="91XXXXXXXXXX" inputMode="numeric" maxLength={20} />
        </label>
        {waFull.length >= 11
          ? <a className="adm-btn" href={`https://wa.me/${waFull}`} target="_blank" rel="noreferrer">Test this number ↗</a>
          : <p className="adm-muted">Until a number is saved, the WhatsApp buttons are hidden on the page.</p>}
      </section>

      {/* Packages */}
      <section className="adm-card">
        <h2>Packages</h2>
        <p className="adm-muted" style={{ marginBottom: "1rem" }}>Change the price, features and note. In the features, start a line with <b>-</b> to show it as “not included” (✕).</p>
        <div className="adm-grid2">
          {data.packages.map((p, i) => (
            <div key={p.id} className="adm-pkg">
              <div className="adm-grid2 adm-grid2--tight">
                <label className="adm-field"><span>Name</span>
                  <input value={p.name} onChange={(e) => change((d) => { d.packages[i].name = e.target.value; return d; })} maxLength={60} /></label>
                <label className="adm-field"><span>Period</span>
                  <input value={p.period} onChange={(e) => change((d) => { d.packages[i].period = e.target.value; return d; })} maxLength={30} placeholder="Yearly" /></label>
              </div>
              <label className="adm-field"><span>Price (₹)</span>
                <div className="adm-price">
                  <b>₹</b>
                  <input type="number" min="0" step="100" value={p.price} onChange={(e) => change((d) => { d.packages[i].price = e.target.value; return d; })} />
                </div>
              </label>
              <label className="adm-field"><span>Features</span><small>One per line</small>
                <textarea rows={7} value={(p.features || []).join("\n")}
                  onChange={(e) => change((d) => { d.packages[i].features = e.target.value.split("\n"); return d; })} /></label>
              <label className="adm-field"><span>Note under the features</span>
                <textarea rows={2} value={p.note || ""} onChange={(e) => change((d) => { d.packages[i].note = e.target.value; return d; })} maxLength={300} /></label>
              <div className="adm-checks">
                <label><input type="checkbox" checked={!!p.featured} onChange={(e) => change((d) => { d.packages[i].featured = e.target.checked; return d; })} /> Highlight as “Most popular”</label>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Posts */}
      <section className="adm-card">
        <div className="adm-top adm-top--tight">
          <h2>Posts <span className="adm-count">{data.posts.length}</span></h2>
          <div className="adm-row">
            <button className="adm-btn adm-btn--primary" onClick={() => pickFiles("sample")} disabled={!!busy || !storage}>+ Add sample designs</button>
            <button className="adm-btn" onClick={() => pickFiles("custom")} disabled={!!busy || !storage}>+ Add customised posts</button>
          </div>
        </div>
        <p className="adm-muted">You can select many images at once. Square images look best. They appear on the page right after uploading.</p>
        {busy && <p className="adm-pdf__step">{busy}</p>}
        <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={upload} />

        {["sample", "custom"].map((g) => {
          const list = data.posts.filter((p) => p.group === g);
          return (
            <div key={g} className="adm-fgroup">
              <h3>{GROUPS[g]} <span className="adm-count">{list.length}</span></h3>
              {!list.length && <p className="adm-muted">None yet.</p>}
              <ul className="adm-fposts">
                {list.map((p, k) => (
                  <li key={p.id}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" />
                    <input className="adm-fposts__title" value={p.title} placeholder="Festival name (optional)" maxLength={80}
                      onChange={(e) => change((d) => { d.posts.find((x) => x.id === p.id).title = e.target.value; return d; })} />
                    <div className="adm-fposts__tools">
                      <button className="adm-icon" onClick={() => movePost(p.id, -1)} disabled={k === 0} aria-label="Move earlier">←</button>
                      <button className="adm-icon" onClick={() => movePost(p.id, 1)} disabled={k === list.length - 1} aria-label="Move later">→</button>
                      <select value={p.group} onChange={(e) => change((d) => { d.posts.find((x) => x.id === p.id).group = e.target.value; return d; })} aria-label="Section">
                        <option value="sample">Sample</option>
                        <option value="custom">Customised</option>
                      </select>
                      <button className="adm-icon adm-danger" aria-label="Delete"
                        onClick={() => { if (confirm("Delete this post?")) change((d) => { d.posts = d.posts.filter((x) => x.id !== p.id); return d; }); }}>✕</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {/* Festival list */}
      <section className="adm-card">
        <h2>List of festivals and special days</h2>
        <label className="adm-field"><small>Separate with commas. Shown as tags near the bottom of the page.</small>
          <textarea rows={5} value={data.festivals} onChange={(e) => change((d) => { d.festivals = e.target.value; return d; })} /></label>
      </section>

      {error && <p className="adm-error adm-error--big">{error}</p>}
      <div className={`adm-savebar ${dirty ? "is-dirty" : ""}`}>
        <span>{dirty ? "You have unsaved changes" : "All changes saved"}</span>
        <button className="adm-btn adm-btn--primary" onClick={() => save()} disabled={saving || !dirty || !storage}>{saving ? "Saving…" : "Save changes"}</button>
      </div>
    </div>
  );
}
