{
// Ikony kategórií
const ICONS = {
  kosik: '<path d="M12 15h30l-4 16H16z"/><path d="M4 8h6l6 23h22"/><circle fill="#191b1a" cx="19" cy="39" r="3"/><circle fill="#191b1a" cx="35" cy="39" r="3"/>',
  dom: '<path d="M10 22v19h28V22L24 9z"/><path d="M5 25 24 7l19 18"/><path fill="#191b1a" d="M20 41V29h8v12"/>',
  auto: '<path d="M6 34V24l5-3 4-10h18l4 10 5 3v10z"/><path fill="#191b1a" d="M14 21l3-6h14l3 6z"/><circle fill="#191b1a" cx="14" cy="35" r="4"/><circle fill="#191b1a" cx="34" cy="35" r="4"/>',
  pribor: '<path d="M10 6v10a6 6 0 0 0 12 0V6M16 6v36"/><path d="M34 42V6c-6 3-8 12-7 20h7"/>',
  listok: '<path d="M5 13h38v7a4 4 0 0 0 0 8v7H5v-7a4 4 0 0 0 0-8z"/><path fill="#191b1a" d="M20 18v12l10-6z"/>',
  srdce: '<path d="M24 41C10 31 5 25 5 17a9.500 9.500 0 0 1 19-3 9.500 9.500 0 0 1 19 3c0 8-5 14-19 24z"/><path d="M24 18v12M18 24h12"/>',
  tricko: '<path d="M17 7 5 14l4 9 5-2v20h20V21l5 2 4-9-12-7c-2 6-12 6-14 0z"/>',
  darcek: '<path d="M8 21h32v20H8z"/><path d="M5 13h38v8H5z"/><path d="M24 13v28M24 13c-12 0-11-9-6-8 4 1 6 8 6 8s2-7 6-8c5-1 6 8-6 8z"/>',
  kava: '<path d="M8 18h26v12a10 10 0 0 1-10 10h-6a10 10 0 0 1-10-10zM34 21h3a5 5 0 0 1 0 10h-3M16 6v5M26 6v5"/>',
  pivo: '<path d="M9 14h22v24a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4zM31 19h5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-5M16 22v12M24 22v12M9 14a5 5 0 0 1 5-7 7 7 0 0 1 12 0 5 5 0 0 1 5 7"/>',
  palivo: '<path d="M8 42V9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v33M5 42h26M13 12h10v8H13zM28 26h4a3 3 0 0 1 3 3v6a3.5 3.5 0 0 0 7 0V17l-7-7"/>',
  autobus: '<rect x="8" y="6" width="32" height="30" rx="5"/><path d="M8 24h32M14 36v5M34 36v5M15 30h1M32 30h1"/>',
  lietadlo: '<path d="M43 5 5 20l15 6 6 17zM43 5 20 26"/>',
  ziarovka: '<path d="M17 34c0-5-7-8-7-17a14 14 0 0 1 28 0c0 9-7 12-7 17zM18 41h12"/>',
  telefon: '<rect x="13" y="5" width="22" height="38" rx="4"/><path d="M21 37h6"/>',
  kluc: '<path d="M30 6a11 11 0 0 0-9 15L6 36l6 6 15-15a11 11 0 0 0 14-14l-7 7-6-6 7-7a11 11 0 0 0-5-1z"/>',
  labka: '<circle cx="10" cy="22" r="4"/><circle cx="19" cy="12" r="4"/><circle cx="29" cy="12" r="4"/><circle cx="38" cy="22" r="4"/><path d="M24 22c-6 0-11 7-11 12 0 4 3 6 6 5 3-1 7-1 10 0 3 1 6-1 6-5 0-5-5-12-11-12z"/>',
  cinka: '<path d="M14 24h20M14 12v24M34 12v24M7 18v12M41 18v12"/>',
  hra: '<path d="M15 14h18a10 10 0 0 1 10 10c0 8-3 13-7 13-4 0-5-5-8-5h-8c-3 0-4 5-8 5s-7-5-7-13a10 10 0 0 1 10-10zM12 23h8M16 19v8M31 20h.1M35 26h.1"/>',
  hudba: '<path d="M17 36V10l23-5v26"/><circle cx="11" cy="36" r="6"/><circle cx="34" cy="31" r="6"/>',
  kniha: '<path d="M24 13C19 9 12 8 5 9v29c7-1 14 0 19 4 5-4 12-5 19-4V9c-7-1-14 0-19 4zM24 13v29"/>',
  noznice: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="36" r="6"/><path d="M17 16l25 22M17 32l25-22"/>',
  tabletka: '<path d="M9 25 25 9a9.900 9.900 0 0 1 14 14L23 39A9.900 9.900 0 0 1 9 25zM17 17l14 14"/>',
  sporenie: '<ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v12c0 3 6 5 14 5s14-2 14-5V12M10 24v12c0 3 6 5 14 5s14-2 14-5V24"/>',
};
const ICON_NAMES = { kosik: 'Košík', dom: 'Dom', auto: 'Auto', pribor: 'Príbor', listok: 'Lístok', srdce: 'Zdravie', tricko: 'Tričko', darcek: 'Darček', kava: 'Káva', pivo: 'Pivo', palivo: 'Palivo', autobus: 'Autobus', lietadlo: 'Cestovanie', ziarovka: 'Žiarovka', telefon: 'Telefón', kluc: 'Kľúč', labka: 'Labka', cinka: 'Činka', hra: 'Hra', hudba: 'Hudba', kniha: 'Kniha', noznice: 'Nožnice', tabletka: 'Tabletka', sporenie: 'Mince' };
const MAX_CATS = 12;
// Základné kategórie; vlastný zoznam z databázy ich nahradí. Zmazané ostávajú v zozname kvôli histórii.
const START_CATS = [
  { nazov: 'Potraviny', farba: '#ffca3a', ikona: 'kosik' },
  { nazov: 'Bývanie', farba: '#56dd97', ikona: 'dom' },
  { nazov: 'Doprava', farba: '#62a8f5', ikona: 'auto' },
  { nazov: 'Reštaurácie', farba: '#ff9152', ikona: 'pribor' },
  { nazov: 'Zábava', farba: '#ee61b5', ikona: 'listok' },
  { nazov: 'Zdravie', farba: '#ff6b6b', ikona: 'srdce' },
  { nazov: 'Oblečenie', farba: '#4fd3d3', ikona: 'tricko' },
  { nazov: 'Ostatné', farba: '#a585f7', ikona: 'darcek' }
];
let catList = START_CATS;
const items0 = []; // [názov, farba, obrázok, zmazaná, budget v centoch na mesiac]
const liveCats = () => items0.filter(c => !c[3]);
function readCats(list) {
  catList = list.filter(k => k && k.nazov);
  items0.splice(0, items0.length, ...catList.map(k => [String(k.nazov), /^#[0-9a-f]{6}$/i.test(k.farba) ? k.farba : '#a585f7', Object.hasOwn(ICONS, k.ikona) ? ICONS[k.ikona] : ICONS.darcek, !!k.zmazana, Number(k.budget) > 0 ? Math.round(Number(k.budget)) : 0]));
}
readCats(START_CATS);

const menu = document.getElementById('menu'), main = document.getElementById('main'), info = document.getElementById('info');

// Toľko krúžkov, koľko je kategórií
function drawRing() {
menu.querySelectorAll('.item:not(.prijem)').forEach(e => e.remove());
const live = liveCats();
menu.classList.toggle('vela', live.length > 10);
live.forEach(([label, color, icon], i) => {
  const a = i / live.length * 2 * Math.PI - Math.PI / 2;
  const b = document.createElement('button');
  b.className = 'item';
  b.style.setProperty('--c', color);
  b.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon + '</svg>';
  b.setAttribute('aria-label', label);
  b.style.setProperty('--x', Math.cos(a).toFixed(4));
  b.style.setProperty('--y', Math.sin(a).toFixed(4));
  b.addEventListener('click', () => {
    clearHit();
    b.classList.add('hit');
    openSum({ typ: 'vydavok', nazov: label, color, icon });
  });
  menu.append(b);
});
}
drawRing();

// Bočný panel, zatiaľ prázdny
const profil = document.getElementById('profil'), panel = document.getElementById('panel');
function setPanel(open) {
  if (open) setOpen(false);
  document.body.classList.toggle('panel', open);
  panel.inert = !open;
  profil.setAttribute('aria-expanded', open);
  (open ? document.getElementById('zavri') : profil).focus({ preventScroll: true });
}
profil.addEventListener('click', () => {
  profil.classList.remove('klik');
  void profil.offsetWidth; // aby sa animácia spustila pri každom kliku
  profil.classList.add('klik');
  setPanel(panel.inert);
});
document.addEventListener('click', e => { if (!panel.inert && !e.target.closest('#panel,button')) setPanel(false); });
document.getElementById('zavri').addEventListener('click', () => setPanel(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.inert) setPanel(false); });
// Potiahnutie prstom doľava panel zavrie
let sx = 0, sy = 0;
panel.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
panel.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (dx < -60 && Math.abs(dx) > Math.abs(dy) * 1.5) setPanel(false);
});

// Príjem: samostatný krúžok dole v strede
const incomeIcon = '<circle cx="24" cy="24" r="18"/><path d="M24 14v19M16 26l8 8 8-8"/>';
const inc = document.createElement('button');
inc.className = 'item prijem';
inc.setAttribute('aria-label', 'Príjem');
inc.style.setProperty('--c', '#56dd97');
inc.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + incomeIcon + '</svg>';
inc.addEventListener('click', () => {
  clearHit();
  inc.classList.add('hit');
  openSum({ typ: 'prijem', nazov: 'Príjem', color: '#56dd97', icon: incomeIcon });
});
menu.append(inc);

function clearHit() { menu.querySelectorAll('.hit').forEach(e => e.classList.remove('hit')); }
function setOpen(open) {
  menu.classList.toggle('open', open);
  main.setAttribute('aria-expanded', open);
  document.getElementById('obsah').inert = document.getElementById('domov').inert = open;
  main.setAttribute('aria-label', open ? 'Zavrieť menu' : 'Otvoriť menu');
  info.textContent = '';
  clearHit();
}
main.addEventListener('click', () => { if (!panel.inert) setPanel(false); setOpen(!menu.classList.contains('open')); });
document.addEventListener('click', e => { if (!e.target.closest('button') && menu.classList.contains('open')) setOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); main.focus(); } });

