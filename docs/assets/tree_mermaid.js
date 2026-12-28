import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  themeVariables: {
    fontSize: '13px',
    fontFamily: 'Inter, system-ui, sans-serif'
  },
  flowchart: {
    useMaxWidth: true,
    curve: 'basis',
    htmlLabels: true,
    nodeSpacing: 18,
    rankSpacing: 34,
    padding: 10
  }
});

let currentDir = 'TD';
let currentZoom = 100;
let fitMode = true;
let renderSeq = 0;

async function renderMermaidTree() {
  const srcEl = document.getElementById('mermaid-src');
  const mount = document.getElementById('mermaid-mount');
  if (!srcEl || !mount) return;
  const body = srcEl.textContent.trim();
  if (!body) return;
  const code = `flowchart ${currentDir}\n${body}`;
  renderSeq += 1;
  try {
    const { svg, bindFunctions } = await mermaid.render(`dt-svg-${renderSeq}`, code);
    mount.innerHTML = svg;
    if (bindFunctions) bindFunctions(mount);
    applyZoom();
  } catch (err) {
    const errLbl = mount.dataset.errLabel || 'Mermaid error:';
    mount.innerHTML = `<pre style="color:#f87171;text-align:left">${errLbl} ${err}</pre>`;
  }
}

function applyZoom() {
  const mount = document.getElementById('mermaid-mount');
  const viewport = document.querySelector('.mermaid-viewport');
  const svg = document.querySelector('#mermaid-mount svg');
  const lbl = document.getElementById('zoom-label');
  if (!mount || !svg) return;

  if (fitMode) {
    mount.classList.add('fit-mode');
    svg.style.width = '';
    svg.style.maxWidth = '';
    if (lbl) lbl.textContent = lbl.dataset.fitLabel || 'Fit';
    return;
  }

  mount.classList.remove('fit-mode');
  const availW = Math.max(320, (viewport ? viewport.clientWidth : 900) - 28);
  const targetW = Math.round(availW * (currentZoom / 100));
  svg.style.maxWidth = 'none';
  svg.style.width = targetW + 'px';
  if (lbl) lbl.textContent = currentZoom + '%';
}

window.setTreeDir = function(dir, btn) {
  currentDir = dir;
  fitMode = true;
  currentZoom = 100;
  document.querySelectorAll('.dir-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderMermaidTree();
};

window.stepZoom = function(delta) {
  if (fitMode) {
    fitMode = false;
    currentZoom = 100;
  }
  currentZoom = Math.min(260, Math.max(50, currentZoom + delta));
  if (currentZoom === 100) fitMode = true;
  applyZoom();
};

window.resetZoom = function() {
  fitMode = true;
  currentZoom = 100;
  applyZoom();
};

window.setTreeView = function(mode, btn) {
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const graphSec = document.getElementById('tree-graph-section');
  const cardsSec = document.getElementById('tree-cards-section');
  if (graphSec) graphSec.style.display = (mode === 'cards') ? 'none' : '';
  if (cardsSec) cardsSec.style.display = (mode === 'graph') ? 'none' : '';
};

document.addEventListener('DOMContentLoaded', renderMermaidTree);
