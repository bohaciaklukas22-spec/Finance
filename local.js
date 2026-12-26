/* Aplikácia na ploche: všetko sa ukladá v telefóne (IndexedDB). Appka tu dostane rovnaké volania ako v Claude. */
(() => {
  const DATA = 'data/users/me', CATS = DATA + '/nastavenia/appka/kategorie', subs = [];
  let dbp = null;
  const open = () => dbp ??= new Promise((ok, no) => {
    const r = indexedDB.open('financie', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('docs');
    r.onsuccess = () => { r.result.onclose = r.result.onversionchange = () => { r.result.close(); dbp = null; }; ok(r.result); };
    r.onerror = () => { dbp = null; no(r.error); };
  });
  /* iOS občas preruší spojenie, kým appka spí, preto má každá úloha druhý pokus */
  const tx = async (mode, job, again = true) => {
    try {
      const d = await open();
      return await new Promise((ok, no) => { const t = d.transaction('docs', mode), out = job(t.objectStore('docs')); t.oncomplete = () => ok(out); t.onerror = t.onabort = () => no(t.error || new Error('storage')); });
    } catch (e) { if (!again || e?.name === 'QuotaExceededError') throw e; dbp = null; return tx(mode, job, false); }
  };
  const all = async () => { const o = {}; await tx('readonly', s => { s.openCursor().onsuccess = e => { const c = e.target.result; if (c) { o[c.key] = c.value; c.continue(); } }; }); return o; };
  const up = p => p.slice(0, p.lastIndexOf('/')), last = p => p.slice(p.lastIndexOf('/') + 1);
  const snap = (o, p) => ({ id: last(p), exists: p in o, data: () => o[p], metadata: { fromCache: false } });
  const send = (s, o) => s.cb(s.col ? { docs: Object.keys(o).filter(k => up(k) === s.path).map(k => snap(o, k)), metadata: { fromCache: false } } : snap(o, s.path));
  const fire = async (...paths) => { const o = await all(); for (const s of subs) if (paths.some(p => s.col ? up(p) === s.path : p === s.path)) send(s, o); };
  const listen = (path, col) => (cb, bad) => { const s = { path, col, cb }; subs.push(s); all().then(o => send(s, o)).catch(e => bad?.(e)); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  const doc = p => ({
    id: last(p), onSnapshot: listen(p, false),
    async set(v) { await tx('readwrite', s => { s.put(v, p); }); await fire(p); },
    async delete() { await tx('readwrite', s => { s.delete(p); }); await fire(p); }
  });
  const caps = { db: { doc, collection: c => ({ doc: id => doc(c + '/' + (id || uid())), onSnapshot: listen(c, true) }) }, user: { id: async () => 'me' } };
  window.claude = { use: async k => { await open(); return caps[k] ?? null; } };

  const phone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  window.LOCAL = {
    phone, standalone: navigator.standalone === true || matchMedia('(display-mode: standalone)').matches,
    /* záznamy aj kategórie naraz: buď sa uloží všetko, alebo nič */
    async putAll(records, cats) {
      const paths = records.map(x => DATA + '/' + x.id);
      await tx('readwrite', s => { records.forEach(({ id, ...x }, i) => s.put(x, paths[i])); s.put({ zoznam: cats }, CATS); });
      await fire(CATS, ...paths);
    },
    async save(name, text) {
      const file = new File([text], name, { type: 'application/json' });
      if (phone && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return true; } catch (e) { if (e?.name === 'AbortError') return false; } }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
      return true;
    }
  };
  const root = document.documentElement;
  root.classList.add('local');
  if (navigator.standalone) root.classList.add('ios');
  const size = () => root.style.setProperty('--vh', innerHeight / 100 + 'px');
  size(); addEventListener('resize', size);
  navigator.storage?.persist?.().catch(() => {});

  /* nová verzia sa stiahne na pozadí a appka sa obnoví, keď v nej nič nie je rozpísané */
  if ('serviceWorker' in navigator) {
    const sw = navigator.serviceWorker;
    let had = !!sw.controller, fresh = false, asked = 0;
    const reload = () => { const c = document.body.classList; if (fresh && !c.contains('suma') && !c.contains('nova') && !c.contains('zal') && !document.querySelector('#menu.open')) location.reload(); };
    const look = () => sw.getRegistration().then(r => r?.update()).catch(() => {});
    sw.addEventListener('controllerchange', () => { if (had) { fresh = true; reload(); } had = true; });
    sw.register('sw.js', { updateViaCache: 'none' }).then(() => { asked = Date.now(); }).catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.hidden) return; reload(); if (Date.now() - asked > 6e4) { asked = Date.now(); look(); } });
  }
})();
