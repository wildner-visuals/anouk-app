'use strict';
/* Anouk-App: Monatsvideos (jeden 19.), Gesicht der Woche (Fotos), Ideen mit Links und Themen.
   Daten (ohne Fotos) in localStorage, abgeglichen per cloud.js. Fotos liegen in IndexedDB auf diesem Gerät. */

const KEY = 'anouk-v1';
const GEBURT = new Date(0);
const MONATSTAG = 19;
const THEMEN_STD = ['Allgemein', 'Geburtstag', 'Weihnachten', 'Fotoideen', 'Videoideen'];

/* ---------- Daten ---------- */
function norm(s) {
  s = s && typeof s === 'object' ? s : {};
  return {
    monate: s.monate || {},          // 'JJJJ-MM' -> { datum, notiz }
    wochen: s.wochen || [],          // { id, datum, kw, notiz }
    ideen: s.ideen || [],            // { id, titel, url, thema, notiz, erledigt, von, datum }
    themen: s.themen || THEMEN_STD.slice()
  };
}
function load() { try { return norm(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return norm({}); } }
let state = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { toast('Speicher ist voll.'); }
  if (window.Cloud) Cloud.queuePush();
}

/* ---------- Hilfen ---------- */
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const deDate = s => { const [y, m, d] = s.split('-'); return d + '.' + m + '.' + y; };
const heute = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const monatKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1);
const nameVon = email => (email || '').startsWith('tinkerbell') ? 'Tinkerbell' : (email || '').startsWith('pan@') ? 'Pan' : '';
const sicherUrl = u => { try { const x = new URL(String(u).trim()); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : ''; } catch (e) { return ''; } };
const hostVon = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };

/* Monat n = Monatstag (19.) n Monate nach der Geburt. */
function monatsListe(anzahl = 216) {
  const out = [];
  for (let i = 1; i <= anzahl; i++) out.push({ n: i, d: new Date(GEBURT.getFullYear(), GEBURT.getMonth() + i, MONATSTAG) });
  return out;
}
function lebensMonate(d) {
  let n = (d.getFullYear() - GEBURT.getFullYear()) * 12 + (d.getMonth() - GEBURT.getMonth());
  if (d.getDate() < GEBURT.getDate()) n--;
  return Math.max(0, n);
}
function altersText(n) {
  const j = Math.floor(n / 12), m = n % 12;
  const teile = [];
  if (j) teile.push(j + (j === 1 ? ' Jahr' : ' Jahre'));
  teile.push(m + (m === 1 ? ' Monat' : ' Monate'));
  return teile.join(', ');
}
function kwKey(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dn = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dn);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t - y0) / 86400000 + 1) / 7);
  return t.getUTCFullYear() + '-KW' + pad(w);
}

/* ---------- Toast & Sheet ---------- */
let toastTimer = null;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
function openSheet(html, onOpen) {
  $('#sheetBody').innerHTML = html;
  $('#sheet').classList.add('open');
  document.body.classList.add('noscroll');
  if (onOpen) onOpen($('#sheetBody'));
}
function closeSheet() { $('#sheet').classList.remove('open'); document.body.classList.remove('noscroll'); }
$('#sheet .backdrop').addEventListener('click', closeSheet);

