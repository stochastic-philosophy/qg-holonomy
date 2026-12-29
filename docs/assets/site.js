function applyFilters() {
  const qEl = document.getElementById('q');
  const q = (qEl ? qEl.value : '').trim().toLowerCase();
  const metaEl = document.getElementById('showMeta');
  const showMeta = metaEl ? metaEl.checked : true;
  document.querySelectorAll('.entry-row').forEach(el => {
    const metaOk = showMeta || el.dataset.meta === '0';
    const qOk = !q || (el.dataset.q || '').includes(q);
    el.style.display = (metaOk && qOk) ? '' : 'none';
  });
}

async function copyBootstrapPrompt(btn) {
  const src = document.getElementById('bootstrap-prompt-src');
  if (!src) return;
  const text = src.textContent;
  let ok = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (_) {}
  }
  if (!ok) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
  }
  if (btn) {
    const orig = btn.dataset.origLabel || btn.textContent;
    btn.dataset.origLabel = orig;
    const okMsg = btn.dataset.copiedLabel || '✓ Kopioitu!';
    const failMsg = btn.dataset.failLabel || '⚠ Kopioi esikatselusta';
    btn.textContent = ok ? okMsg : failMsg;
    if (ok) btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('copied');
    }, 2400);
  }
}

function openCurrentStateSection() {
  const det = document.getElementById('current-state-fold');
  if (det) det.open = true;
}

function filterSrc(q) {
  q = (q || '').trim().toLowerCase();
  document.querySelectorAll('.src-row').forEach(el => {
    el.style.display = (!q || (el.dataset.q || '').includes(q)) ? '' : 'none';
  });
}

function filterTree(st, btn) {
  document.querySelectorAll('#tree-cards-section .filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.branch-item').forEach(el => {
    el.style.display = (st === 'all' || el.dataset.status === st) ? '' : 'none';
  });
}

let currentLang = 'fi';
function setLang(lang) {
  currentLang = (lang === 'en') ? 'en' : 'fi';
  document.documentElement.lang = currentLang;
  try { localStorage.setItem('sp_lang', currentLang); } catch (_) {}
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.style.display = (el.dataset.lang === currentLang) ? '' : 'none';
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.setlang === currentLang);
  });
}

async function hydrateLiveStats() {
  for (const card of document.querySelectorAll('[data-index-url]')) {
    const url = card.dataset.indexUrl;
    if (!url) continue;
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (!res.ok) continue;
      const data = await res.json();
      const st = data.stats || {};
      const entries = st.entries ?? (Array.isArray(data.entries) ? data.entries.length : null);
      const notebooks = st.notebooks ?? (Array.isArray(data.notebooks) ? data.notebooks.length : null);
      const sources = st.sources ?? null;
      if (entries !== null) card.querySelectorAll('.js-entries').forEach(e => { e.textContent = entries; });
      if (notebooks !== null) card.querySelectorAll('.js-notebooks').forEach(e => { e.textContent = notebooks; });
      if (sources !== null) card.querySelectorAll('.js-sources').forEach(e => { e.textContent = sources; });
    } catch (_) { /* Käytetään valmiita fallback-tilastoja */ }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.lang-btn[data-setlang]')) {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    let savedLang = null;
    try { savedLang = localStorage.getItem('sp_lang'); } catch (_) {}
    const initLang = (urlLang === 'en' || urlLang === 'fi')
      ? urlLang
      : ((savedLang === 'en' || savedLang === 'fi') ? savedLang : 'fi');
    setLang(initLang);
  }
  if (document.querySelector('[data-index-url]')) {
    hydrateLiveStats();
  }
});

async function copyRexContext(btn) {
  if (!btn) return;
  const targetId = btn.dataset.rexTarget;
  const previewId = btn.dataset.rexPreview;
  const src = targetId ? document.getElementById(targetId) : null;
  if (!src) return;
  const text = src.textContent || '';
  let ok = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (_) {}
  }
  if (!ok) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
  }
  if (!ok && previewId) {
    const det = document.getElementById(previewId);
    if (det) {
      det.open = true;
      det.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  const orig = btn.dataset.origLabel || btn.textContent;
  btn.dataset.origLabel = orig;
  const okMsg = btn.dataset.copiedLabel || '✓ Kopioitu!';
  const failMsg = btn.dataset.failLabel || '⚠ Kopioi esikatselusta';
  btn.textContent = ok ? okMsg : failMsg;
  if (ok) btn.classList.add('copied');
  setTimeout(() => {
    btn.textContent = orig;
    btn.classList.remove('copied');
  }, 2400);
}