// ---------- Zadanie sumy ----------
const $ = id => document.getElementById(id);
const sheet = $('suma'), out = $('kolko'), saveBtn = $('uloz'), err = $('chyba'), note = $('poznamka');
const eur = new Intl.NumberFormat('sk-SK', { style: 'currency', currency: 'EUR' });
const money = cents => eur.format(cents / 100);
let what = null, typed = '', saving = false;
let store = null;      // kolekcia v databáze, alebo pamäť, keď databáza nie je
let ready = false, items = [], toastTimer, resume = null;

const SIGN = { '+': '+', '-': '−', '*': '×', '/': '÷' }, NAME = { '+': 'Plus', '-': 'Mínus', '*': 'Krát', '/': 'Delené' };
$('klavesy').innerHTML = [...'123/456*789-,0<+'].map(k => k === '<'
  ? '<button data-k="<" aria-label="Zmazať znak"><svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5h13v16H9l-7-8zM12 10l6 6M18 10l-6 6"/></svg></button>'
  : SIGN[k] ? '<button class="op" data-k="' + k + '" aria-label="' + NAME[k] + '">' + SIGN[k] + '</button>'
  : '<button data-k="' + k + '">' + k + '</button>').join('');

// Kalkulačka: typed je napr. "11-4" alebo "3*2,50+1"; krát a delené majú prednosť
let done = false; // práve vypočítané, ďalšia číslica začne nové číslo
const isExpr = () => /[-+*/]/.test(typed);
function calc() { // výsledok v centoch, NaN pri delení nulou
  const parts = typed.replace(/[-+*/]$/, '').split(/([-+*/])/);
  const num = t => Number(t.replace(',', '.')) || 0;
  let sum = 0, term = num(parts[0]);
  for (let i = 1; i < parts.length; i += 2) {
    const n = num(parts[i + 1]);
    if (parts[i] === '*') term *= n;
    else if (parts[i] === '/') term = n ? term / n : NaN;
    else { sum += term; term = parts[i] === '-' ? -n : n; }
  }
  return Math.round(Number(((sum + term) * 100).toFixed(4)));
}
function cents() {
  const c = calc();
  return c > 0 && c <= 999999999 ? c : 0;
}
const pretty = n => { const [a, b] = n.split(','); return Number(a || 0).toLocaleString('sk-SK') + (b === undefined ? '' : ',' + b); };
function showSum() {
  const expr = isExpr(), t = expr ? typed.split(/([-+*/])/).map(p => SIGN[p] ? ' ' + SIGN[p] + ' ' : p && pretty(p)).join('') : pretty(typed) + ' €';
  out.textContent = t;
  out.style.fontSize = t.length > 26 ? '20px' : t.length > 18 ? '26px' : t.length > 12 ? '34px' : '';
  out.classList.toggle('nic', !typed);
  const full = /[-+*/][\d,]+$/.test(typed), c = calc();
  $('nahlad').textContent = full && !Number.isNaN(c) ? '= ' + money(c) : '';
  $('rovna').disabled = saving || !full;
  saveBtn.disabled = saving || !ready || !cents() || (expr && !full);
  saveBtn.textContent = saving ? 'Ukladám…' : !ready ? 'Načítavam…' : what && what.old ? 'Uložiť zmeny' : what && what.typ === 'budget' ? 'Uložiť budget' : what && what.typ === 'prijem' ? 'Uložiť príjem' : 'Uložiť výdavok';
}
function equals() {
  if (saving || !/[-+*/][\d,]+$/.test(typed)) return;
  const c = calc();
  if (Number.isNaN(c)) { err.textContent = 'Nulou sa deliť nedá.'; return; }
  if (c <= 0) { err.textContent = 'Výsledok musí byť väčší ako 0.'; return; }
  if (c > 999999999) { err.textContent = 'Suma je príliš veľká.'; return; }
  typed = plain(c);
  done = true;
  showSum();
}
function press(k) {
  if (saving) return;
  const last = typed.split(/[-+*/]/).pop(), head = typed.slice(0, typed.length - last.length);
  if (k === '<') typed = typed.slice(0, -1);
  else if (SIGN[k]) {
    if (!typed) return;
    if (last) { if (typed.length < 30) typed = typed.replace(/,$/, '') + k; }
    else typed = typed.slice(0, -1) + k;
  } else {
    if (done) typed = '';
    const n = done ? '' : last, h = done ? '' : head;
    const [a, b] = n.split(',');
    if (k === ',') { if (!n.includes(',')) typed = h + (n || '0') + ','; }
    else if (typed.length >= 32 || (b !== undefined ? b.length >= 2 : a.length >= 7)) return;
    else typed = h + (n === '0' ? k : n + k);
  }
  done = false;
  err.textContent = '';
  showSum();
}
function drawTitle() {
  const h = $('nazov');
  h.textContent = '';
  let box = h;
  if (what.old && what.typ !== 'prijem') { // pri úprave sa ťuknutím otvorí výber kategórie
    box = document.createElement('button');
    box.setAttribute('aria-label', 'Zmeniť kategóriu, teraz ' + what.nazov);
    box.setAttribute('aria-expanded', sheet.classList.contains('vyber'));
    box.addEventListener('click', () => box.setAttribute('aria-expanded', sheet.classList.toggle('vyber')));
    h.append(box);
  }
  box.innerHTML = what.icon ? '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + what.icon + '</svg>' : '';
  box.append(what.titul || what.nazov);
  if (box !== h) box.insertAdjacentHTML('beforeend', '<svg class="sipka" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 7 7 7 7-7"/></svg>');
  h.style.setProperty('--c', what.color);
  for (const b of $('kategorie').children) b.setAttribute('aria-pressed', b.dataset.n === what.nazov);
}
function showDate() {
  const d = new Date($('kedy').value);
  $('kedytext').textContent = isNaN(d) ? 'Dátum a čas' : dateFmt.format(d) + ', ' + timeFmt.format(d);
}
for (const t of ['input', 'change']) $('kedy').addEventListener(t, showDate);
$('kedy').addEventListener('click', () => { try { $('kedy').showPicker(); } catch {} });
function openSum(w, start = '', text = '') {
  what = w; typed = start; done = !!(w.old || w.budget); note.value = text; err.textContent = '';
  sheet.classList.toggle('zmena', !!w.old);
  sheet.classList.remove('vyber');
  sheet.classList.toggle('budget', w.typ === 'budget');
  sheet.classList.toggle('mabudget', !!w.budget);
  $('kos').setAttribute('aria-label', w.typ === 'budget' ? 'Zrušiť budget' : 'Zmazať záznam');
  drawTitle();
  document.body.classList.add('suma');
  sheet.inert = false;
  for (const e of [menu, profil, $('karta'), $('domov'), $('obsah')]) e.inert = true;
  showSum();
  sheet.scrollTop = 0;
  sheet.focus({ preventScroll: true });
}
const two = n => String(n).padStart(2, '0');
const localTime = d => d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + 'T' + two(d.getHours()) + ':' + two(d.getMinutes());
const plain = c => c % 100 ? (c / 100).toFixed(2).replace('.', ',') : String(c / 100);
// Úprava zapísaného záznamu z histórie alebo kalendára
function openEdit(x) {
  const cat = items0.find(c => c[0] === x.kategoria), d = new Date(x.kedy);
  $('kedy').value = isNaN(d) ? '' : localTime(d);
  showDate();
  openSum({ typ: x.typ, nazov: String(x.kategoria || ''), color: cat ? cat[1] : '#56dd97', icon: cat ? cat[2] : incomeIcon, old: x }, plain(Number(x.centy) || 0), String(x.poznamka || ''));
}
function drawChips() {
$('kategorie').textContent = '';
for (const [n, c, icon] of liveCats()) {
  const b = document.createElement('button');
  b.dataset.n = n;
  b.setAttribute('aria-label', n);
  b.style.setProperty('--c', c);
  b.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon + '</svg>';
  b.addEventListener('click', () => { if (saving) return; Object.assign(what, { nazov: n, color: c, icon }); sheet.classList.remove('vyber'); drawTitle(); $('nazov').firstChild.focus({ preventScroll: true }); });
  $('kategorie').append(b);
}
}
drawChips();
function closeSum() {
  what = null;
  document.body.classList.remove('suma');
  sheet.inert = true;
  for (const e of [menu, profil, $('karta'), $('domov'), $('obsah')]) e.inert = false;
  $('obsah').inert = $('domov').inert = menu.classList.contains('open');
  clearHit();
}
function toast(text, undo) {
  clearTimeout(toastTimer);
  info.textContent = text;
  if (undo) {
    const b = document.createElement('button');
    b.textContent = 'Vrátiť';
    b.addEventListener('click', undo);
    info.append(b);
  }
  toastTimer = setTimeout(() => { info.textContent = ''; }, 7000);
}
const undoable = fn => async () => { try { await fn(); toast('Vrátené späť'); } catch { toast('Nepodarilo sa vrátiť'); } };
async function save() {
  if (saveBtn.disabled) return;
  if (what.typ === 'budget') return saveBudget(what, cents());
  const w = what, c = cents(), text = note.value.trim(), old = w.old;
  let kedy = old ? old.kedy : new Date().toISOString();
  if (old) {
    const d = new Date($('kedy').value), was = new Date(old.kedy);
    if (!isNaN(d) && (isNaN(was) || localTime(was) !== $('kedy').value)) kedy = d.toISOString();
  }
  const { id, poznamka, ...rest } = old || {};
  const x = { ...rest, typ: w.typ, kategoria: w.nazov, centy: c, kedy, ...(text && { poznamka: text }) };
  note.blur();
  saving = true; showSum();
  try {
    const newId = await store.put(id, x);
    saving = false;
    if (what === w) { closeSum(); setOpen(false); }
    info.style.setProperty('--c', w.color);
    if (old) toast('Zmena uložená', undoable(() => store.put(id, { ...rest, ...(poznamka && { poznamka }) })));
    else toast(w.nazov + ' ' + money(c), undoable(() => store.del(newId)));
  } catch {
    saving = false;
    if (what) { showSum(); err.textContent = 'Nepodarilo sa uložiť. Skús to znova.'; }
  }
}
$('kos').addEventListener('click', async () => {
  if (what && what.typ === 'budget') return saveBudget(what, 0);
  if (saving || !what || !what.old) return;
  const w = what, { id, ...x } = w.old;
  saving = true; showSum();
  try {
    await store.del(id);
    saving = false;
    if (what === w) closeSum();
    info.style.setProperty('--c', w.color);
    toast('Záznam zmazaný', undoable(() => store.put(id, x)));
  } catch {
    saving = false;
    if (what) { showSum(); err.textContent = 'Nepodarilo sa zmazať. Skús to znova.'; }
  }
});
$('klavesy').addEventListener('click', e => { const b = e.target.closest('button'); if (b) press(b.dataset.k); });
saveBtn.addEventListener('click', save);
$('rovna').addEventListener('click', equals);
$('zrus').addEventListener('click', closeSum);
$('clona').addEventListener('click', e => { e.stopPropagation(); if (draft) closeNew(); else closeSum(); });
sheet.addEventListener('click', e => e.stopPropagation());
document.addEventListener('keydown', e => {
  if (!what) return;
  if (e.target.matches && e.target.matches('#suma input') && e.key !== 'Escape') { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.target.blur(); } return; }
  const k = { '.': ',', Backspace: '<', x: '*', ':': '/' }[e.key] || e.key;
  if (/^[-0-9,<+*/]$/.test(k)) { e.preventDefault(); press(k); }
  else if (k === '=') { e.preventDefault(); equals(); }
  else if (k === 'Enter' && !(e.target.closest && e.target.closest('#suma button'))) { e.preventDefault(); isExpr() ? equals() : save(); }
  else if (k === 'Escape') { e.stopImmediatePropagation(); closeSum(); }
}, true);

