let container: HTMLDivElement | null = null;

function ensureContainer() {
  if (container && document.body.contains(container)) return container;
  container = document.createElement('div');
  container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none';
  document.body.appendChild(container);
  return container;
}

export function toast(message: string, kind: 'ok' | 'err' = 'ok') {
  const root = ensureContainer();
  const el = document.createElement('div');
  el.textContent = message;
  el.style.cssText = `
    pointer-events:auto;
    background:${kind === 'ok' ? '#0B1220' : '#B91C1C'};
    color:white;
    font-family:Inter,system-ui,sans-serif;
    font-size:13px;
    font-weight:700;
    padding:10px 16px;
    border-radius:12px;
    box-shadow:0 10px 30px rgba(0,0,0,0.2);
    opacity:0;
    transform:translateY(8px);
    transition:all 0.2s ease;
    max-width:340px;
  `;
  root.appendChild(el);
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 250);
  }, 2600);
}