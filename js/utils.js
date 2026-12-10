window.GD = window.GD || {};
(function (GD) {
  const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  GD.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => escapeMap[c]);
  GD.qs = (sel, root = document) => root.querySelector(sel);
  GD.qsa = (sel, root = document) => [...root.querySelectorAll(sel)];
  GD.el = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  GD.parseHash = () => {
    const raw = (location.hash || '#/').replace(/^#/, '') || '/';
    const [pathPart, queryPart = ''] = raw.split('?');
    const path = pathPart.startsWith('/') ? pathPart : '/' + pathPart;
    const query = {};
    new URLSearchParams(queryPart).forEach((v, k) => { query[k] = v; });
    return { path, query, raw };
  };
  GD.toHash = (path, query = {}) => {
    const q = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') q.set(k, v);
    });
    const qs = q.toString();
    return `#${path}${qs ? '?' + qs : ''}`;
  };
  GD.toast = (msg, ms = 2200) => {
    const n = document.getElementById('toast');
    if (!n) return;
    n.hidden = false;
    n.textContent = msg;
    clearTimeout(GD._toastTimer);
    GD._toastTimer = setTimeout(() => { n.hidden = true; }, ms);
  };
  GD.copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };
  GD.copyWithFallback = async (text, title = '请复制以下内容') => {
    const ok = await GD.copyText(text);
    if (ok) return { ok: true };
    return { ok: false, text, title };
  };
  GD.img = (src, alt = '', cls = '') =>
    `<img src="${GD.esc(src)}" alt="${GD.esc(alt)}" class="${GD.esc(cls)}" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'img-fallback',textContent:'图片暂时无法加载'}))" />`;
  GD.btn = (label, attrs = {}) => {
    const a = Object.entries(attrs).map(([k, v]) => `${k}="${GD.esc(v)}"`).join(' ');
    return `<button type="button" class="btn ${attrs.class || 'btn-soft'}" ${a}>${GD.esc(label)}</button>`;
  };
  GD.normalizePath = (path) => {
    if (path === '/scenes/hall') return '/hall';
    if (path === '/scenes/bespoke') return '/bespoke';
    return path;
  };
  GD.isPhotoValid = async (file) => {
    const cfg = window.GD_CONFIG;
    if (!file) return { ok: false, msg: '请选择一张照片' };
    if (!cfg.PHOTO_MIME.includes(file.type)) return { ok: false, msg: '请选择10MB以内的JPG、PNG或WebP照片。' };
    if (file.size <= 0 || file.size > cfg.PHOTO_MAX_BYTES) return { ok: false, msg: '请选择10MB以内的JPG、PNG或WebP照片。' };
    try {
      const url = URL.createObjectURL(file);
      await new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); res(); };
        img.onerror = () => { URL.revokeObjectURL(url); rej(); };
        img.src = url;
      });
      return { ok: true };
    } catch {
      return { ok: false, msg: '这张照片无法读取，请重新选择一张有效图片。' };
    }
  };
})(window.GD);