// ---------- História v bočnom paneli ----------
let kind = 'vydavok', shown = 60;
const dateFmt = new Intl.DateTimeFormat('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('sk-SK', { hour: '2-digit', minute: '2-digit' });
const add = (parent, tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; parent.append(e); return e; };
const newest = (a, b) => String(b.kedy).localeCompare(String(a.kedy));
function addRow(list, x, withDate) {
  const li = add(list, 'li'), head = add(li, 'div'), cat = items0.find(c => c[0] === x.kategoria);
  head.style.setProperty('--c', cat ? cat[1] : '#56dd97');
  head.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (cat ? cat[2] : incomeIcon) + '</svg>';
  add(head, 'span', String(x.kategoria || ''));
  add(li, 'b', (x.typ === 'prijem' ? '+' : '−') + money(Number(x.centy) || 0));
  const d = new Date(x.kedy);
  if (!isNaN(d)) { const t = add(li, 'time', (withDate ? dateFmt.format(d) + ' ' : '') + timeFmt.format(d)); t.dateTime = d.toISOString(); }
  if (x.poznamka) add(li, 'p', String(x.poznamka));
  const b = add(li, 'button');
  b.className = 'uprav';
  b.setAttribute('aria-label', 'Upraviť ' + x.kategoria + ' ' + money(Number(x.centy) || 0));
  b.addEventListener('click', () => openEdit(x));
}
function drawHistory() {
  const list = $('historia');
  const rows = items.filter(x => (x.typ === 'prijem') === (kind === 'prijem')).sort(newest);
  list.textContent = '';
  if (!rows.length) {
    add(list, 'li', !ready ? 'Načítavam…' : kind === 'prijem' ? 'Zatiaľ žiadne príjmy.' : 'Zatiaľ žiadne výdavky.').className = 'prazdne';
    return;
  }
  for (const x of rows.slice(0, shown)) addRow(list, x, true);
  if (rows.length > shown) {
    const li = add(list, 'li');
    li.className = 'dalsie';
    add(li, 'button', 'Zobraziť staršie').addEventListener('click', () => { shown += 60; drawHistory(); });
  }
}
$('druh').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  kind = b.dataset.t; shown = 60;
  for (const x of $('druh').children) x.setAttribute('aria-pressed', x === b);
  drawHistory();
  $('historia').scrollTop = 0;
});
drawHistory();