/* ---------- Fotos (IndexedDB, nur auf diesem Gerät) ---------- */
let dbPromise = null;
function db() {
  if (!dbPromise) dbPromise = new Promise((res, rej) => {
    const r = indexedDB.open('anouk-fotos', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('fotos');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbPromise;
}
async function fotoSpeichern(id, blob) {
  const d = await db();
  return new Promise((res, rej) => { const t = d.transaction('fotos', 'readwrite'); t.objectStore('fotos').put(blob, id); t.oncomplete = res; t.onerror = () => rej(t.error); });
}
async function fotoLesen(id) {
  const d = await db();
  return new Promise((res, rej) => { const q = d.transaction('fotos').objectStore('fotos').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => rej(q.error); });
}
async function fotoLoeschen(id) {
  const d = await db();
  return new Promise((res, rej) => { const t = d.transaction('fotos', 'readwrite'); t.objectStore('fotos').delete(id); t.oncomplete = res; t.onerror = () => rej(t.error); });
}
/* Foto verkleinern (max. 1080 px, JPEG), damit das Gerät nicht voll läuft */
async function verkleinern(file) {
  let bild;
  try { bild = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch (e) { bild = await new Promise((res, rej) => { const img = new Image(); img.onload = () => res(img); img.onerror = rej; img.src = URL.createObjectURL(file); }); }
  const max = 1080, f = Math.min(1, max / Math.max(bild.width, bild.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bild.width * f); c.height = Math.round(bild.height * f);
  c.getContext('2d').drawImage(bild, 0, 0, c.width, c.height);
  return new Promise(res => c.toBlob(res, 'image/jpeg', 0.85));
}
let objUrls = [];
function urlsFreigeben() { objUrls.forEach(u => URL.revokeObjectURL(u)); objUrls = []; }
async function bildLaden(el, id) {
  try {
    const blob = await fotoLesen(id);
    if (!blob) { el.alt = 'Foto nicht auf diesem Gerät'; return; }
    const u = URL.createObjectURL(blob); objUrls.push(u); el.src = u;
  } catch (e) { /* kein Bild */ }
}

/* ---------- Seiten ---------- */
let tab = 'home', ideenFilter = 'Alle';
const TITEL = {
  home: ['Anouk', 'Die kleine Sammlung'],
  monate: ['Monatsvideo', 'Jeden 19. ein Video'],
  fotos: ['Gesicht der Woche', 'Ein Foto pro Woche'],
  ideen: ['Ideen', 'Für Feste, Fotos und Videos'],
  mehr: ['Mehr', 'Backup, Themen, Konto']
};
const VIEWS = { home: renderHome, monate: renderMonate, fotos: renderFotos, ideen: renderIdeen, mehr: renderMehr };

function go(t) {
  tab = t;
  document.querySelectorAll('.tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $('#title').textContent = TITEL[t][0];
  $('#subtitle').textContent = TITEL[t][1];
  const fab = $('#fab');
  fab.hidden = !['ideen', 'fotos'].includes(t);
  urlsFreigeben();
  VIEWS[t]();
  window.scrollTo(0, 0);
}
document.querySelectorAll('.tabbar button').forEach(b => b.addEventListener('click', () => go(b.dataset.tab)));
$('#fab').addEventListener('click', () => {
  if (tab === 'ideen') ideeSheet(null);
  if (tab === 'fotos') $('#fotoInput').click();
});

/* Start */
function renderHome() {
  const t = heute();
  const g = GEBURT, n = lebensMonate(t);
  const faellige = monatsListe().filter(m => m.d <= t);
  const gemacht = faellige.filter(m => state.monate[monatKey(m.d)]).length;
  const naechste = monatsListe().find(m => m.d >= t && !state.monate[monatKey(m.d)]);
  const wochenDieseKw = state.wochen.some(w => w.kw === kwKey(t));

  let h = '<div class="hero"><div class="big">' + esc(altersText(n)) + '</div><div class="small">seit dem ' + esc(deDate(iso(g))) + '</div></div>';

  h += '<div class="tiles">' +
    '<div class="tile"><b>' + gemacht + '/' + faellige.length + '</b><span>Monatsvideos</span></div>' +
    '<div class="tile"><b>' + state.wochen.length + '</b><span>Gesichter</span></div>' +
    '<div class="tile"><b>' + state.ideen.filter(i => !i.erledigt).length + '</b><span>offene Ideen</span></div></div>';

  if (t.getDate() === MONATSTAG && !state.monate[monatKey(t)]) {
    h += '<div class="notice gold"><b>Heute ist der 19.</b><p>Monatsvideo fällig: Monat ' + lebensMonate(t) + '. Tipp auf „Monate“, um es als gemacht zu markieren.</p></div>';
  } else if (naechste) {
    h += '<div class="notice"><b>Nächstes Monatsvideo</b><p>' + esc(deDate(iso(naechste.d))) + ' · Monat ' + naechste.n + '</p></div>';
  }

  h += wochenDieseKw
    ? '<div class="notice ok"><b>Gesicht dieser Woche ✓</b><p>Ein Foto ist schon da.</p></div>'
    : '<div class="notice gold"><b>Gesicht dieser Woche fehlt</b><p>Ein Foto für die Morph-Sammlung fehlt noch.</p><button class="btn small primary" style="margin-top:10px" data-go="fotos">Zu den Fotos</button></div>';

  h += '<div class="sec">Ideen gerade</div>';
  const offen = state.ideen.filter(i => !i.erledigt).slice(0, 3);
  h += offen.length ? offen.map(ideeKarte).join('') : '<p class="hint">Noch keine offenen Ideen.</p>';

  $('#view').innerHTML = h;
  bindKarten();
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
}

/* Monate */
function renderMonate() {
  const t = heute();
  const liste = monatsListe();
  let h = '<p class="hint">Jeden 19. ein Monatsvideo. Tipp auf einen Monat, um ihn als gemacht zu markieren.</p>';
  let jahr = null, offen = '';
  liste.forEach(m => {
    const j = m.d.getFullYear();
    if (j !== jahr) {
      if (jahr !== null) h += '</details>';
      jahr = j;
      h += '<details class="jahr" ' + (j <= t.getFullYear() ? 'open' : '') + '><summary><span>' + j + '</span></summary>';
    }
    const key = monatKey(m.d);
    const e = state.monate[key];
    const zukunft = m.d > t;
    const status = e ? '<span class="pill ok">✓ ' + esc(deDate(e.datum)) + '</span>'
      : (m.d.getTime() === t.getTime() ? '<span class="pill today">heute</span>' : (zukunft ? '<span class="pill">geplant</span>' : '<span class="pill">offen</span>'));
    h += '<div class="card' + (zukunft ? ' future' : '') + '" data-monat="' + key + '">' +
      '<div class="cbody"><div class="ct">Monat ' + m.n + ' · ' + esc(deDate(iso(m.d))) + '</div>' +
      (e && e.notiz ? '<div class="cm">' + esc(e.notiz) + '</div>' : '') + '</div>' + status + '</div>';
    if (!e && !zukunft && m.d < t) offen = offen || key;
  });
  h += '</details>';
  $('#view').innerHTML = h;
  document.querySelectorAll('[data-monat]').forEach(c => c.addEventListener('click', () => monatSheet(c.dataset.monat)));
}
function monatSheet(key) {
  const m = monatsListe().find(x => monatKey(x.d) === key);
  const e = state.monate[key];
  const vorschlag = e ? e.datum : iso(m.d <= heute() ? m.d : heute());
  openSheet(
    '<h2>Monat ' + m.n + ' · ' + esc(deDate(iso(m.d))) + '</h2>' +
    '<label class="f" for="mDatum">Video gemacht am</label><input id="mDatum" type="date" value="' + vorschlag + '">' +
    '<label class="f" for="mNotiz">Notiz (optional)</label><textarea id="mNotiz" placeholder="Was war los? Wo war sie?">' + esc(e ? e.notiz : '') + '</textarea>' +
    '<button class="btn primary" id="mOk">Speichern</button>' +
    (e ? '<button class="btn danger" id="mWeg">Nicht gemacht (zurücksetzen)</button>' : '') +
    '<button class="btn" id="mZu">Abbrechen</button>',
    () => {
      $('#mOk').onclick = () => {
        state.monate[key] = { datum: $('#mDatum').value || vorschlag, notiz: $('#mNotiz').value.trim() };
        save(); closeSheet(); renderMonate(); toast('Monatsvideo gespeichert');
      };
      if ($('#mWeg')) $('#mWeg').onclick = () => { delete state.monate[key]; save(); closeSheet(); renderMonate(); };
      $('#mZu').onclick = closeSheet;
    });
}

/* Fotos */
function renderFotos() {
  const t = heute(), kw = kwKey(t);
  const liste = [...state.wochen].sort((a, b) => b.datum.localeCompare(a.datum));
  let h = '<button class="btn primary big" id="fotoBtn">Foto von diesem Gesicht machen</button>' +
    '<p class="hint">Am besten jede Woche dasselbe Licht und ungefähr derselbe Abstand. Die Fotos bleiben auf diesem Gerät.</p>';
  if (!liste.length) {
    h += '<div class="empty"><div class="big">🙂</div><p>Noch kein Foto. Das erste machen wir zusammen.</p></div>';
  } else {
    h += '<div class="sec">' + liste.length + ' Fotos · diese Woche ' + (liste.some(w => w.kw === kw) ? '✓' : 'fehlt') + '</div><div class="grid">' +
      liste.map(w => '<button data-foto="' + w.id + '" aria-label="Foto vom ' + esc(deDate(w.datum)) + '"><img alt=""><span>' + esc(deDate(w.datum)) + '</span></button>').join('') +
      '</div>';
  }
  $('#view').innerHTML = h;
  $('#fotoBtn').addEventListener('click', () => $('#fotoInput').click());
  document.querySelectorAll('[data-foto]').forEach(b => {
    const img = b.querySelector('img');
    bildLaden(img, b.dataset.foto);
    b.addEventListener('click', () => fotoSheet(b.dataset.foto));
  });
}
$('#fotoInput').addEventListener('change', async ev => {
  const file = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!file) return;
  try {
    toast('Foto wird gespeichert …');
    const blob = await verkleinern(file);
    const id = uid(), t = heute();
    await fotoSpeichern(id, blob);
    state.wochen.push({ id, datum: iso(t), kw: kwKey(t), notiz: '' });
    save();
    toast('Foto gespeichert');
    if (tab === 'fotos') renderFotos(); else go('fotos');
  } catch (e) { toast('Das Foto konnte nicht gespeichert werden.'); }
});
async function fotoSheet(id) {
  const w = state.wochen.find(x => x.id === id);
  if (!w) return;
  openSheet(
    '<h2>' + esc(deDate(w.datum)) + '</h2><img class="big" id="sFoto" alt="">' +
    '<label class="f" for="sNotiz">Notiz</label><textarea id="sNotiz" placeholder="z. B. Schnuller, Mütze, Licht">' + esc(w.notiz) + '</textarea>' +
    '<button class="btn primary" id="sOk">Speichern</button>' +
    '<button class="btn danger" id="sDel">Foto löschen</button>' +
    '<button class="btn" id="sZu">Schließen</button>',
    () => {
      bildLaden($('#sFoto'), id);
      $('#sOk').onclick = () => { w.notiz = $('#sNotiz').value.trim(); save(); closeSheet(); renderFotos(); };
      $('#sDel').onclick = async () => {
        if (!confirm('Dieses Foto endgültig löschen?')) return;
        await fotoLoeschen(id).catch(() => {});
        state.wochen = state.wochen.filter(x => x.id !== id);
        save(); closeSheet(); renderFotos(); toast('Foto gelöscht');
      };
      $('#sZu').onclick = closeSheet;
    });
}

/* Ideen */
function ideeKarte(i) {
  const link = sicherUrl(i.url);
  return '<div class="card' + (i.erledigt ? ' done' : '') + '" data-idee="' + i.id + '"><div class="cbody">' +
    '<div class="ct">' + esc(i.titel) + '</div>' +
    '<div class="cm"><span class="tag">' + esc(i.thema) + '</span>' + (i.von ? esc(i.von) : '') + (i.erledigt ? ' · erledigt' : '') + '</div>' +
    (link ? '<div class="cm"><a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer" data-link>' + esc(hostVon(link) || 'Link öffnen') + ' ↗</a></div>' : '') +
    (i.notiz ? '<div class="cm">' + esc(i.notiz) + '</div>' : '') +
    '</div></div>';
}
function bindKarten() {
  document.querySelectorAll('[data-idee]').forEach(c => c.addEventListener('click', ev => {
    if (ev.target.closest('[data-link]')) return;
    ideeSheet(c.dataset.idee);
  }));
}
function renderIdeen() {
  const themen = ['Alle', ...state.themen];
  let h = '<div class="chips">' + themen.map(t => '<button class="fchip' + (t === ideenFilter ? ' on' : '') + '" data-f="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>';
  let liste = state.ideen.filter(i => ideenFilter === 'Alle' || i.thema === ideenFilter);
  liste.sort((a, b) => Number(a.erledigt) - Number(b.erledigt) || b.datum.localeCompare(a.datum));
  h += liste.length ? liste.map(ideeKarte).join('') : '<div class="empty"><div class="big">💡</div><p>Noch keine Ideen in diesem Thema.<br>Mit + neue Idee anlegen, oder einen Instagram-Link einfügen.</p></div>';
  $('#view').innerHTML = h;
  document.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { ideenFilter = b.dataset.f; renderIdeen(); }));
  bindKarten();
}
function ideeSheet(id) {
  const i = id ? state.ideen.find(x => x.id === id) : null;
  const themaOpt = state.themen.map(t => '<option' + (i && i.thema === t ? ' selected' : '') + '>' + esc(t) + '</option>').join('');
  openSheet(
    '<h2>' + (i ? 'Idee bearbeiten' : 'Neue Idee') + '</h2>' +
    '<label class="f" for="iTitel">Titel</label><input id="iTitel" placeholder="z. B. Weihnachtsfoto am Ofen" value="' + esc(i ? i.titel : '') + '">' +
    '<label class="f" for="iUrl">Link (Instagram, TikTok, Pinterest …)</label><input id="iUrl" type="url" inputmode="url" placeholder="https://…" value="' + esc(i ? i.url : '') + '">' +
    '<label class="f" for="iThema">Thema</label><select id="iThema">' + themaOpt + '</select>' +
    '<label class="f" for="iNotiz">Notiz</label><textarea id="iNotiz">' + esc(i ? i.notiz : '') + '</textarea>' +
    (i ? '<label class="f"><input type="checkbox" id="iErledigt" style="width:auto;min-height:0;margin-right:8px"' + (i.erledigt ? ' checked' : '') + '>umgesetzt</label>' : '') +
    '<button class="btn primary" id="iOk">Speichern</button>' +
    (i ? '<button class="btn danger" id="iWeg">Löschen</button>' : '') +
    '<button class="btn" id="iZu">Abbrechen</button>',
    () => {
      $('#iOk').onclick = () => {
        const url = $('#iUrl').value.trim();
        if (url && !sicherUrl(url)) { toast('Bitte einen Link mit https:// eingeben.'); return; }
        const titel = $('#iTitel').value.trim() || (url ? 'Idee von ' + hostVon(sicherUrl(url)) : '');
        if (!titel) { toast('Bitte einen Titel eingeben.'); return; }
        const daten = {
          titel, url: sicherUrl(url), thema: $('#iThema').value, notiz: $('#iNotiz').value.trim(),
          erledigt: i ? $('#iErledigt').checked : false
        };
        if (i) Object.assign(i, daten);
        else state.ideen.push({ id: uid(), datum: iso(heute()), von: nameVon(window.Cloud && Cloud.user()), ...daten });
        save(); closeSheet(); renderIdeen(); toast('Idee gespeichert');
      };
      if ($('#iWeg')) $('#iWeg').onclick = () => {
        if (!confirm('Diese Idee löschen?')) return;
        state.ideen = state.ideen.filter(x => x.id !== id); save(); closeSheet(); renderIdeen();
      };
      $('#iZu').onclick = closeSheet;
    });
}

/* Mehr */
function renderMehr() {
  const konto = window.Cloud && Cloud.user() ? nameVon(Cloud.user()) + ' (' + Cloud.user() + ')' : 'nicht angemeldet';
  $('#view').innerHTML =
    '<div class="panel"><h2>Themen für Ideen</h2><p>Neue Themen kannst du hier ergänzen.</p>' +
    '<div class="themen">' + state.themen.map(t => '<span>' + esc(t) + (state.themen.length > 1 ? '<button data-thema="' + esc(t) + '" aria-label="' + esc(t) + ' entfernen">×</button>' : '') + '</span>').join('') + '</div>' +
    '<label class="f" for="neuesThema">Neues Thema</label><div class="btnrow" style="grid-template-columns:1fr auto"><input id="neuesThema" placeholder="z. B. Ostern"><button class="btn primary" id="themaOk" style="margin:0 0 0 0;min-height:46px;padding:0 16px">Hinzufügen</button></div></div>' +
    '<div class="panel"><h2>Backup</h2><p>Speichert Monatsvideos, Ideen, Themen und Foto-Einträge als Datei. Die Fotos selbst sind nicht in der Datei.</p>' +
    '<button class="btn" id="exportBtn">Backup speichern</button><label class="btn" style="cursor:pointer">Backup einlesen<input type="file" id="importFile" accept="application/json" hidden></label></div>' +
    '<div class="panel"><h2>Konto</h2><p>' + esc(konto) + '</p><button class="btn danger" id="logoutBtn">Abmelden</button></div>';

  const themaOk = () => {
    const v = $('#neuesThema').value.trim();
    if (!v) return;
    if (state.themen.some(t => t.toLowerCase() === v.toLowerCase())) { toast('Dieses Thema gibt es schon.'); return; }
    state.themen.push(v); save(); renderMehr(); toast('Thema hinzugefügt');
  };
  $('#themaOk').onclick = themaOk;
  $('#neuesThema').addEventListener('keydown', e => { if (e.key === 'Enter') themaOk(); });
  document.querySelectorAll('[data-thema]').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.thema;
    if (state.ideen.some(i => i.thema === t) && !confirm('Ideen behalten ihr Thema „' + t + '“. Thema trotzdem entfernen?')) return;
    state.themen = state.themen.filter(x => x !== t);
    if (ideenFilter === t) ideenFilter = 'Alle';
    save(); renderMehr();
  }));
  $('#exportBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'anouk-backup-' + iso(heute()) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  $('#importFile').addEventListener('change', async ev => {
    const f = ev.target.files && ev.target.files[0]; if (!f) return;
    try {
      const daten = JSON.parse(await f.text());
      if (!confirm('Aktuelle Daten durch das Backup ersetzen?')) return;
      state = norm(daten); save(); renderMehr(); toast('Backup eingelesen');
    } catch (e) { toast('Diese Datei passt nicht.'); }
  });
  $('#logoutBtn').onclick = () => { if (window.Cloud) Cloud.logout(); };
}

/* Start der App (nach dem Login) */
go('home');
