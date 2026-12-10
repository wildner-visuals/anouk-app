/* Neuigkeiten-Fenster nach einem Update. Bei jeder spürbaren Änderung NEWS_ID und NEWS ersetzen. */
(() => {
  'use strict';
  const NEWS_ID = '2026-12-09-planer';
  const TITLE = 'Neu in der Anouk-App';
  const NEWS = [
    ['Rückblick:', 'Im Kalender stehen jetzt die letzten 12 Monate mit Haken fürs Monatsvideo.'],
    ['Fristen-Hinweis:', 'Ist ein Monatsvideo oder Foto morgen oder heute fällig, steht oben ein Hinweis.'],
    ['Ideen-Vorlagen:', 'Bei den Ideen gibt es Vorlagen für die Jahreszeit. Sie sind nur Text, ohne Fotos oder Videos.'],
  ];
  const KEY = 'anouk.news';
  try { if (localStorage.getItem(KEY) === NEWS_ID) return; } catch (e) { return; }
  const el = (tag, style, text) => { const n = document.createElement(tag); if (style) n.style.cssText = style; if (text) n.textContent = text; return n; };
  const back = el('div', 'position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:20px');
  const card = el('div', 'max-width:420px;width:100%;max-height:85vh;overflow:auto;background:#fff;color:#1d2a35;border-radius:22px;padding:22px 20px;font:15px/1.45 system-ui,sans-serif');
  card.append(el('h2', 'margin:0 0 12px;font-size:1.2rem', TITLE));
  NEWS.forEach(([k, v]) => { const p = el('p', 'margin:0 0 10px'); p.append(el('strong', '', k + ' '), document.createTextNode(v)); card.append(p); });
  const ok = el('button', 'width:100%;margin-top:6px;padding:13px;border:0;border-radius:14px;background:#2b3a4a;color:#fff;font:700 16px system-ui,sans-serif;cursor:pointer', 'Alles klar');
  ok.addEventListener('click', () => { try { localStorage.setItem(KEY, NEWS_ID); } catch (e) {} back.remove(); });
  card.append(ok); back.append(card); document.body.append(back);
})();