// ---------- Kalendár ----------
const monthFmt = new Intl.DateTimeFormat('sk-SK', { month: 'long', year: 'numeric' });
const dayFmt = new Intl.DateTimeFormat('sk-SK', { weekday: 'long', day: 'numeric', month: 'long' });
const cap = t => t[0].toLocaleUpperCase('sk') + t.slice(1);
const key = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); // miestny dátum
let month = new Date(new Date().getFullYear(), new Date().getMonth(), 1), picked = key(new Date());
function byDay() {
  const m = new Map();
  for (const x of items) {
    const d = new Date(x.kedy);
    if (isNaN(d)) continue;
    const k = key(d);
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(x);
  }
  return m;
}
function drawCalendar() {
  const map = byDay(), grid = $('dni'), today = key(new Date()), y = month.getFullYear(), m = month.getMonth();
  $('ktory').textContent = cap(monthFmt.format(month));
  grid.textContent = '';
  const count = new Date(y, m + 1, 0).getDate();
  let chosen = null;
  for (let i = 1; i <= count; i++) {
    const d = new Date(y, m, i), k = key(d), rows = map.get(k) || [], b = add(grid, 'button');
    if (i === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1;
    add(b, 'span', String(i));
    const dots = add(b, 'i'), out = rows.some(x => x.typ !== 'prijem'), inn = rows.some(x => x.typ === 'prijem');
    if (out) add(dots, 'u');
    if (inn) add(dots, 'u').className = 'p';
    b.setAttribute('aria-label', dayFmt.format(d) + (out ? ', výdavky' : '') + (inn ? ', príjmy' : ''));
    b.setAttribute('aria-pressed', k === picked);
    if (k === today) b.className = 'dnes';
    if (k === picked) chosen = d;
    b.dataset.d = i;
  }
  const list = $('zaznamy');
  list.textContent = '';
  $('den').textContent = chosen ? cap(dayFmt.format(chosen)) : '';
  const rows = chosen ? (map.get(picked) || []).slice().sort(newest) : [];
  for (const x of rows) addRow(list, x, false);
  if (!rows.length) add(list, 'li', !ready ? 'Načítavam…' : chosen ? 'V tento deň nič nie je.' : 'V tomto mesiaci nič nie je.').className = 'prazdne';
}
function moveMonth(step) {
  month = new Date(month.getFullYear(), month.getMonth() + step, 1);
  // v aktuálnom mesiaci dnešok, inak posledný deň so záznamom
  const now = new Date(), same = d => d.getFullYear() === month.getFullYear() && d.getMonth() === month.getMonth();
  if (same(now)) picked = key(now);
  else {
    const days = items.map(x => new Date(x.kedy)).filter(d => !isNaN(d) && same(d)).sort((a, b) => b - a);
    picked = days.length ? key(days[0]) : '';
  }
  drawCalendar();
}
$('skor').addEventListener('click', () => moveMonth(-1));
$('neskor').addEventListener('click', () => moveMonth(1));
$('dni').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  picked = key(new Date(month.getFullYear(), month.getMonth(), Number(b.dataset.d)));
  drawCalendar();
  $('dni').querySelector('[aria-pressed=true]').focus({ preventScroll: true });
});
// Potiahnutie po dňoch prepína mesiace (a nezavrie panel)
let gx = 0, gy = 0;
$('dni').addEventListener('touchstart', e => { gx = e.touches[0].clientX; gy = e.touches[0].clientY; }, { passive: true });
$('dni').addEventListener('touchend', e => {
  e.stopPropagation();
  const dx = e.changedTouches[0].clientX - gx, dy = e.changedTouches[0].clientY - gy;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { e.preventDefault(); moveMonth(dx < 0 ? 1 : -1); }
});
// Záložky v paneli otvoria obsah na hlavnej obrazovke
function showView(v) {
  closeDetail();
  document.body.classList.toggle('hist', v === 'hist');
  document.body.classList.toggle('kal', v === 'kal');
  document.body.classList.toggle('skat', v === 'skat');
  document.body.classList.toggle('zal', v === 'zal');
  for (const x of $('volba').children) x.setAttribute('aria-pressed', x.dataset.v === v);
  $('nadpis').textContent = v === 'zal' ? $('zalmeno').textContent : v === 'skat' ? 'Kategórie' : v === 'kal' ? 'Kalendár' : 'História';
  if (v === 'zal') drawBackup(); else if (v === 'skat') drawCats(); else if (v === 'kal') drawCalendar(); else drawHistory();
}
$('volba').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  showView(b.dataset.v);
  setPanel(false);
});
$('zavriobsah').addEventListener('click', () => showView(''));

