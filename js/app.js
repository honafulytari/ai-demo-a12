window.GD = window.GD || {};
(function (GD) {
  const appEl = () => document.getElementById('app');
  const mainEl = () => document.getElementById('main');

  function applyChrome() {
    const theme = GD.store.getTheme();
    const motion = GD.store.getMotion();
    const app = appEl();
    app.dataset.theme = theme === 'light' ? 'light' : 'dark';
    app.dataset.motion = motion === 'on' ? 'on' : 'off';
  }

  function measureHeader() {
    const bar = document.getElementById('topbar');
    if (!bar) return;
    const h = Math.ceil(bar.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--app-header-h', h + 'px');
  }

  function renderPersistBar(activePath) {
    const bar = document.getElementById('persistBar');
    const items = GD.content.ui.persistBar;
    bar.innerHTML = items.map((it) => {
      const active =
        (it.id === 'hall' && activePath === '/hall') ||
        (it.id === 'bespoke' && activePath === '/bespoke') ||
        (it.id === 'cases' && activePath.startsWith('/works')) ||
        (it.id === 'experience' && (activePath === '/experience' || activePath.startsWith('/experience/') || activePath === '/experience-gate' || activePath === '/experience-center')) ||
        (it.id === 'quote' && activePath.startsWith('/cooperate'));
      return `<a class="persist-chip kind-${GD.esc(it.kind)} ${active ? 'is-active' : ''}" href="${GD.esc(it.hash)}">${GD.esc(it.label)}</a>`;
    }).join('');
  }

  function renderBottomNav() {
    const nav = document.getElementById('bottomNav');
    if (nav) { nav.innerHTML = ''; nav.hidden = true; }
  }

  function renderMineLink(activePath) {
    let el = document.getElementById('mineLink');
    const actions = document.querySelector('.topbar-actions');
    if (!actions) return;
    if (!el) {
      el = document.createElement('a');
      el.id = 'mineLink';
      el.className = 'mine-link';
      el.href = '#/mine';
      el.setAttribute('aria-label', '我的');
      el.textContent = '我的';
      actions.insertBefore(el, actions.firstChild);
    }
    el.classList.toggle('is-active', activePath.startsWith('/mine'));
  }

  function renderMoreMenu() {
    const menu = document.getElementById('moreMenu');
    const theme = GD.store.getTheme();
    const motion = GD.store.getMotion();
    const sysOff = motion === 'off-system';
    menu.innerHTML = `
      <a role="menuitem" href="#/mine" style="display:block;padding:12px;border-radius:10px;color:inherit">我的（私藏 / 体验 / 需求）</a>
      <button type="button" role="menuitem" data-act="theme">${theme === 'light' ? '切换深色' : '切换亮色'}</button>
      <button type="button" role="menuitem" data-act="about">关于产品</button>
      <button type="button" role="menuitem" data-act="motion" ${sysOff ? 'disabled' : ''}>${sysOff ? '遵循系统减少动态效果' : (motion === 'on' ? '暂停动效' : '恢复动效')}</button>
      <button type="button" role="menuitem" data-act="copy">复制当前页面链接</button>
      <button type="button" role="menuitem" data-act="overlay">重新显示开场介绍</button>
      <button type="button" role="menuitem" data-act="products">原首页双产品入口</button>
    `;
  }

  function showModal({ title, bodyHtml, actions }) {
    const root = document.getElementById('modalRoot');
    root.innerHTML = `
      <div class="modal-backdrop" role="presentation">
        <div class="modal" role="dialog" aria-modal="true" aria-label="${GD.esc(title)}">
          <h2>${GD.esc(title)}</h2>
          <div>${bodyHtml}</div>
          <div class="actions">${actions}</div>
        </div>
      </div>`;
    const backdrop = root.querySelector('.modal-backdrop');
    const dialog = root.querySelector('.modal');
    const previously = document.activeElement;
    const close = () => {
      root.innerHTML = '';
      previously?.focus?.();
    };
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    dialog.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-close]');
      if (btn) close();
    });
    window.addEventListener('keydown', function onEsc(e) {
      if (e.key === 'Escape') { close(); window.removeEventListener('keydown', onEsc); }
    });
    dialog.querySelector('button,a,[href],input')?.focus();
    return { close, root };
  }

  GD.app = {
    content: null,
    showModal,
    async init() {
      applyChrome();
      const res = await fetch(window.GD_CONFIG.CONTENT_URL);
      GD.content = await res.json();
      this.content = GD.content;
      renderMoreMenu();
      document.getElementById('moreBtn').addEventListener('click', () => {
        const menu = document.getElementById('moreMenu');
        const open = menu.hidden;
        menu.hidden = !open;
        document.getElementById('moreBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) renderMoreMenu();
      });
      document.getElementById('moreMenu').addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const act = btn.dataset.act;
        document.getElementById('moreMenu').hidden = true;
        if (act === 'theme') {
          const next = GD.store.getTheme() === 'light' ? 'dark' : 'light';
          GD.store.setTheme(next); applyChrome();
        } else if (act === 'motion') {
          const cur = GD.store.getMotion();
          if (cur === 'off-system') return;
          GD.store.setMotion(cur === 'on' ? 'off' : 'on'); applyChrome();
        } else if (act === 'about') {
          this.showAbout();
        } else if (act === 'copy') {
          const r = await GD.copyWithFallback(location.href);
          if (r.ok) GD.toast(GD.content.ui.states.shareOk);
          else GD.toast(`请复制浏览器地址：${location.href}`, 4000);
        } else if (act === 'overlay') {
          GD.store.clearOverlaySeen();
          if (GD.router.current().path === '/') this.refresh();
          else GD.router.go('/');
        } else if (act === 'products') {
          GD.router.go('/products');
        }
      });
      document.addEventListener('click', (e) => {
        const menu = document.getElementById('moreMenu');
        if (!menu.hidden && !e.target.closest('#moreMenu') && !e.target.closest('#moreBtn')) menu.hidden = true;
      });
      measureHeader();
      window.addEventListener('resize', measureHeader);
      if (window.ResizeObserver) {
        new ResizeObserver(measureHeader).observe(document.getElementById('topbar'));
      }
      GD.router.on((cur) => this.renderRoute(cur));
      GD.router.start();
    },
    refresh() {
      this.renderRoute(GD.router.current());
    },
    showAbout() {
      const b = GD.content.brand;
      showModal({
        title: '关于咣当',
        bodyHtml: `<p>${GD.esc(b.about)}</p>
          <div class="actions">
            <a class="btn btn-soft" data-close href="#/hall">了解AI互动影像馆</a>
            <a class="btn btn-soft" data-close href="#/bespoke">了解AI定制影像馆</a>
          </div>
          <p class="note">${GD.esc(b.aboutNote1)}</p>
          <p class="note">${GD.esc(b.aboutNote2)}</p>`,
        actions: `<button type="button" class="btn btn-primary" data-close>继续浏览</button>`
      });
    },
    showCopyModal(title, tip, text) {
      showModal({
        title,
        bodyHtml: `<p class="note">${GD.esc(tip)}</p><pre>${GD.esc(text)}</pre>`,
        actions: `<button type="button" class="btn btn-primary" data-close>关闭</button>
          <button type="button" class="btn btn-soft" data-close>返回配置</button>`
      });
    },
    showConfirm(title, body, { cancel, ok, onOk }) {
      const m = showModal({
        title,
        bodyHtml: `<p>${GD.esc(body)}</p>`,
        actions: `<button type="button" class="btn btn-soft" data-close>${GD.esc(cancel)}</button>
          <button type="button" class="btn btn-accent" data-ok>${GD.esc(ok)}</button>`
      });
      m.root.querySelector('[data-ok]')?.addEventListener('click', () => { m.close(); onOk?.(); });
    },
    showDemandModal(summary) {
      showModal({
        title: '我的需求单',
        bodyHtml: `<p class="meta">尚未发送 · 可复制留存</p><pre id="demandSummary">${GD.esc(summary)}</pre>`,
        actions: `<button type="button" class="btn btn-accent" data-copy-sum>复制需求摘要</button>
          <button type="button" class="btn btn-soft" data-close>返回修改</button>
          <a class="btn btn-soft" data-close href="#/mine?tab=requests">去我的需求，稍后继续</a>`
      });
      document.querySelector('[data-copy-sum]')?.addEventListener('click', async (e) => {
        const r = await GD.copyWithFallback(summary);
        if (r.ok) { e.currentTarget.textContent = '已复制'; GD.toast('已复制'); }
        else { e.currentTarget.textContent = '请长按下方摘要手动复制'; }
      });
    },
    renderRoute({ path, query }) {
      GD.feed.destroy();
      const app = appEl();
      const main = mainEl();
      renderPersistBar(path);
      renderBottomNav(path);
      renderMineLink(path);
      measureHeader();
      const page = GD.pages.render(path, query);
      if (page.isFeed) {
        app.classList.add('is-feed');
        main.innerHTML = '';
        GD.feed.mount(main, GD.content, { showOverlay: true });
      } else {
        app.classList.remove('is-feed');
        main.innerHTML = page.html;
        if (query.section === 'experience') {
          requestAnimationFrame(() => document.getElementById('experience')?.scrollIntoView());
        } else {
          window.scrollTo(0, 0);
        }
        page.after?.(main);
      }
      document.title = path === '/' ? GD.content.brand.entryTitle : `咣当 · ${path}`;
      requestAnimationFrame(measureHeader);
    }
  };

  document.addEventListener('DOMContentLoaded', () => GD.app.init().catch((err) => {
    console.error(err);
    document.getElementById('main').innerHTML = `<div class="empty"><h1>加载失败</h1><p>无法读取内容数据。</p></div>`;
  }));
})(window.GD);