// ---------- Graf: ako sa vyvíjal zostatok v aktuálnom mesiaci ----------
const axisEur = c => { const e = Math.round(c / 100); return (Math.abs(e) >= 10000 ? (e / 1000).toLocaleString('sk-SK', { maximumFractionDigits: 1 }) + ' tis.' : e.toLocaleString('sk-SK')).replace('-', '−') + ' €'; };
// Čiarový graf jedného mesiaca: points[0] je začiatok mesiaca, points[i] stav na konci dňa i
function makeChart(box, redraw) {
  const svg = box.querySelector('svg'), tip = box.querySelector('.gtip');
  let o = null, x0 = 0, x1 = 0, Y = () => 0;
  const X = d => x0 + d / o.days * (x1 - x0);
  function draw(opt) {
    o = opt; tip.style.display = 'none';
    const w = box.clientWidth, h = box.clientHeight;
    if (!o) { svg.innerHTML = ''; return; }
    if (!w || !h) return;
    const pts = o.points, all = o.limit ? [...pts, o.limit] : pts, min = Math.min(...all), max = Math.max(...all), color = o.color || '#f1f2f1';
    let ticks = [min], lo = min - 1, hi = max + 1;
    if (max > min) {
      const raw = Math.max((max - min) / 3, 100), p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map(k => k * p).find(k => k >= raw * .999);
      lo = Math.floor(min / step) * step; hi = Math.ceil(max / step) * step;
      ticks = [];
      for (let t = lo; t <= hi + 1; t += step) ticks.push(t);
    } else if (o.fromZero) { lo = 0; hi = 1; }
    const labels = ticks.map(axisEur);
    x0 = Math.max(...labels.map(t => t.length)) * 7.4 + 8; x1 = w - 6;
    const top = o.limit ? 20 : 8, bottom = h - 20;
    Y = v => bottom - (v - lo) / (hi - lo) * (bottom - top);
    const line = pts.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join(''), end = pts.length - 1;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('aria-label', o.label);
    svg.innerHTML = ticks.map((t, i) => '<path d="M' + x0 + ' ' + Y(t).toFixed(1) + 'H' + x1 + '" stroke="' + (t === 0 ? '#4b504e' : '#282b2a') + '"/><text x="' + (x0 - 8) + '" y="' + (Y(t) + 4.5).toFixed(1) + '" text-anchor="end">' + labels[i] + '</text>').join('')
      + [1, 10, 20, o.days].map(d => '<text x="' + X(d).toFixed(1) + '" y="' + (h - 2) + '" text-anchor="' + (d === o.days ? 'end' : 'middle') + '">' + d + '.</text>').join('')
      + '<path d="' + line + 'L' + X(end).toFixed(1) + ' ' + bottom + 'L' + x0 + ' ' + bottom + 'Z" fill="' + color + '" opacity=".09"/>'
      + (o.limit ? '<path d="M' + x0 + ' ' + Y(o.limit).toFixed(1) + 'H' + x1 + '" stroke="#dfe2e0" stroke-width="1.5" stroke-dasharray="5 5"/><text x="' + (x0 + 6) + '" y="' + (Y(o.limit) - 6).toFixed(1) + '" style="fill:#dfe2e0;paint-order:stroke;stroke:#161817;stroke-width:4px">Budget</text>' : '')
      + '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'
      + '<path class="ciara" stroke="#7b807e" d=""/>'
      + '<circle class="bod" cx="' + X(end).toFixed(1) + '" cy="' + Y(pts[end]).toFixed(1) + '" r="4.5" fill="' + color + '" stroke="#161817" stroke-width="2"/>';
  }
  // Prstom alebo myšou po grafe: stav v daný deň
  function scrub(e) {
    const dot = svg.querySelector('.bod');
    if (!o || !dot || o.points.length < 2) return;
    const r = box.getBoundingClientRect(), i = Math.max(1, Math.min(o.points.length - 1, Math.round((e.clientX - r.left - x0) / (x1 - x0) * o.days))), x = X(i);
    dot.setAttribute('cx', x); dot.setAttribute('cy', Y(o.points[i]));
    svg.querySelector('.ciara').setAttribute('d', 'M' + x + ' 8V' + (r.height - 20));
    tip.textContent = dateFmt.format(new Date(o.year, o.month, i));
    add(tip, 'b', money(o.points[i]));
    tip.style.display = 'block';
    tip.style.left = (x + 12 + tip.offsetWidth > r.width ? x - 12 - tip.offsetWidth : x + 12) + 'px';
  }
  box.addEventListener('pointerdown', scrub);
  box.addEventListener('pointermove', scrub);
  for (const t of ['pointerleave', 'pointercancel']) box.addEventListener(t, () => { if (tip.style.display === 'block') draw(o); });
  const size = new ResizeObserver(redraw);
  size.observe(box);
  return draw;
}
function drawChart() {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), from = new Date(y, m, 1), to = new Date(y, m + 1, 1), days = new Date(y, m + 1, 0).getDate();
  $('gmesiac').textContent = cap(monthFmt.format(from));
  if (!ready && !items.length) { $('gsuma').textContent = '…'; balanceChart(null); return; }
  // stav pred mesiacom + zmeny po dňoch
  let start = 0, net = 0, last = now.getDate();
  const change = Array(days + 1).fill(0);
  for (const x of items) {
    const d = new Date(x.kedy), c = (Number(x.centy) || 0) * (x.typ === 'prijem' ? 1 : -1);
    if (isNaN(d) || d < from) start += c;
    else if (d < to) { change[d.getDate()] += c; net += c; last = Math.max(last, d.getDate()); }
  }
  const points = [start];
  for (let i = 1; i <= last; i++) points.push(points[i - 1] + change[i]);
  const sum = $('gsuma');
  sum.textContent = (net > 0 ? '+' : net < 0 ? '−' : '') + money(Math.abs(net));
  sum.style.color = net > 0 ? '#56dd97' : net < 0 ? '#ff8d8d' : '#a9aeac';
  sum.setAttribute('aria-label', 'Tento mesiac ' + sum.textContent);
  balanceChart({ points, days, year: y, month: m, label: 'Zostatok počas mesiaca: na začiatku ' + money(start) + ', teraz ' + money(points[last]) });
}
const balanceChart = makeChart($('gplocha'), () => drawChart());
document.addEventListener('visibilitychange', () => { if (!document.hidden) { drawChart(); drawPie(); drawCats(); } }); // nový deň alebo mesiac

// ---------- Kruhový graf: výdavky tohto mesiaca podľa kategórií ----------
let slice = ''; // kategória, na ktorú sa ťuklo v kruhu
function drawPie() {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), ring = $('kruh'), svg = ring.querySelector('svg'), list = $('legenda');
  // všetky kategórie; odstránená len vtedy, keď v nej tento mesiac niečo je
  const rows = items0.map(c => ({ name: c[0], color: c[1], icon: c[2], gone: c[3], sum: spentIn(c[0], y, m).sum })).filter(x => !x.gone || x.sum).sort((a, b) => b.sum - a.sum);
  const total = rows.reduce((t, x) => t + x.sum, 0), used = rows.filter(x => x.sum > 0), R = 50, C = 2 * Math.PI * R;
  if (!used.some(x => x.name === slice)) slice = '';
  svg.textContent = '';
  svg.setAttribute('aria-label', 'Minuté spolu ' + money(total) + (used.length ? ': ' + used.map(x => x.name + ' ' + money(x.sum)).join(', ') : ''));
  const arc = (color, len, at) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    for (const [k, v] of Object.entries({ cx: 60, cy: 60, r: R, stroke: color, 'stroke-dasharray': len + ' ' + (C - len), 'stroke-dashoffset': -at })) e.setAttribute(k, v);
    svg.append(e);
    return e;
  };
  if (!used.length) arc('#2a2d2c', C, 0);
  let at = 0;
  for (const x of used) {
    const len = x.sum / total * C, e = arc(x.color, used.length > 1 ? Math.max(len - 2, 1) : C, at);
    e.setAttribute('class', x.name === slice ? 'cast on' : 'cast');
    e.addEventListener('click', () => { slice = slice === x.name ? '' : x.name; drawPie(); });
    at += len;
  }
  ring.classList.toggle('vybrane', !!slice);
  const mid = $('stred'), on = used.find(x => x.name === slice);
  mid.textContent = '';
  if (!ready && !items.length) add(mid, 'b', '…');
  else {
    add(mid, 'b', money(on ? on.sum : total)).style.fontSize = money(total).length > 11 ? '13px' : '';
    add(mid, 'span', on ? (on.sum / total * 100).toLocaleString('sk-SK', { maximumFractionDigits: on.sum / total < .01 ? 1 : 0 }) + ' %' : cap(new Intl.DateTimeFormat('sk-SK', { month: 'long' }).format(now)));
  }
  list.textContent = '';
  for (const x of rows) {
    const b = add(add(list, 'li'), 'button');
    b.className = !x.sum ? 'nic' : x.name === slice ? 'on' : '';
    b.style.setProperty('--c', x.color);
    b.innerHTML = icon48(x.icon, 3.4);
    add(b, 'span', x.name);
    add(b, 'b', money(x.sum));
    if (x.gone) b.disabled = true;
    else b.addEventListener('click', () => { showView('skat'); openDetail(x.name); });
  }
}

// ---------- Súčty na karte ----------
function totals() {
  drawIntro();
  drawHistory();
  drawCalendar();
  drawChart();
  drawPie();
  drawCats();
  let out = 0, inc = 0;
  for (const x of items) {
    const c = Number(x.centy) || 0;
    if (x.typ === 'prijem') inc += c; else out += c;
  }
  for (const [id, v] of [['zostatok', inc - out], ['vydavky', out], ['prijmy', inc]]) {
    const el = $(id), t = money(v);
    el.textContent = t;
    el.style.fontSize = id === 'zostatok' ? (t.length > 13 ? '22px' : '') : (t.length > 16 ? '14px' : '');
  }
}

// ---------- Správa kategórií ----------
let catsReady = false, catsSaving = false, saveCats = async () => {};
const icon48 = (paths, w = 3) => '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
const samename = (a, b) => a.toLocaleLowerCase('sk') === b.toLocaleLowerCase('sk');
function applyCats(list) {
  readCats(list);
  drawRing(); drawChips(); drawCats(); drawPie(); drawHistory(); drawCalendar();
}
function drawCats() {
  const live = liveCats(), list = $('zoznamkat');
  $('pocet').textContent = live.length + ' z ' + MAX_CATS + ' krúžkov';
  list.textContent = '';
  const now = new Date();
  for (const [n, c, icon, , budget] of live) {
    const li = add(list, 'li'), spent = spentIn(n, now.getFullYear(), now.getMonth()).sum;
    li.style.setProperty('--c', c);
    const go = add(li, 'button');
    go.className = 'otvor';
    go.setAttribute('aria-label', n + ', minuté ' + money(spent) + (budget ? ' z budgetu ' + money(budget) : ''));
    go.innerHTML = icon48(icon);
    const mid = add(go, 'span');
    add(mid, 'b', n);
    add(mid, 'small', money(spent) + (budget ? ' z ' + money(budget) : ' tento mesiac')).className = budget && spent > budget ? 'cez' : '';
    if (budget) add(add(mid, 'i'), 'u').style.width = Math.min(100, spent / budget * 100) + '%';
    if (budget && spent > budget) mid.classList.add('plno');
    go.addEventListener('click', () => openDetail(n));
    const b = add(li, 'button');
    b.className = 'uber';
    b.setAttribute('aria-label', 'Odstrániť ' + n);
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>';
    b.addEventListener('click', () => removeCat(n));
  }
  $('pridajkat').disabled = !catsReady || live.length >= MAX_CATS;
  $('pridajkat').textContent = !catsReady ? 'Načítavam…' : live.length >= MAX_CATS ? 'Viac kategórií sa nezmestí' : 'Pridať kategóriu';
  drawDetail();
}

// ---------- Detail kategórie: budget a graf míňania ----------
let detail = '', dMonth = new Date(); // otvorená kategória a prvý deň zobrazeného mesiaca
function spentIn(n, y, m) {
  const rows = items.filter(x => {
    if (x.typ === 'prijem' || x.kategoria !== n) return false;
    const d = new Date(x.kedy);
    return d.getFullYear() === y && d.getMonth() === m;
  });
  return { rows, sum: rows.reduce((t, x) => t + (Number(x.centy) || 0), 0) };
}
function openDetail(n) {
  const now = new Date();
  detail = n; dMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  drawDetail();
  $('katdetail').scrollTop = 0;
  $('spat').focus({ preventScroll: true });
}
function closeDetail() {
  detail = '';
  $('obsah').classList.remove('det');
  if (document.body.classList.contains('skat')) $('nadpis').textContent = 'Kategórie';
}
function drawDetail() {
  if (!detail) return;
  const cat = liveCats().find(c => c[0] === detail);
  if (!cat) { closeDetail(); return; }
  const [n, color, , , budget] = cat, now = new Date(), y = dMonth.getFullYear(), m = dMonth.getMonth(), days = new Date(y, m + 1, 0).getDate();
  const { rows, sum } = spentIn(n, y, m), box = $('katdetail');
  $('obsah').classList.add('det');
  $('nadpis').textContent = n;
  box.style.setProperty('--c', color);
  $('dktory').textContent = cap(monthFmt.format(dMonth));
  $('dminute').textContent = ready ? money(sum) : '…';
  $('dbudget').textContent = budget ? 'Budget ' + money(budget) : 'Nastaviť budget';
  $('dbudget').disabled = !catsReady;
  const over = budget && sum > budget;
  $('dbar').hidden = $('dstav').hidden = !budget;
  $('dbar').classList.toggle('cez', !!over);
  $('dbar').firstElementChild.style.width = budget ? Math.min(100, sum / budget * 100) + '%' : 0;
  $('dstav').textContent = !budget ? '' : over ? 'Prekročené o ' + money(sum - budget) : 'Ostáva ' + money(budget - sum);
  $('dstav').className = over ? 'cez' : '';
  // súčet výdavkov deň po dni; budúce dni sa nekreslia
  const change = Array(days + 1).fill(0), index = (y - now.getFullYear()) * 12 + m - now.getMonth();
  let last = index < 0 ? days : index === 0 ? now.getDate() : 1;
  for (const x of rows) { const d = new Date(x.kedy).getDate(); change[d] += Number(x.centy) || 0; last = Math.max(last, d); }
  const points = [0];
  for (let i = 1; i <= last; i++) points.push(points[i - 1] + change[i]);
  spendChart({ points, days, year: y, month: m, color, limit: budget, fromZero: true, label: n + ': minuté ' + money(sum) + (budget ? ' z budgetu ' + money(budget) : '') });
  const list = $('dzaznamy');
  list.textContent = '';
  for (const x of rows.slice().sort(newest)) addRow(list, x, true);
  if (!rows.length) add(list, 'li', ready ? 'V tomto mesiaci si tu nič neminul.' : 'Načítavam…').className = 'prazdne';
}
const spendChart = makeChart($('dgraf'), () => drawDetail());
$('spat').addEventListener('click', closeDetail);
for (const [id, step] of [['dskor', -1], ['dneskor', 1]]) $(id).addEventListener('click', () => { dMonth = new Date(dMonth.getFullYear(), dMonth.getMonth() + step, 1); drawDetail(); });
function openBudget(n, start, text) {
  const cat = liveCats().find(c => c[0] === n);
  if (cat) openSum({ typ: 'budget', nazov: n, titul: 'Budget na mesiac', color: cat[1], icon: cat[2], budget: cat[4] }, start === undefined ? (cat[4] ? plain(cat[4]) : '') : start);
}
$('dbudget').addEventListener('click', () => openBudget(detail));
// budget 0 znamená zrušený
async function saveBudget(w, c) {
  if (saving || catsSaving) return;
  saving = true; showSum();
  const before = catList;
  const ok = await storeCats(catList.map(k => { if (k.nazov !== w.nazov) return k; const { budget, ...rest } = k; return c ? { ...rest, budget: c } : rest; }));
  saving = false;
  if (!ok) { if (what) { showSum(); err.textContent = 'Nepodarilo sa uložiť. Skús to znova.'; } return; }
  if (what === w) closeSum();
  info.style.setProperty('--c', w.color);
  toast(c ? 'Budget ' + money(c) : 'Budget zrušený', async () => toast(await storeCats(before) ? 'Vrátené späť' : 'Nepodarilo sa vrátiť'));
}
async function storeCats(list) {
  if (catsSaving || !catsReady) return false;
  const before = catList;
  catsSaving = true;
  applyCats(list);
  try { await saveCats(list); return true; }
  catch { applyCats(before); return false; }
  finally { catsSaving = false; }
}
async function removeCat(n) {
  if (catsSaving || !catsReady) return;
  if (liveCats().length < 2) { toast('Jedna kategória musí ostať'); return; }
  const before = catList, color = items0.find(c => c[0] === n)[1];
  if (!await storeCats(catList.map(k => k.nazov === n ? { ...k, zmazana: true } : k))) { toast('Nepodarilo sa odstrániť'); return; }
  info.style.setProperty('--c', color);
  toast(n + ' odstránené', async () => toast(await storeCats(before) ? 'Vrátené späť' : 'Nepodarilo sa vrátiť'));
}
const COLORS = ['#ffca3a', '#ff9152', '#ff6b6b', '#ee61b5', '#a585f7', '#8ea2ff', '#62a8f5', '#4fd3d3', '#56dd97', '#c3dd5b', '#d9b38c', '#c4cad0'];
const nameIn = $('nazovkat'), newSheet = $('novakat');
let draft = null;
for (const c of COLORS) {
  const b = add($('farby'), 'button');
  b.style.setProperty('--c', c); b.dataset.c = c;
  b.setAttribute('aria-label', 'Farba ' + (COLORS.indexOf(c) + 1));
  add(b, 'i');
  b.addEventListener('click', () => { draft.farba = c; drawDraft(); });
}
for (const k of Object.keys(ICONS)) {
  const b = add($('ikony'), 'button');
  b.dataset.i = k;
  b.setAttribute('aria-label', ICON_NAMES[k]);
  b.innerHTML = icon48(ICONS[k]);
  b.addEventListener('click', () => { draft.ikona = k; drawDraft(); });
}
function drawDraft() {
  newSheet.style.setProperty('--c', draft.farba);
  $('ukazka').innerHTML = icon48(ICONS[draft.ikona]);
  for (const b of $('farby').children) b.setAttribute('aria-pressed', b.dataset.c === draft.farba);
  for (const b of $('ikony').children) b.setAttribute('aria-pressed', b.dataset.i === draft.ikona);
  $('ulozkat').disabled = catsSaving || !nameIn.value.trim();
}
const behindNew = () => [menu, profil, $('karta'), $('domov'), $('obsah')];
function openNew(from) {
  // prvá farba a ikona, ktoré ešte nikto nemá
  const live = catList.filter(k => !k.zmazana);
  draft = from || { farba: COLORS.find(c => !live.some(k => k.farba === c)) || COLORS[0], ikona: Object.keys(ICONS).find(i => !live.some(k => k.ikona === i)) };
  nameIn.value = from && from.nazov || '';
  $('chybakat').textContent = '';
  drawDraft();
  document.body.classList.add('nova');
  newSheet.inert = false; newSheet.scrollTop = 0;
  for (const e of behindNew()) e.inert = true;
  newSheet.focus({ preventScroll: true });
}
function closeNew() {
  if (!draft) return;
  draft = null;
  nameIn.blur();
  document.body.classList.remove('nova');
  newSheet.inert = true;
  for (const e of behindNew()) e.inert = false;
}
async function saveNew() {
  const nazov = nameIn.value.trim().replace(/\s+/g, ' '), d = draft;
  if (!nazov || !d || catsSaving) return;
  if (samename(nazov, 'Príjem') || liveCats().some(c => samename(c[0], nazov))) { $('chybakat').textContent = 'Kategória s týmto názvom už je.'; return; }
  // rovnaký názov ako odstránená kategória: vráti sa aj so svojimi záznamami
  const old = catList.find(k => k.zmazana && samename(k.nazov, nazov));
  const k = { nazov: old ? old.nazov : nazov, farba: d.farba, ikona: d.ikona, ...(old && old.budget && { budget: old.budget }) };
  const wait = storeCats([...catList.filter(x => x !== old), k]);
  $('ulozkat').disabled = true;
  if (await wait) {
    if (draft === d) closeNew();
    info.style.setProperty('--c', k.farba);
    toast(k.nazov + ' pridané');
  } else if (draft === d) { drawDraft(); $('chybakat').textContent = 'Nepodarilo sa uložiť. Skús to znova.'; }
}
$('pridajkat').addEventListener('click', () => openNew());
$('zrusnova').addEventListener('click', closeNew);
$('ulozkat').addEventListener('click', saveNew);
nameIn.addEventListener('input', () => { $('chybakat').textContent = ''; drawDraft(); });
nameIn.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) nameIn.blur(); });
newSheet.addEventListener('click', e => e.stopPropagation());
document.addEventListener('keydown', e => { if (draft && e.key === 'Escape') { e.stopImmediatePropagation(); closeNew(); } }, true);

// ---------- Prenos do aplikácie na ploche a záloha ----------
const APP = window.LOCAL; // je len v aplikácii na ploche
if (APP) $('zalmeno').textContent = 'Záloha';
const backupText = () => JSON.stringify({ app: 'financie', v: 1, kedy: new Date().toISOString(), zaznamy: items, kategorie: catList });
const count = n => n + (n === 1 ? ' záznam' : n > 1 && n < 5 ? ' záznamy' : ' záznamov');
function say(text, cls = '') { const e = $('zstav'); if (e) { e.textContent = text; e.className = cls; } }
function drawBackup() {
  const box = $('zaloha');
  box.textContent = '';
  const button = (text, cls, fn) => { const b = add(box, 'button', text); b.className = cls; b.addEventListener('click', fn); return b; };
  if (!APP) {
    add(box, 'p', 'Takto prenesieš všetky záznamy a kategórie do aplikácie Financie na ploche. Tu ostanú tiež.');
    button('Kopírovať údaje', 'hl', async () => {
      if (!ready || !catsReady) { say('Údaje sa ešte načítavajú, skús to o chvíľu.', 'zle'); return; }
      const text = backupText();
      try { await navigator.clipboard.writeText(text); say('Skopírované: ' + count(items.length) + '. Teraz otvor Financie na ploche a ťukni na Vložiť údaje.', 'dobre'); }
      catch {
        say('Skopírovať sa nedá automaticky. Podrž prst na texte nižšie, vyber všetko a skopíruj.', 'zle');
        let t = box.querySelector('textarea');
        if (!t) { t = add(box, 'textarea'); t.id = 'kod'; t.readOnly = true; t.setAttribute('aria-label', 'Údaje na skopírovanie'); }
        t.value = text; t.focus(); t.select();
      }
    });
    add(box, 'p').id = 'zstav';
    $('zstav').setAttribute('role', 'status');
    return;
  }
  add(box, 'p').id = 'zstav';
  $('zstav').setAttribute('role', 'status');
  add(box, 'h2', 'Preniesť údaje z Claude').style.marginTop = '0';
  add(box, 'p', 'V Claude otvor pôvodné financie, v bočnom paneli ťukni na Prenos a skopíruj údaje. Potom sa vráť sem.');
  button('Vložiť údaje', 'hl', async () => {
    let text = $('kod').value.trim();
    if (!text) { try { text = (await navigator.clipboard.readText()).trim(); } catch { say('Vlož údaje do políčka nižšie a ťukni znova.', 'zle'); $('kod').focus(); return; } }
    await restore(text);
  });
  const t = add(box, 'textarea');
  t.id = 'kod'; t.placeholder = 'Ak tlačidlo nevloží údaje samo, vlož ich sem'; t.setAttribute('aria-label', 'Vložené údaje');
  add(box, 'h2', 'Záloha');
  add(box, 'p', 'Údaje sú uložené len v tomto telefóne. Zálohu si odlož do Súborov alebo na iCloud.');
  button('Uložiť zálohu', '', async () => {
    if (!ready || !catsReady) { say('Údaje sa ešte načítavajú, skús to o chvíľu.', 'zle'); return; }
    const d = new Date();
    try { if (await APP.save('financie-' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + '.json', backupText())) say('Záloha: ' + count(items.length) + '.', 'dobre'); }
    catch { say('Zálohu sa nepodarilo uložiť.', 'zle'); }
    $('zaloha').scrollTop = 0;
  });
  const file = add(box, 'input');
  file.type = 'file'; file.accept = '.json,application/json'; file.hidden = true; file.id = 'subor';
  file.addEventListener('change', async () => { const f = file.files[0]; file.value = ''; if (f) await restore(await f.text()); });
  button('Obnoviť zo zálohy', '', () => file.click());
}
// Pridá len to, čo tu ešte nie je. Nič existujúce neprepíše ani nezmaže.
async function restore(text) {
  $('zaloha').scrollTop = 0;
  if (!ready || !catsReady || catsSaving) { say('Údaje sa ešte načítavajú, skús to o chvíľu.', 'zle'); return; }
  let d = null;
  try { d = JSON.parse(text); } catch {}
  if (!d || d.app !== 'financie' || !Array.isArray(d.zaznamy) || !Array.isArray(d.kategorie)) { say('Toto nie sú údaje z financií. Skopíruj ich znova.', 'zle'); return; }
  const good = d.zaznamy.filter(x => x && /^[\w-]{1,80}$/.test(x.id) && ['vydavok', 'prijem'].includes(x.typ) && Number.isInteger(x.centy) && x.centy > 0 && !isNaN(new Date(x.kedy)));
  const have = new Set(items.map(x => x.id)), fresh = good.filter(x => !have.has(x.id)), bad = d.zaznamy.length - good.length;
  // vlastný zoznam kategórií ostáva, doplnia sa len chýbajúce; nedotknutý základný zoznam sa nahradí celý
  const cats = d.kategorie.filter(k => k && typeof k.nazov === 'string' && k.nazov);
  let list = JSON.stringify(catList) === JSON.stringify(START_CATS) && cats.length ? cats : catList.slice(), n = list.filter(k => !k.zmazana).length;
  if (list !== cats) for (const k of cats) if (!list.some(y => samename(y.nazov, k.nazov))) { const gone = k.zmazana || n >= MAX_CATS; if (!gone) n++; list.push(gone ? { ...k, zmazana: true } : k); }
  try { await APP.putAll(fresh, list); }
  catch { say('Údaje sa nepodarilo uložiť. Skús to znova.', 'zle'); return; }
  if ($('kod')) $('kod').value = '';
  say((fresh.length ? 'Hotovo, pribudlo: ' + count(fresh.length) + '.' : 'Všetko už tu je, nič nepribudlo.') + (bad ? ' Nečitateľné a vynechané: ' + bad + '.' : ''), bad ? 'zle' : 'dobre');
}
function drawIntro() {
  const box = $('uvod'), web = APP && APP.phone && !APP.standalone;
  box.hidden = !APP || !ready || !(web || !items.length);
  if (box.hidden) return;
  box.textContent = '';
  add(box, 'p', web ? 'Najprv si appku pridaj na plochu: dole v Safari ťukni na Zdieľať a potom na Pridať na plochu. Údaje zapisuj a prenášaj až v nej.' : 'Máš už záznamy v Claude? Prenes si ich sem aj s kategóriami.');
  if (!web) add(box, 'button', 'Preniesť údaje').addEventListener('click', () => showView('zal'));
}

// ---------- Ukladanie: súkromné údaje prihláseného človeka ----------
async function connect() {
  let db = null, uid = null;
  try {
    const [d, u] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    db = d; uid = u ? await u.id() : null;
  } catch {}
  if (!db || !uid) {
    let n = 0;
    const redraw = list => { items = list; totals(); };
    store = {
      async put(id = 'm' + ++n, x) { redraw([...items.filter(y => y.id !== id), { ...x, id }]); return id; },
      async del(id) { redraw(items.filter(y => y.id !== id)); }
    };
    ready = true; catsReady = true; totals(); showSum(); drawCats();
    toast('Tu sa sumy neuložia');
    return;
  }
  const col = db.collection('data/users/' + uid);
  store = {
    async put(id, x) { const ref = id ? col.doc(id) : col.doc(); await ref.set(x); return ref.id; },
    async del(id) { await col.doc(id).delete(); }
  };
  const catDoc = db.doc('data/users/' + uid + '/nastavenia/appka/kategorie');
  saveCats = list => catDoc.set({ zoznam: list });
  catDoc.onSnapshot(snap => {
    const d = snap.data(), confirmed = !snap.metadata.fromCache;
    if (confirmed) catsReady = true;
    if (catsSaving) return; // vlastná zmena je už nakreslená
    if (snap.exists && Array.isArray(d.zoznam) && d.zoznam.length) applyCats(d.zoznam);
    else if (confirmed) applyCats(START_CATS);
    else drawCats();
  }, () => { catsReady = false; drawCats(); });
  const slow = setTimeout(() => toast('Údaje sa zatiaľ nedarí načítať'), 10000);
  col.onSnapshot(snap => {
    items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
    if (!snap.metadata.fromCache) { clearTimeout(slow); ready = true; }
    if (ready || items.length) totals();
    if (what) showSum();
    if (ready && resume) { const x = items.find(y => y.id === resume.id), t = resume; resume = null; if (x && !what) { openEdit(x); typed = t.typed; note.value = t.text; if (t.kedy) $('kedy').value = t.kedy; showDate(); showSum(); } }
  }, () => { clearTimeout(slow); ready = false; toast('Údaje sa nepodarilo načítať, otvor appku znova'); if (what) showSum(); });
}
connect();

// Rozpísaná suma prežije novú verziu appky
const hot = window.claude?.hot;
hot?.snapshot?.(() => draft ? { nova: { ...draft, nazov: nameIn.value } } : what ? { nazov: what.nazov, typ: what.typ, typed, text: note.value, id: what.old && what.old.id, kedy: $('kedy').value } : {});
hot?.ready?.(d => {
  if (d && d.nova && COLORS.includes(d.nova.farba) && Object.hasOwn(ICONS, d.nova.ikona)) { showView('skat'); openNew(d.nova); return; }
  if (!d || !d.nazov) return;
  if (d.typ === 'budget') { showView('skat'); openDetail(d.nazov); openBudget(d.nazov, String(d.typed || '')); return; }
  if (d.id) { resume = { id: d.id, typed: String(d.typed || ''), text: String(d.text || ''), kedy: d.kedy }; return; }
  const it = items0.find(x => x[0] === d.nazov);
  openSum(it ? { typ: 'vydavok', nazov: it[0], color: it[1], icon: it[2] } : { typ: 'prijem', nazov: 'Príjem', color: '#56dd97', icon: incomeIcon }, String(d.typed || ''), String(d.text || ''));
});
}
