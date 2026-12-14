window.GD = window.GD || {};
(function (GD) {
  const caseMap = () => Object.fromEntries(GD.content.cases.map((c) => [c.id, c]));
  const themeMap = () => Object.fromEntries(GD.content.themes.map((t) => [`${t.category}/${t.id}`, t]));

  function productEntries() {
    const h = GD.content.coreLogic.hall;
    const b = GD.content.coreLogic.bespoke;
    return `
      <section class="section">
        <p class="eyebrow">产品线入口</p>
        <h2>你想如何创作影像？</h2>
        <div class="two-product">
          <a class="product-entry" href="#/hall">
            ${GD.img('assets/images/guangdang/ref-2.png', h.homeImgAlt)}
            <div class="veil"></div>
            <div class="body">
              <h3>${GD.esc(h.name)}</h3>
              <p>${GD.esc(h.homeDesc)}</p>
              <span class="btn btn-ghost" style="width:fit-content">${GD.esc(h.homeCta)}</span>
            </div>
          </a>
          <a class="product-entry" href="#/bespoke">
            ${GD.img('assets/images/guangdang/ref-3.png', b.homeImgAlt)}
            <div class="veil"></div>
            <div class="body">
              <h3>${GD.esc(b.name)}</h3>
              <p>${GD.esc(b.homeDesc)}</p>
              <span class="btn btn-ghost" style="width:fit-content">${GD.esc(b.homeCta)}</span>
            </div>
          </a>
        </div>
      </section>`;
  }

  function renderHall() {
    const p = GD.content.hall;
    return `
      <div class="page page-product page-hall" id="page-hall">
        <header class="page-hero mica hero-emphasis">
          <p class="eyebrow">产品</p>
          <h1>${GD.esc(p.title)}</h1>
          <p class="lead emphasis">${GD.esc(p.subtitle)}</p>
        </header>
        <nav class="toc mica" aria-label="页内目录">
          <a href="#sec-intro">产品介绍</a><a href="#sec-hl">核心亮点</a>
          <a href="#sec-scenes">场景启发</a><a href="#sec-flow">合作流程</a>
        </nav>
        <div class="hero-media media-emphasis">${GD.img(p.hero, p.heroAlt)}</div>
        <section class="section prose" id="sec-intro-body">
          ${p.intro.map((t, i) => `<p class="${i === 0 ? 'prose-lead' : ''}">${GD.esc(t)}</p>`).join('')}
        </section>
        <section class="section" id="sec-hl">
          <h2>核心亮点</h2>
          <p class="lead">${GD.esc(p.highlightLead)}</p>
          <div class="card-grid cols-2">
            ${p.highlights.map((h) => `<article class="card mica"><div class="card-body"><h3>${GD.esc(h.t)}</h3><p>${GD.esc(h.d)}</p></div></article>`).join('')}
          </div>
        </section>
        <section class="section" id="sec-scenes">
          <h2>场景启发</h2>
          <p class="lead">${GD.esc(p.sceneLead)}</p>
          <div class="card-grid cols-2">
            ${p.scenes.map((s) => `
              <a class="card scene-card mica" href="#/category/${s.id}">
                <div class="card-media media-emphasis">
                  ${s.video ? `<video class="scene-video" muted loop playsinline autoplay preload="metadata" poster="${GD.esc(s.poster || s.img)}" src="${GD.esc(s.video)}" data-src="${GD.esc(s.video)}" aria-label="${GD.esc(s.title)}"></video>` : GD.img(s.img, s.title)}
                </div>
                <div class="card-body">
                  <h3>${GD.esc(s.title)}</h3>
                  <p class="scene-pos">${GD.esc(s.pos)}</p>
                  <div class="scene-meta-block">
                    <p class="scene-apps"><span class="scene-label">应用场景</span><span class="scene-value">${GD.esc(s.apps)}</span></p>
                    <p class="scene-clients"><span class="scene-label">适合客户</span><span class="scene-value">${GD.esc(s.clients)}</span></p>
                  </div>
                  ${s.caseTitle ? `<p class="scene-case-caption">${GD.esc(s.caseTitle)}</p>` : ''}
                  <span class="btn btn-soft scene-cta">${GD.esc(s.cta || '查看场景案例')}</span>
                </div>
              </a>`).join('')}
          </div>
          <p class="note note-readable">${GD.esc(p.sceneFoot)}</p>
        </section>
        <section class="section" id="sec-flow">
          <h2>合作流程</h2>
          <div class="flow-list">
            ${p.flow.map((f) => `<div class="flow-item mica"><div><strong>${GD.esc(f.t)}</strong><p class="note note-readable">${GD.esc(f.d)}</p></div></div>`).join('')}
          </div>
        </section>
        <section class="section panel mica contact-cta">
          <h2>${GD.esc(p.closing.title)}</h2>
          ${p.closing.lines.map((l, i) => `<p class="${i === 0 ? 'lead emphasis' : 'lead'}">${GD.esc(l)}</p>`).join('')}
          <div class="actions">
            <a class="btn btn-primary" href="#/cooperate?product=hall&source=product">联系我们</a>
            <a class="btn btn-soft" href="#/experience">进入互动体验</a>
          </div>
          <p class="note note-readable">${GD.esc(p.closing.note)}</p>
        </section>
      </div>`;
  }


  function renderBespoke() {
    const p = GD.content.bespoke;
    return `
      <div class="page page-product page-bespoke" id="page-bespoke">
        <header class="page-hero mica hero-emphasis">
          <p class="eyebrow">产品</p>
          <h1>${GD.esc(p.title)}</h1>
          <p class="lead emphasis">${GD.esc(p.subtitle)}</p>
        </header>
        <nav class="toc mica" aria-label="页内目录">
          <a href="#b-intro">产品介绍</a><a href="#b-hl">核心亮点</a>
          <a href="#b-scenes">场景启发</a><a href="#b-flow">合作流程</a>
        </nav>
        <div class="card-grid cols-2" id="b-intro">
          ${p.heroImgs.map((h) => `<div class="hero-media media-emphasis">${GD.img(h.src, h.alt)}<p class="meta" style="padding:8px 0">${GD.esc(h.alt)}</p></div>`).join('')}
        </div>
        <section class="section prose">${p.intro.map((t, i) => `<p class="${i === 0 ? 'prose-lead' : ''}">${GD.esc(t)}</p>`).join('')}</section>
        <section class="section" id="b-hl">
          <h2>核心亮点</h2>
          <p class="lead">${GD.esc(p.highlightLead)}</p>
          <div class="card-grid">${p.highlights.map((h) => `<article class="card mica"><div class="card-body"><h3>${GD.esc(h.t)}</h3><p>${GD.esc(h.d)}</p></div></article>`).join('')}</div>
        </section>
        <section class="section" id="b-scenes">
          <h2>场景启发</h2>
          <p class="lead">${GD.esc(p.sceneLead)}</p>
          <div class="card-grid cols-2">
            ${p.scenes.map((s, i) => `
              <article class="card scene-card mica scene-card-static bespoke-scene tone-${i % 4}">
                <div class="card-body">
                  <p class="scene-idx">0${i + 1}</p>
                  <h3>${GD.esc(s.title)}</h3>
                  <p class="scene-pos">${GD.esc(s.pos)}</p>
                  <div class="pill-row">${s.dirs.map((d) => `<span class="pill">${GD.esc(d)}</span>`).join('')}</div>
                </div>
              </article>`).join('')}
          </div>
          <p class="note note-readable">${GD.esc(p.sceneFoot)}</p>
        </section>
        <section class="section" id="b-flow">
          <h2>合作流程</h2>
          <p class="lead">${GD.esc(p.flowLead)}</p>
          <div class="flow-list">${p.flow.map((f) => `<div class="flow-item mica"><div><strong>${GD.esc(f.t)}</strong><p class="note note-readable">${GD.esc(f.d)}</p></div></div>`).join('')}</div>
        </section>
        <section class="section panel mica contact-cta">
          <h2>${GD.esc(p.closing.title)}</h2>
          ${p.closing.lines.map((l, i) => `<p class="${i === 0 ? 'lead emphasis' : 'lead'}">${GD.esc(l)}</p>`).join('')}
          <a class="btn btn-primary" href="#/cooperate?product=bespoke&source=product">联系我们</a>
          <p class="note note-readable">${GD.esc(p.closing.note)}</p>
        </section>
      </div>`;
  }


  function renderCase(id, query) {
    const c = caseMap()[id];
    if (!c) return render404();
    const fav = GD.store.isFavorite(c.id);
    const isHall = c.line === 'hall';
    const scene = isHall ? (GD.content.hall.scenes || []).find((s) => s.id === c.id) : null;

    const configChain = isHall && c.options ? `
      <section class="section">
        <h2>互动配置</h2>
        <div class="config-chain cols-${c.options.length}" aria-label="互动配置维度">
          ${c.options.map((opt, i) => `
            <div class="config-box mica">
              <span class="config-idx">${String(i + 1).padStart(2, '0')}</span>
              <strong>${GD.esc(opt.key)}</strong>
              <p class="note note-readable">${opt.type === 'year' ? '自主输入' : opt.type === 'text' ? '自主输入或选择' : opt.type === 'linked' ? '随上一项联动' : '预设选项'}</p>
              <div class="pill-row">
                ${(opt.choices || []).slice(0, 6).map((ch) => `<span class="pill">${GD.esc(ch)}</span>`).join('')}
                ${opt.map ? [...new Set(Object.values(opt.map).flat())].slice(0, 6).map((ch) => `<span class="pill">${GD.esc(ch)}</span>`).join('') : ''}
              </div>
            </div>
            ${i < c.options.length - 1 ? '<div class="config-link" aria-hidden="true"></div>' : ''}
          `).join('')}
        </div>
      </section>` : '';

    const sceneBlock = scene ? `
        <section class="section panel mica scene-on-case">
          <p class="eyebrow">场景启发</p>
          <h2>${GD.esc(scene.title)}</h2>
          <p class="lead">${GD.esc(scene.pos)}</p>
          <div class="scene-meta-block">
            <p class="scene-apps"><span class="scene-label">应用场景</span><span class="scene-value">${GD.esc(scene.apps)}</span></p>
            <p class="scene-clients"><span class="scene-label">适合客户</span><span class="scene-value">${GD.esc(scene.clients)}</span></p>
          </div>
        </section>` : '';

    const bespokeBody = !isHall ? `
        <section class="section mica panel">
          <h2>客户需求</h2>
          <p class="lead">${GD.esc(c.need)}</p>
        </section>
        <section class="section">
          <h2>影片说明</h2>
          <p class="prose">${GD.esc(c.intro)}</p>
          ${c.materials ? `<p class="note note-readable">创作资料：${GD.esc(c.materials)}</p>` : ''}
        </section>
        <section class="section">
          <h2>过程参考</h2>
          <div class="shot-grid">
            ${c.shots.map((s, i) => `
              <article class="shot mica">
                ${GD.img(s.img, s.title)}
                <div class="pad">
                  <strong>${i + 1}. ${GD.esc(s.title)}</strong>
                  <p class="note note-readable">${GD.esc(s.desc)}</p>
                  ${s.note ? `<p class="meta">${GD.esc(s.note)}</p>` : ''}
                </div>
              </article>`).join('')}
          </div>
        </section>
        <section class="section panel mica">
          <h2>${GD.esc(c.result.title)}</h2>
          ${c.result.brand ? `<p class="lead">${GD.esc(c.result.brand)}</p>` : ''}
        </section>
        <section class="section panel mica contact-cta">
          <h2>把你的故事，交给创作团队。</h2>
          <p class="note note-readable">先说说用途与现有资料，制作范围与周期按需求确认。</p>
          <a class="btn btn-primary" href="#/cooperate?product=bespoke&source=experience&direction=${encodeURIComponent(c.scene)}">联系我们</a>
        </section>` : '';

    const hallBody = isHall ? `
        ${sceneBlock}
        <section class="section">
          <h2>客户需求</h2>
          <p class="lead">${GD.esc(c.need)}</p>
          <p class="prose">${GD.esc(c.intro)}</p>
        </section>
        ${configChain}
        <section class="section">
          <div class="shot-grid">
            ${c.shots.map((s, i) => `
              <article class="shot mica">
                ${GD.img(s.img, s.title)}
                <div class="pad">
                  <strong>${i + 1}. ${GD.esc(s.title)}</strong>
                  <p class="note note-readable">${GD.esc(s.desc)}</p>
                  ${s.note ? `<p class="meta">${GD.esc(s.note)}</p>` : ''}
                </div>
              </article>`).join('')}
          </div>
        </section>
        <section class="section panel mica">
          <h2>${GD.esc(c.result.title)}</h2>
          ${c.result.brand ? `<p class="lead">${GD.esc(c.result.brand)}</p>` : ''}
          ${c.result.prep ? `<p class="note note-readable">素材准备：${GD.esc(c.result.prep)}</p>` : ''}
        </section>
        <section class="section" id="experience">
          <h2>现在，换你成为主角。</h2>
          <p class="lead">一张照片，选出你的版本。</p>
          <div id="caseExpRoot"></div>
          <p class="meta" style="margin-top:8px">想把这个主题带到你的活动？ <a href="#/cooperate?product=hall&source=experience&theme=${c.id}">联系我们</a></p>
        </section>` : '';

    return `
      <div class="page" data-case="${GD.esc(c.id)}">
        <div class="case-hero media-emphasis">
          <img src="${GD.esc(c.poster)}" alt="${GD.esc(c.title)} · 画面参考" decoding="async" />
        </div>
        <p class="meta">${GD.esc(GD.content.ui.states.caseTag)}</p>
        <header class="page-hero">
          <p class="eyebrow">${GD.esc(c.path)}</p>
          <h1>${GD.esc(c.title)}</h1>
        </header>
        <div class="actions">
          ${isHall ? `<button type="button" class="btn btn-accent" data-action="start-exp">体验这个主题</button>
            <a class="btn btn-soft" href="#/cooperate?product=hall&source=application&direction=${encodeURIComponent(c.scene)}&theme=${c.id}">联系我们</a>` :
            `<a class="btn btn-accent" href="#/cooperate?product=bespoke&source=application&direction=${encodeURIComponent(c.scene)}">联系我们</a>`}
          <button type="button" class="btn btn-ghost" data-action="fav">${fav ? '已私藏' : '私藏'}</button>
          <a class="btn btn-soft" href="#/mine?tab=saved">我的私藏</a>
        </div>
        ${isHall ? hallBody : bespokeBody}
      </div>`;
  }


  function bindCasePage(root, id) {
    const c = caseMap()[id];
    if (!c) return;
    root.querySelector('[data-action="fav"]')?.addEventListener('click', (e) => {
      const r = GD.store.toggleFavorite(id);
      e.currentTarget.textContent = r.added ? '已私藏' : '私藏';
      GD.toast(r.added ? (r.persisted ? GD.content.ui.states.savedOk : '已私藏，本次浏览中可在我的中查看') : GD.content.ui.states.unsavedOk);
    });
    if (c.line === 'hall') {
      const mountExp = () => {
        if (!GD.store.isUnlocked()) {
          GD.qs('#caseExpRoot', root).innerHTML = `
            <div class="panel mica">
              <p>${GD.esc(GD.content.ui.states.experienceLocked)}</p>
              <a class="btn btn-accent" href="#/experience-gate?next=${encodeURIComponent('/category/' + id + '?section=experience')}">输入体验码，开始体验</a>
            </div>`;
          return;
        }
        renderCaseExperience(GD.qs('#caseExpRoot', root), c);
      };
      root.querySelector('[data-action="start-exp"]')?.addEventListener('click', () => {
        if (!GD.store.isUnlocked()) {
          GD.router.go('/experience-gate', { next: `/category/${id}?section=experience` });
          return;
        }
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      });
      mountExp();
    }
  }

  function renderCaseExperience(el, c) {
    let draft = GD.store.getCaseExp(c.id) || { step: 1, options: {}, photoUrl: null, photoName: '', authorized: false, customTexts: {} };
    const save = () => GD.store.setCaseExp(c.id, draft);

    const paint = () => {
      const steps = `
        <div class="steps">
          <span class="step-dot ${draft.step === 1 ? 'is-on' : ''}">1 选择你的设定</span>
          <span class="step-dot ${draft.step === 2 ? 'is-on' : ''}">2 添加主角照片</span>
          <span class="step-dot ${draft.step === 3 ? 'is-on' : ''}">3 我的主角设定</span>
        </div>`;
      if (draft.step === 1) {
        el.innerHTML = `<div class="panel">${steps}<h3>选择你的设定</h3>
          ${c.options.map((opt) => renderOptionGroup(opt, draft, c)).join('')}
          <button type="button" class="btn btn-primary" data-next ${canProceedOptions(c, draft) ? '' : 'disabled'}>下一步：准备照片</button>
          <p class="note">每组选择一项后才可继续</p></div>`;
      } else if (draft.step === 2) {
        el.innerHTML = `<div class="panel">${steps}<h3>准备主角照片</h3>
          <p class="note">照片选填 · 单人正脸 · 仅本机预览，不上传</p>
          <div class="photo-box">
            ${draft.photoUrl ? `<img class="photo-preview" src="${draft.photoUrl}" alt="仅本机预览" />` : ''}
            <label class="btn btn-soft">${draft.photoUrl ? '更换照片' : '选择一张照片'}
              <input type="file" accept="image/jpeg,image/png,image/webp" hidden data-photo />
            </label>
            ${draft.photoUrl ? `<button type="button" class="btn btn-ghost" data-remove-photo>移除照片</button>` : ''}
            <p class="meta">JPG / PNG / WebP，10MB以内</p>
            <p class="warn" data-photo-err hidden></p>
            ${draft.photoUrl ? `<label><input type="checkbox" data-auth ${draft.authorized ? 'checked' : ''}/> 我确认已获得这张照片的使用授权</label>` : ''}
          </div>
          <div class="actions">
            <button type="button" class="btn btn-soft" data-prev>上一步</button>
            <button type="button" class="btn btn-primary" data-next2>${draft.photoUrl ? '下一步：确认信息' : '暂不选照片，确认配置'}</button>
          </div></div>`;
      } else {
        const preview = buildPreview(c, draft);
        el.innerHTML = `<div class="panel">${steps}<h3>我的主角设定</h3>
          <p class="lead">${GD.esc(preview)}</p>
          <p class="note">故事设定已就绪。生成未开放，可先复制配置。</p>
          <p class="meta">${draft.photoUrl ? '已选择单人照片 / 仅本机预览' : '未选择照片 / 照片选填'}</p>
          <div class="actions">
            <button type="button" class="btn btn-soft" data-edit-opts>修改内容</button>
            <button type="button" class="btn btn-soft" data-edit-photo>修改照片</button>
            <button type="button" class="btn btn-accent" data-copy>复制我的配置</button>
            <button type="button" class="btn btn-soft" disabled>生成服务待接入</button>
          </div>
          <p class="ok" data-copied hidden>配置已复制</p>
        </div>`;
      }
      wire();
    };

    function wire() {
      el.querySelectorAll('[data-choice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-key');
          const val = btn.getAttribute('data-choice');
          draft.options[key] = val;
          // clear linked children
          c.options.forEach((opt) => {
            if (opt.linkTo === key) delete draft.options[opt.key];
          });
          delete draft.customTexts[key];
          save(); paint();
        });
      });
      el.querySelectorAll('[data-year]').forEach((inp) => {
        inp.addEventListener('input', () => {
          draft.options[inp.getAttribute('data-key')] = inp.value.trim();
          save();
          const next = el.querySelector('[data-next]');
          if (next) next.disabled = !canProceedOptions(c, draft);
        });
      });
      el.querySelectorAll('[data-custom]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const key = inp.getAttribute('data-key');
          draft.customTexts[key] = inp.value;
          draft.options[key] = inp.value.trim();
          save();
          const next = el.querySelector('[data-next]');
          if (next) next.disabled = !canProceedOptions(c, draft);
        });
      });
      el.querySelector('[data-next]')?.addEventListener('click', () => { draft.step = 2; save(); paint(); });
      el.querySelector('[data-prev]')?.addEventListener('click', () => { draft.step = 1; save(); paint(); });
      el.querySelector('[data-next2]')?.addEventListener('click', () => {
        if (draft.photoUrl && !draft.authorized) {
          GD.toast('确认照片授权后继续');
          return;
        }
        draft.step = 3; save(); paint();
      });
      el.querySelector('[data-photo]')?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        const check = await GD.isPhotoValid(file);
        const err = el.querySelector('[data-photo-err]');
        if (!check.ok) {
          if (err) { err.hidden = false; err.textContent = check.msg; }
          return;
        }
        if (draft.photoUrl) URL.revokeObjectURL(draft.photoUrl);
        draft.photoUrl = URL.createObjectURL(file);
        draft.photoName = file.name;
        draft.authorized = false;
        save(); paint();
      });
      el.querySelector('[data-remove-photo]')?.addEventListener('click', () => {
        if (draft.photoUrl) URL.revokeObjectURL(draft.photoUrl);
        draft.photoUrl = null; draft.photoName = ''; draft.authorized = false; save(); paint();
      });
      el.querySelector('[data-auth]')?.addEventListener('change', (e) => {
        draft.authorized = e.target.checked; save();
      });
      el.querySelector('[data-edit-opts]')?.addEventListener('click', () => { draft.step = 1; save(); paint(); });
      el.querySelector('[data-edit-photo]')?.addEventListener('click', () => { draft.step = 2; save(); paint(); });
      el.querySelector('[data-copy]')?.addEventListener('click', async () => {
        const text = buildCaseCopy(c, draft);
        const r = await GD.copyWithFallback(text);
        if (r.ok) {
          const n = el.querySelector('[data-copied]'); if (n) n.hidden = false;
          GD.toast('配置已复制');
        } else GD.app.showCopyModal('我的体验配置', '复制下方文字，照片仅留在本机。', text);
      });
    }
    paint();
  }

  function renderOptionGroup(opt, draft, c) {
    if (opt.type === 'year') {
      return `<div class="field"><label>${GD.esc(opt.key)}</label>
        <input data-year data-key="${GD.esc(opt.key)}" maxlength="4" inputmode="numeric" placeholder="例如 2019" value="${GD.esc(draft.options[opt.key] || '')}" />
        <p class="note">${GD.esc(opt.note || '填写四位年份。')}</p></div>`;
    }
    let choices = opt.choices || [];
    if (opt.type === 'linked') {
      const parent = draft.options[opt.linkTo];
      choices = parent && opt.map[parent] ? opt.map[parent] : [];
      if (!parent) {
        return `<div class="field"><label>${GD.esc(opt.key)}</label><p class="note">请先选择${GD.esc(opt.linkTo)}</p></div>`;
      }
    }
    const custom = opt.type === 'choiceOrText';
    return `<div class="field"><label>${GD.esc(opt.key)}</label>
      ${opt.note ? `<p class="note">${GD.esc(opt.note)}</p>` : ''}
      <div class="choice-grid">
        ${choices.map((ch) => `<button type="button" class="choice ${draft.options[opt.key] === ch ? 'is-on' : ''}" data-key="${GD.esc(opt.key)}" data-choice="${GD.esc(ch)}">${GD.esc(ch)}</button>`).join('')}
      </div>
      ${custom ? `<input data-custom data-key="${GD.esc(opt.key)}" placeholder="${GD.esc(opt.textPlaceholder || '自定义')}" value="${GD.esc(draft.customTexts[opt.key] || (choices.includes(draft.options[opt.key]) ? '' : (draft.options[opt.key] || '')))}" />` : ''}
    </div>`;
  }

  function canProceedOptions(c, draft) {
    return c.options.every((opt) => {
      if (opt.type === 'year') return /^\d{4}$/.test(draft.options[opt.key] || '');
      if (opt.type === 'linked') {
        const parent = draft.options[opt.linkTo];
        if (!parent) return false;
        return !!(draft.options[opt.key]);
      }
      return !!(draft.options[opt.key] && String(draft.options[opt.key]).trim());
    });
  }

  function buildPreview(c, draft) {
    let tpl = c.previewTpl || '';
    Object.entries(draft.options).forEach(([k, v]) => {
      tpl = tpl.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    });
    // also common aliases in templates
    tpl = tpl.replace(/\{红毯造型\}/g, draft.options['红毯造型'] || '')
      .replace(/\{高光Pose\}/g, draft.options['高光Pose'] || '');
    return tpl;
  }

  function buildCaseCopy(c, draft) {
    const lines = [
      '咣当 AI影像 · 我的体验配置',
      `主题：${c.title}`,
      '参与方式：单人主角'
    ];
    Object.entries(draft.options).forEach(([k, v]) => lines.push(`${k}：${v}`));
    lines.push(`照片：${draft.photoUrl ? '已选，仅本机预览，复制内容不含照片' : '未选择照片'}`);
    lines.push('生成服务待接入；此配置未上传，不会创建生成任务。');
    return lines.join('\n');
  }

  function renderWorks(query) {
    const view = query.view === 'published' || query.product === 'bespoke' && !query.view ? 'published' : 'demo';
    // if product=bespoke without view -> published per original
    const isPublished = query.view === 'published' || (query.product === 'bespoke' && query.view !== 'demo' && query.view !== 'library');
    const hallCases = GD.content.cases.filter((c) => c.line === 'hall');
    return `
      <div class="page">
        <header class="page-hero">
          <p class="eyebrow">立即体验</p>
          <h1>${isPublished ? '样片' : '互动 Demo'}</h1>
          <p class="lead">${isPublished ? '正式授权样片上架前，可先浏览创意案例与体验设定。' : '四个案例内主题体验、九个主题配置，以及自由试用。'}</p>
        </header>
        <div class="tabs">
          <a class="tab ${!isPublished ? 'is-on' : ''}" href="#/works?view=library">互动 Demo</a>
          <a class="tab ${isPublished ? 'is-on' : ''}" href="#/works?view=published">样片</a>
        </div>
        ${isPublished ? `
          <div class="empty">
            <strong>${GD.esc(GD.content.ui.states.publishedEmpty)}</strong>
            <p>当前 publishedWorks 与 cases 公开样片为空。</p>
            <div class="actions">
              <a class="btn btn-accent" href="#/experience">进入互动体验</a>
              <a class="btn btn-soft" href="#/cooperate">整理合作需求</a>
            </div>
          </div>` : `
          <section class="section">
            <h2>互动 Demo：四个案例内主题体验</h2>
            <div class="card-grid cols-2">
              ${hallCases.map((c) => `
                <a class="card" href="#${c.route}">
                  <div class="card-media">${GD.img(c.cover, c.title)}</div>
                  <div class="card-body"><h3>${GD.esc(c.title)}</h3>
                  <p class="meta">创意案例 · 画面参考</p></div>
                </a>`).join('')}
            </div>
          </section>
          <section class="section">
            <h2>更多主题 Demo：九个独立主题配置</h2>
            <p class="note">生成未开放 · 单人主角。实际进入配置需统一体验码。</p>
            <div class="accordion">
              ${['brand','event','team','campus'].map((cat) => {
                const list = GD.content.themes.filter((t) => t.category === cat);
                const title = {brand:'品牌传播',event:'活动互动',team:'企业文化',campus:'校园纪念'}[cat];
                return `<details><summary>${title}（${list.length}）</summary><div class="acc-body">
                  ${list.map((t) => `<a class="btn btn-soft" href="#/experience/${t.category}/${t.id}">${GD.esc(t.name)}</a>`).join(' ')}
                </div></details>`;
              }).join('')}
            </div>
          </section>
          <section class="section">
            <h2>自由试用</h2>
            <div class="card-grid cols-2">
              <a class="card" href="#/experience-center?mode=template"><div class="card-body"><h3>模板设定体验</h3><p>选模板 → 照片（选填）→ 查看设定</p></div></a>
              <a class="card" href="#/experience-center?mode=custom"><div class="card-body"><h3>自定义故事体验</h3><p>选身份、场景、行为 → 照片 → 查看设定</p></div></a>
            </div>
          </section>`}
        ${productEntries()}
      </div>`;
  }

  function renderGate(query) {
    const unlocked = GD.store.isUnlocked();
    if (unlocked) {
      return `
        <div class="page">
          <div class="gate-card">
            <p class="eyebrow">体验已解锁</p>
            <h1>已解锁<span class="no-break">互动影像馆</span></h1>
            <p class="lead">体验已开启，可进入案例主题设定、主题配置与自由试用。</p>
            <div class="actions" style="justify-content:center">
              <a class="btn btn-accent" href="#/works?view=library">进入互动 Demo 库</a>
              <a class="btn btn-soft" href="#/experience-center?mode=template">模板体验</a>
              <a class="btn btn-soft" href="#/experience-center?mode=custom">自定义体验</a>
            </div>
            <p class="note">公开站点仍可浏览案例与产品说明；开始互动流程从这里进入。</p>
            ${query.next ? `<a class="btn btn-primary" href="#${GD.esc(query.next)}">继续刚才的体验</a>` : ''}
          </div>
          <section class="section">
            <h2>可体验内容</h2>
            <div class="card-grid cols-2">
              ${GD.content.cases.filter(c=>c.hasExperience).map(c=>`
                <a class="card" href="#${c.route}?section=experience"><div class="card-media">${GD.img(c.cover,c.title)}</div>
                <div class="card-body"><h3>${GD.esc(c.title)}</h3><p>案例内主题体验</p></div></a>`).join('')}
            </div>
          </section>
        </div>`;
    }
    return `
      <div class="page">
        <div class="gate-card">
          <p class="eyebrow">互动体验</p>
          <h1>开启<span class="no-break">互动影像馆</span></h1>
          <p class="lead">请输入您获得的体验码，即可进入交互式<span class="no-break">AI互动影像馆</span>，体验主题设定与互动玩法。</p>
          <div class="field">
            <label for="expCode">体验码</label>
            <input id="expCode" class="code-input" autocomplete="off" placeholder="请输入体验码" />
          </div>
          <p class="warn" id="codeErr" hidden>体验码不正确，请再试一次。</p>
          <button type="button" class="btn btn-accent btn-block" id="unlockBtn">进入体验</button>
        </div>
      </div>`;
  }

  function bindGate(root, query) {
    if (GD.store.isUnlocked()) return;
    const btn = GD.qs('#unlockBtn', root);
    const input = GD.qs('#expCode', root);
    const err = GD.qs('#codeErr', root);
    const tryUnlock = () => {
      const val = (input.value || '').trim();
      if (val.toUpperCase() === String(window.GD_CONFIG.EXPERIENCE_CODE).toUpperCase()) {
        GD.store.unlock();
        GD.toast('体验已解锁');
        if (query.next) location.hash = '#' + query.next;
        else GD.router.go('/experience', {});
        // force re-render
        GD.app.refresh();
      } else {
        err.hidden = false;
      }
    };
    btn?.addEventListener('click', tryUnlock);
    input?.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryUnlock(); });
  }

  function guardExperience(path, query) {
    if (GD.store.isUnlocked()) return null;
    return renderGate({ ...query, next: path + (Object.keys(query).length ? '?' + new URLSearchParams(query).toString() : '') });
  }

  function renderThemeExperience(category, themeId) {
    const t = GD.content.themes.find((x) => x.category === category && x.id === themeId);
    if (!t) return render404();
    if (!GD.store.isUnlocked()) return renderGate({ next: `/experience/${category}/${themeId}` });
    return `<div class="page" id="themeExp"><div id="themeRoot"></div></div>`;
  }

  function bindThemeExperience(root, category, themeId) {
    const t = GD.content.themes.find((x) => x.category === category && x.id === themeId);
    if (!t || !GD.store.isUnlocked()) return;
    const el = GD.qs('#themeRoot', root);
    let draft = GD.store.getThemeDraft();
    if (!draft || draft.themeKey !== `${category}/${themeId}`) {
      draft = { themeKey: `${category}/${themeId}`, step: 1, options: {}, photoUrl: null, authorized: false };
    }
    const save = () => GD.store.setThemeDraft(draft);
    const paint = () => {
      const steps = `<div class="steps">
        <span class="step-dot ${draft.step===1?'is-on':''}">选择内容</span>
        <span class="step-dot ${draft.step===2?'is-on':''}">准备照片</span>
        <span class="step-dot ${draft.step===3?'is-on':''}">确认信息</span></div>`;
      if (draft.step === 1) {
        el.innerHTML = `<div class="panel">${steps}
          <p class="eyebrow">${GD.esc(t.name)}</p>
          <h2>配置你的故事</h2>
          <p class="note">${GD.esc(t.hint)} · 生成未开放 · 单人主角</p>
          ${GD.img(t.img, t.name)}
          ${t.groups.map((g) => `<div class="field"><label>${GD.esc(g.k)}</label>
            <div class="choice-grid">${g.c.map((ch)=>`<button type="button" class="choice ${draft.options[g.k]===ch?'is-on':''}" data-k="${GD.esc(g.k)}" data-v="${GD.esc(ch)}">${GD.esc(ch)}</button>`).join('')}</div>
          </div>`).join('')}
          <button class="btn btn-primary" data-go2 ${t.groups.every(g=>draft.options[g.k])?'':'disabled'}>下一步：准备照片</button>
          <p class="note">每组选择一项</p>
          <button class="btn btn-soft" data-change>更换主题</button>
        </div>`;
      } else if (draft.step === 2) {
        el.innerHTML = `<div class="panel">${steps}<h2>准备主角照片</h2>
          <p class="note">照片选填 · 单人正脸 · 仅本机预览，不上传</p>
          <div class="photo-box">
            ${draft.photoUrl?`<img class="photo-preview" src="${draft.photoUrl}" alt="仅本机预览"/>`:''}
            <label class="btn btn-soft">${draft.photoUrl?'更换照片':'选择一张照片'}<input type="file" accept="image/jpeg,image/png,image/webp" hidden data-photo/></label>
            ${draft.photoUrl?`<button class="btn btn-ghost" data-rm>移除照片</button>`:''}
            <p class="meta">JPG / PNG / WebP，10MB以内</p>
            <p class="warn" data-err hidden></p>
            ${draft.photoUrl?`<label><input type="checkbox" data-auth ${draft.authorized?'checked':''}/> 我确认已获得这张照片的使用授权</label>`:''}
          </div>
          <div class="actions">
            <button class="btn btn-soft" data-back>上一步</button>
            <button class="btn btn-primary" data-go3>${draft.photoUrl?'下一步：确认信息':'暂不选照片，确认配置'}</button>
          </div></div>`;
      } else {
        el.innerHTML = `<div class="panel">${steps}<h2>确认你的选择</h2>
          <div><strong>故事内容</strong>${t.groups.map(g=>`<p class="note">${GD.esc(g.k)}：${GD.esc(draft.options[g.k]||'')}</p>`).join('')}</div>
          <p class="meta">主角照片（选填）：${draft.photoUrl?'已选择单人照片 / 仅本机预览':'未选择照片 / 照片选填'}</p>
          <p class="note">故事设定已就绪。生成未开放，可先复制配置。</p>
          <div class="actions">
            <button class="btn btn-soft" data-edit1>修改内容</button>
            <button class="btn btn-soft" data-edit2>修改照片</button>
            <button class="btn btn-accent" data-copy>复制我的配置</button>
            <button class="btn btn-soft" disabled>生成暂未开放</button>
          </div>
          <div class="panel" style="margin-top:8px">
            <strong>把这个主题用于你的项目</strong>
            <p class="note">围绕活动目标、品牌呈现和参与规模，规划合适的互动方式。</p>
            <a class="btn btn-primary" href="#/cooperate?product=hall&source=theme&theme=${t.id}">整理合作需求</a>
          </div>
          <button class="btn btn-soft" data-change>更换主题</button>
        </div>`;
      }
      el.querySelectorAll('[data-k]').forEach((b)=>b.addEventListener('click',()=>{draft.options[b.dataset.k]=b.dataset.v;save();paint();}));
      el.querySelector('[data-go2]')?.addEventListener('click',()=>{draft.step=2;save();paint();});
      el.querySelector('[data-back]')?.addEventListener('click',()=>{draft.step=1;save();paint();});
      el.querySelector('[data-go3]')?.addEventListener('click',()=>{
        if(draft.photoUrl && !draft.authorized){GD.toast('确认照片授权后继续');return;}
        draft.step=3;save();paint();
      });
      el.querySelector('[data-edit1]')?.addEventListener('click',()=>{draft.step=1;save();paint();});
      el.querySelector('[data-edit2]')?.addEventListener('click',()=>{draft.step=2;save();paint();});
      el.querySelector('[data-photo]')?.addEventListener('change', async (e)=>{
        const file=e.target.files?.[0]; const check=await GD.isPhotoValid(file);
        const err=el.querySelector('[data-err]');
        if(!check.ok){ if(err){err.hidden=false;err.textContent=check.msg;} return; }
        if(draft.photoUrl) URL.revokeObjectURL(draft.photoUrl);
        draft.photoUrl=URL.createObjectURL(file); draft.authorized=false; save(); paint();
      });
      el.querySelector('[data-rm]')?.addEventListener('click',()=>{ if(draft.photoUrl) URL.revokeObjectURL(draft.photoUrl); draft.photoUrl=null; draft.authorized=false; save(); paint();});
      el.querySelector('[data-auth]')?.addEventListener('change',(e)=>{draft.authorized=e.target.checked;save();});
      el.querySelector('[data-copy]')?.addEventListener('click', async ()=>{
        const lines=['咣当 AI影像 · 我的主题配置',`主题：${t.name}`,'参与方式：单人主角'];
        t.groups.forEach(g=>lines.push(`${g.k}：${draft.options[g.k]||''}`));
        lines.push(`照片：${draft.photoUrl?'已选，仅本机预览，复制内容不含照片':'未选择照片'}`);
        lines.push('真实生成尚未开放，此配置不会创建生成任务。');
        const text=lines.join('\n');
        const r=await GD.copyWithFallback(text);
        if(r.ok) GD.toast('配置已复制'); else GD.app.showCopyModal('我的主题配置','长按复制文字，照片仅留在本机。',text);
      });
      el.querySelector('[data-change]')?.addEventListener('click',()=>{
        const has = Object.keys(draft.options).length || draft.photoUrl;
        if(!has){ GD.router.go('/works'); return; }
        GD.app.showConfirm('更换主题？','更换后，当前主题的选择和本机照片将被清空。复制的文字配置可继续留存。',{
          cancel:'保留当前配置', ok:'更换并清空', onOk:()=>{ GD.store.clearThemeDraft(); GD.router.go('/works'); }
        });
      });
    };
    paint();
  }

  function renderCenter(query) {
    const mode = query.mode === 'custom' ? 'custom' : 'template';
    if (!GD.store.isUnlocked()) return renderGate({ next: `/experience-center?mode=${mode}` });
    return `<div class="page"><div id="centerRoot" data-mode="${mode}"></div></div>`;
  }

  function bindCenter(root, query) {
    const mode = query.mode === 'custom' ? 'custom' : 'template';
    if (!GD.store.isUnlocked()) return;
    const el = GD.qs('#centerRoot', root);
    const ec = GD.content.experienceCenter;
    let draft = GD.store.getCenterDraft(mode) || { step: 1, templateId: null, identity: '', scene: '', action: '', photoUrl: null, authorized: false };
    const save = () => GD.store.setCenterDraft(mode, draft);
    const paint = () => {
      if (mode === 'template' && draft.step === 1) {
        el.innerHTML = `<div class="panel"><h2>选择模板</h2>
          <div class="card-grid">${ec.templates.map(t=>`
            <button type="button" class="card" data-tpl="${t.id}" style="text-align:left">
              <div class="card-media">${GD.img(t.img,t.name)}</div>
              <div class="card-body"><h3>${GD.esc(t.name)}</h3>
              <p class="meta">${GD.esc(t.identity)} · ${GD.esc(t.scene)} · ${GD.esc(t.action)}</p></div>
            </button>`).join('')}</div></div>`;
        el.querySelectorAll('[data-tpl]').forEach(b=>b.addEventListener('click',()=>{
          const t=ec.templates.find(x=>x.id===b.dataset.tpl);
          draft.templateId=t.id; draft.identity=t.identity; draft.scene=t.scene; draft.action=t.action; draft.step=2; save(); paint();
        }));
        return;
      }
      if (mode === 'custom' && draft.step === 1) {
        el.innerHTML = `<div class="panel"><h2>自定义故事</h2>
          <div class="field"><label>01 你想成为谁</label><div class="choice-grid">${ec.custom.identities.map(i=>`<button class="choice ${draft.identity===i?'is-on':''}" data-id="${GD.esc(i)}">${GD.esc(i)}</button>`).join('')}</div></div>
          <div class="field"><label>02 这段故事发生在哪里</label><div class="choice-grid">${ec.custom.scenes.map(i=>`<button class="choice ${draft.scene===i?'is-on':''}" data-sc="${GD.esc(i)}">${GD.esc(i)}</button>`).join('')}</div></div>
          <div class="field"><label>03 你想在这里做什么</label><input data-story-act placeholder="${GD.esc(ec.custom.actionPlaceholder)}" value="${GD.esc(draft.action)}"/></div>
          <button class="btn btn-primary" data-next ${draft.identity&&draft.scene&&draft.action.trim()?'':'disabled'}>下一步：准备照片</button>
        </div>`;
        const syncNext = () => {
          const next = el.querySelector('[data-next]');
          if (next) next.disabled = !(draft.identity && draft.scene && String(draft.action || '').trim());
        };
        el.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>{
          draft.identity=b.dataset.id; save();
          el.querySelectorAll('[data-id]').forEach(x=>x.classList.toggle('is-on', x===b));
          syncNext();
        }));
        el.querySelectorAll('[data-sc]').forEach(b=>b.addEventListener('click',()=>{
          draft.scene=b.dataset.sc; save();
          el.querySelectorAll('[data-sc]').forEach(x=>x.classList.toggle('is-on', x===b));
          syncNext();
        }));
        el.querySelector('[data-story-act]')?.addEventListener('input',(e)=>{draft.action=e.target.value;save(); syncNext();});
        el.querySelector('[data-next]')?.addEventListener('click',()=>{draft.step=2;save();paint();});
        return;
      }
      if (draft.step === 2) {
        el.innerHTML = `<div class="panel"><h2>准备照片（选填）</h2>
          <p class="note">仅本机预览，不上传</p>
          <div class="photo-box">
            ${draft.photoUrl?`<img class="photo-preview" src="${draft.photoUrl}" alt="仅本机预览"/>`:''}
            <label class="btn btn-soft">${draft.photoUrl?'更换照片':'选择一张照片'}<input type="file" accept="image/jpeg,image/png,image/webp" hidden data-photo/></label>
            ${draft.photoUrl?`<button class="btn btn-ghost" data-rm>移除照片</button>`:''}
            <p class="warn" data-err hidden></p>
            ${draft.photoUrl?`<label><input type="checkbox" data-auth ${draft.authorized?'checked':''}/> 我确认已获得这张照片的使用授权</label>`:''}
          </div>
          <div class="actions">
            <button class="btn btn-soft" data-back>返回</button>
            <button class="btn btn-primary" data-go3>查看设定</button>
          </div></div>`;
        el.querySelector('[data-back]')?.addEventListener('click',()=>{draft.step=1;save();paint();});
        el.querySelector('[data-go3]')?.addEventListener('click',()=>{
          if(draft.photoUrl && !draft.authorized){GD.toast('确认照片授权后继续');return;}
          draft.step=3;save();paint();
        });
        el.querySelector('[data-photo]')?.addEventListener('change', async (e)=>{
          const file=e.target.files?.[0]; const check=await GD.isPhotoValid(file);
          const err=el.querySelector('[data-err]');
          if(!check.ok){if(err){err.hidden=false;err.textContent=check.msg;}return;}
          if(draft.photoUrl) URL.revokeObjectURL(draft.photoUrl);
          draft.photoUrl=URL.createObjectURL(file); draft.authorized=false; save(); paint();
        });
        el.querySelector('[data-rm]')?.addEventListener('click',()=>{if(draft.photoUrl) URL.revokeObjectURL(draft.photoUrl); draft.photoUrl=null; draft.authorized=false; save(); paint();});
        el.querySelector('[data-auth]')?.addEventListener('change',(e)=>{draft.authorized=e.target.checked;save();});
        return;
      }
      // step 3
      const tpl = ec.templates.find(x=>x.id===draft.templateId);
      el.innerHTML = `<div class="panel"><h2>设定预览已完成</h2>
        <h3>这次，你会这样出场</h3>
        <p class="note">可复制保存这份设定，生成服务待接入。</p>
        <p class="lead">身份：${GD.esc(draft.identity)}<br/>场景：${GD.esc(draft.scene)}<br/>做什么：${GD.esc(draft.action)}</p>
        <p class="meta">场景参考 · 非生成结果</p>
        <p class="meta">${draft.photoUrl?'已选择人物照片 / 仅本机预览':'未选择照片 / 照片选填'}</p>
        <p class="note">配置可复制；照片仅留在本机，未创建生成任务。</p>
        <div class="actions">
          <button class="btn btn-soft" data-back>${mode==='template'?'更换模板':'修改内容'}</button>
          <button class="btn btn-soft" data-photo-edit>修改照片</button>
          <button class="btn btn-accent" data-copy>复制我的配置</button>
          <button class="btn btn-soft" disabled>生成服务待接入</button>
          <a class="btn btn-primary" href="#/cooperate?product=hall&source=experience">整理合作需求</a>
        </div></div>`;
      el.querySelector('[data-back]')?.addEventListener('click',()=>{draft.step=1;save();paint();});
      el.querySelector('[data-photo-edit]')?.addEventListener('click',()=>{draft.step=2;save();paint();});
      el.querySelector('[data-copy]')?.addEventListener('click', async ()=>{
        const text = [
          '咣当 AI影像 · 我的体验配置',
          `玩法：${mode==='template'?'模板体验':'自定义体验'}`,
          mode==='template' && tpl ? `设定模板：${tpl.name}` : null,
          `身份：${draft.identity}`,
          `场景：${draft.scene}`,
          `做什么：${draft.action}`,
          `照片：${draft.photoUrl?'已选，仅本机预览，复制内容不含照片':'未选择照片'}`,
          '生成服务待接入；此配置未上传，不会创建生成任务。'
        ].filter(Boolean).join('\n');
        const r=await GD.copyWithFallback(text);
        if(r.ok) GD.toast('配置已复制'); else GD.app.showCopyModal('我的体验配置','复制下方文字，照片仅留在本机。',text);
      });
    };
    paint();
  }

  function renderCooperate(query) {
    if (!query.product) {
      return `
        <div class="page">
          <header class="page-hero"><p class="eyebrow">联系我们</p><h1>一起，让想法成形</h1>
          <p class="lead">选择合作方向，整理成一份清楚的需求单（不会自动发送）。</p></header>
          <div class="card-grid cols-2">
            <a class="card" href="#/cooperate?product=hall&source=chooser"><div class="card-body"><h3>活动互动合作</h3><p>为活动定制 AI互动影像馆主题互动。</p></div></a>
            <a class="card" href="#/cooperate?product=bespoke&source=chooser"><div class="card-body"><h3>专属影片定制</h3><p>把独特故事做成完整成片。</p></div></a>
          </div>
        </div>`;
    }
    return `<div class="page"><div id="demandRoot"></div></div>`;
  }

  function bindDemand(root, query) {
    if (!query.product) return;
    const product = query.product === 'bespoke' ? 'bespoke' : 'hall';
    const el = GD.qs('#demandRoot', root);
    const key = `${product}|${query.direction || ''}|${query.theme || ''}`;
    let draft = GD.store.getRequest(key) || {
      product, direction: query.direction || '', description: '', org: '', time: '', scale: '', contact: '', phone: '', theme: query.theme || ''
    };
    const dirs = product === 'hall' ? GD.content.directions.hall : GD.content.directions.bespoke;
    const title = product === 'hall' ? '为活动定制影像体验' : '定制你的专属影片';
    const descPh = product === 'hall' ? '希望谁参与？传递什么主题？用于什么活动或传播场景？' : '希望讲述什么故事？给谁观看？用于什么场景？有哪些现成资料？';
    const paint = () => {
      el.innerHTML = `
        <header class="page-hero"><p class="eyebrow">一起，让想法成形</p>
          <h1>${GD.esc(title)}</h1>
          <p class="lead">${product==='hall'?'写下活动目标与参与方式，整理成一份清楚的需求。':'写下想讲的故事与影片用途，整理成一份清楚的需求。'}</p>
          <p class="note">填写后可预览、复制需求单，不会自动发送。</p>
        </header>
        <div class="panel">
          ${query.theme ? `<p class="meta">参考主题：${GD.esc((caseMap()[query.theme]||GD.content.themes.find(t=>t.id===query.theme)||{}).title || query.theme)}</p>` : ''}
          <div class="field"><label>需求方向（必填）</label>
            <select data-dir>
              <option value="">请选择需求方向</option>
              ${dirs.map(d=>`<option value="${GD.esc(d)}" ${draft.direction===d?'selected':''}>${GD.esc(d)}</option>`).join('')}
              <option value="${GD.esc(GD.content.directions.other)}" ${draft.direction===GD.content.directions.other?'selected':''}>${GD.esc(GD.content.directions.other)}</option>
            </select>
          </div>
          <div class="field"><label>需求描述（必填）</label>
            <textarea data-desc maxlength="2000" placeholder="${GD.esc(descPh)}">${GD.esc(draft.description)}</textarea>
          </div>
          <details class="accordion"><summary>补充项目资料（选填）</summary>
            <div class="acc-body">
              <div class="field"><label>单位／项目</label><input data-org maxlength="100" placeholder="单位名称或项目名称" value="${GD.esc(draft.org)}"/></div>
              <div class="field"><label>计划时间</label><input data-time maxlength="100" placeholder="活动或交付时间" value="${GD.esc(draft.time)}"/></div>
              <div class="field"><label>规模与交付要求</label><input data-scale maxlength="160" placeholder="${product==='hall'?'人数、场次':'片长、画幅'}" value="${GD.esc(draft.scale)}"/></div>
              <div class="field"><label>联系人</label><input data-contact maxlength="50" placeholder="怎么称呼你" value="${GD.esc(draft.contact)}"/></div>
              <div class="field"><label>联系方式</label><input data-phone maxlength="100" placeholder="手机、邮箱或微信" value="${GD.esc(draft.phone)}"/></div>
            </div>
          </details>
          <p class="note">可在“我的需求”中继续；刷新页面后清空。</p>
          <button class="btn btn-primary" data-preview>查看需求单</button>
          ${product==='bespoke' ? `
          <details class="accordion" style="margin-top:8px"><summary>定制创作如何开展</summary>
            <div class="acc-body">
              <p><strong>咨询后如何开展</strong></p>
              <ol class="note"><li>需求沟通：了解故事、现有资料、观看对象与用途。</li>
              <li>方案与报价：沟通创作方向、服务范围与交付要求。</li>
              <li>团队创作：确认后进行策划、样段、影像制作与后期。</li>
              <li>审片与交付：按约定审片，并交付确认的影片版本。</li></ol>
              <p><strong>联系创作团队</strong></p>
              <p class="note">先整理故事、资料与用途，形成需求单后再与团队确认。</p>
              <a href="#/bespoke">返回定制产品介绍</a>
            </div>
          </details>` : ''}
        </div>`;
      const sync = () => {
        draft.direction = el.querySelector('[data-dir]').value;
        draft.description = el.querySelector('[data-desc]').value;
        draft.org = el.querySelector('[data-org]').value;
        draft.time = el.querySelector('[data-time]').value;
        draft.scale = el.querySelector('[data-scale]').value;
        draft.contact = el.querySelector('[data-contact]').value;
        draft.phone = el.querySelector('[data-phone]').value;
        GD.store.setRequest(key, draft);
      };
      el.querySelectorAll('input,select,textarea').forEach((n) => n.addEventListener('input', sync));
      el.querySelectorAll('select').forEach((n) => n.addEventListener('change', sync));
      el.querySelector('[data-preview]')?.addEventListener('click', () => {
        sync();
        if (!draft.direction) { GD.toast('请选择需求方向'); return; }
        if (!draft.description.trim()) { GD.toast('请简单描述项目的目标和用途。'); return; }
        const productName = product === 'hall' ? 'AI互动影像馆' : 'AI定制影像馆';
        const themeName = (caseMap()[draft.theme] || {}).title || '';
        const summary = [
          '咣当 AI影像 · 合作需求',
          `产品：${productName}`,
          themeName ? `参考主题：${themeName}` : null,
          `单位／项目：${draft.org || ''}`,
          `需求方向：${draft.direction}`,
          `需求描述：${draft.description}`,
          `计划时间：${draft.time || ''}`,
          `规模与交付要求：${draft.scale || ''}`,
          `联系人：${draft.contact || ''}`,
          `联系方式：${draft.phone || ''}`,
          '',
          '这份需求单尚未发送，可复制后与团队沟通。'
        ].filter((x) => x !== null).join('\n');
        GD.app.showDemandModal(summary, () => { /* return edit = close */ });
      });
    };
    paint();
  }

  function renderMine(query) {
    const tab = query.tab || 'saved';
    const auth = GD.store.getAuth();
    return `
      <div class="page">
        <header class="page-hero mica">
          <p class="eyebrow">你的影像空间</p>
          <h1>我的</h1>
          <p class="lead">私藏灵感，继续创作。</p>
        </header>
        <div class="panel mica" id="mineAuth">
          ${auth ? `
            <p>已登录：<strong>${GD.esc(auth.masked)}</strong></p>
            <button type="button" class="btn btn-soft" data-logout>退出登录</button>
          ` : `
            <p>请输入手机号登录</p>
            <div class="field">
              <label for="minePhone">手机号</label>
              <input id="minePhone" inputmode="numeric" autocomplete="tel" placeholder="11位手机号" />
            </div>
            <p class="warn" id="mineLoginErr" hidden></p>
            <button type="button" class="btn btn-accent" data-login>登录</button>
          `}
        </div>
        <div class="tabs">
          <a class="tab ${tab==='saved'?'is-on':''}" href="#/mine?tab=saved">我的私藏</a>
          <a class="tab ${tab==='experience'?'is-on':''}" href="#/mine?tab=experience">我的体验</a>
          <a class="tab ${tab==='requests'?'is-on':''}" href="#/mine?tab=requests">我的需求</a>
        </div>
        <div id="mineBody"></div>
      </div>`;
  }


  function bindMine(root, query) {
    const tab = query.tab || 'saved';
    root.querySelector('[data-login]')?.addEventListener('click', () => {
      const phone = root.querySelector('#minePhone')?.value || '';
      const r = GD.store.loginDemo(phone);
      const err = root.querySelector('#mineLoginErr');
      if (!r.ok) {
        if (err) { err.hidden = false; err.textContent = r.msg; }
        return;
      }
      GD.toast('已登录');
      GD.app.refresh();
    });
    root.querySelector('[data-logout]')?.addEventListener('click', () => {
      GD.store.logoutDemo();
      GD.toast('已退出');
      GD.app.refresh();
    });

    const body = GD.qs('#mineBody', root);
    if (tab === 'saved') {
      const favs = GD.store.getFavorites().map((id) => caseMap()[id]).filter(Boolean);
      if (!favs.length) {
        body.innerHTML = `<div class="empty"><strong>遇到喜欢的案例，先私藏</strong>
          <p>在视频流或案例页点“私藏”，下次从这里继续。</p>
          <div class="actions"><a class="btn btn-soft" href="#/hall">了解AI互动影像馆</a><a class="btn btn-soft" href="#/bespoke">了解AI定制影像馆</a></div></div>
          <p class="note note-readable">私藏保存在当前设备。</p>`;
        return;
      }
      body.innerHTML = `<section class="section"><h2>留住喜欢的灵感</h2>
        <p class="lead">从私藏的案例，继续体验或发起定制。</p>
        <div class="card-grid">${favs.map(c=>`
          <article class="card mica"><div class="card-media">${GD.img(c.cover,c.title)}</div>
          <div class="card-body">
            <p class="meta">${c.line==='hall'?'AI互动影像馆':'AI定制影像馆'} · ${GD.esc(c.scene)}</p>
            <h3>${GD.esc(c.title)}</h3>
            <div class="actions">
              <a class="btn btn-accent" href="#${c.route}">${c.line==='hall'?'查看案例，体验这个主题':'查看案例'}</a>
              <button class="btn btn-soft" data-unfav="${c.id}">取消私藏</button>
            </div>
          </div></article>`).join('')}</div>
        <p class="note note-readable">私藏保存在当前设备。</p></section>`;
      body.querySelectorAll('[data-unfav]').forEach((b)=>b.addEventListener('click',()=>{
        GD.store.toggleFavorite(b.dataset.unfav); GD.toast(GD.content.ui.states.unsavedOk); GD.app.refresh();
      }));
      return;
    }
    if (tab === 'experience') {
      const list = GD.store.listCaseExps();
      const items = list.map((e) => {
        const c = caseMap()[e.id]; if (!c) return '';
        const total = c.options?.length || 0;
        const n = Object.keys(e.options || {}).length;
        const done = e.step === 3;
        return `<article class="card mica"><div class="card-body">
          <p class="meta">AI互动影像馆 · ${GD.esc(c.scene)}</p>
          <h3>${GD.esc(c.title)}</h3>
          <p class="note">${done ? '设定已就绪 · 可查看或修改' : `已选 ${n}/${total} 项${e.photoUrl?' · 已添加照片':''}`}</p>
          <a class="btn btn-accent" href="#${c.route}?section=experience">${done?'查看我的设定':'继续体验'}</a>
        </div></article>`;
      }).join('');
      body.innerHTML = `<section class="section"><h2>接着完成你的主角设定</h2>
        <p class="lead">回到对应主题，继续选择内容或添加照片。</p>
        ${items || `<div class="empty"><strong>从一个喜欢的主题开始</strong><p>了解产品，选一个案例，试试以你为主角的影像设定。</p>
          <a class="btn btn-accent" href="#/experience">进入互动体验</a></div>`}
        <div class="panel mica"><strong>我的作品</strong><p class="note note-readable">暂无作品。当前可以体验内容设定，视频生成暂未开放。</p></div>
        <p class="note note-readable">体验与照片在本次浏览内保留，刷新页面后清空。照片不会上传。</p>
      </section>`;
      return;
    }
    const reqs = GD.store.listRequests();
    body.innerHTML = `<section class="section"><h2>把想法，慢慢整理成需求</h2>
      <p class="lead">继续补充，或复制需求单与团队沟通。</p>
      ${reqs.length ? reqs.map((r)=>{
        const productName = r.product==='hall'?'AI互动影像馆': r.product==='bespoke'?'AI定制影像馆':'影像需求';
        const title = r.org || r.direction || '我的影像需求';
        return `<article class="card mica"><div class="card-body">
          <p class="meta">${productName} · 尚未发送</p>
          <h3>${GD.esc(title)}</h3>
          <p class="note">${GD.esc(r.description || '继续补充你的想法')}</p>
          <a class="btn btn-accent" href="#/cooperate?product=${r.product||'hall'}&source=mine">继续完善需求</a>
        </div></article>`;
      }).join('') : `<div class="empty"><strong>有想法，随时记下来</strong><p>可以先写用途和期待，之后再补充细节。</p>
        <div class="actions"><a class="btn btn-soft" href="#/cooperate?product=hall">填写活动需求</a>
        <a class="btn btn-soft" href="#/cooperate?product=bespoke">填写影片需求</a></div></div>`}
      <p class="note note-readable">需求在本次浏览内保留，刷新页面后清空。不会自动发送。</p>
    </section>`;
  }


  function renderSamples(kind) {
    const isHall = kind === 'hall';
    return `<div class="page"><header class="page-hero"><p class="eyebrow">样片专区</p>
      <h1>${isHall?'模板样片':'定制样片'}</h1>
      <p class="lead">${GD.esc(GD.content.ui.states.publishedEmpty)}</p></header>
      <div class="empty">
        <p>正式样片待上架。</p>
        <div class="actions">
          ${isHall?`<a class="btn btn-accent" href="#/experience">进入互动体验</a><a class="btn btn-soft" href="#/cooperate?product=hall">整理需求</a>`:
            `<a class="btn btn-accent" href="#/bespoke">查看方案</a><a class="btn btn-soft" href="#/cooperate?product=bespoke">咨询定制</a>`}
        </div>
      </div></div>`;
  }

  function renderLegacyTheme(category, index) {
    const pack = GD.content.legacyThemeDetails[category];
    if (!pack || !pack.items || !pack.items[index]) return render404();
    const item = pack.items[index];
    const theme = GD.content.themes.find((t) => t.id === item.themeId) || GD.content.themes.find((t) => t.category === category);
    return `<div class="page">
      <header class="page-hero">
        <p class="eyebrow">主题详情</p>
        <h1>${GD.esc(item.title)}</h1>
        <p class="lead">${GD.esc(item.summary)}</p>
      </header>
      ${theme ? `<div class="hero-media">${GD.img(theme.img, item.title + ' · 主题参考图 · 非生成结果')}</div>
        <p class="meta">主题参考图 · 非生成结果</p>` : ''}
      <section class="section panel">
        <h2>原有主题配置说明</h2>
        <p class="lead">这里保留该主题的配置预览。完整应用方案请返回上一级查看；当前尚未接通生成服务。</p>
        <p class="note">适用对象：${GD.esc(pack.audience)}</p>
        <div class="actions">
          <a class="btn btn-accent" href="#/experience/${category}/${GD.esc(item.themeId)}">预览主题配置</a>
          <a class="btn btn-soft" href="#/cooperate?product=hall&source=theme&theme=${GD.esc(item.themeId)}">整理合作需求</a>
        </div>
      </section>
      <section class="section">
        <h2>这个主题可以配置什么</h2>
        ${theme ? `<div class="pill-row">${theme.groups.map((g)=>`<span class="pill">${GD.esc(g.k)}：${g.c.map(GD.esc).join(' / ')}</span>`).join('')}</div>` : ''}
      </section>
      <section class="section">
        <h2>应用场景</h2>
        <p class="lead">${GD.esc(pack.apps)}</p>
        <h2>可拓展方向</h2>
        <p class="lead">${GD.esc(pack.expand)}</p>
      </section>
      <details class="accordion"><summary>主题配置预览</summary>
        <div class="acc-body">
          <p class="note">${GD.esc(theme?.hint || '以你为单人主角进行主题设定。')}</p>
          <a class="btn btn-soft" href="#/experience/${category}/${GD.esc(item.themeId)}">打开配置流程</a>
        </div>
      </details>
      <details class="accordion"><summary>产品亮点和优势</summary>
        <div class="acc-body">
          ${pack.highlights.map((h)=>`<p><strong>${GD.esc(h.t)}</strong><br/>${GD.esc(h.d)}</p>`).join('')}
        </div>
      </details>
      <p class="note">精品样品：待上架（当前无已授权精品样品）。</p>
      <a class="btn btn-soft" href="#/works?view=library">返回体验库</a>
    </div>`;
  }

  function render404() {
    const s = GD.content.ui.states;
    return `<div class="page"><div class="empty">
      <h1>${GD.esc(s.notFoundTitle)}</h1>
      <p>${GD.esc(s.notFoundBody)}</p>
      <a class="btn btn-primary" href="#/">${GD.esc(s.notFoundCta)}</a>
    </div></div>`;
  }

  function renderProductsHome() {
    // reachable archive of old homepage two-card entry, linked from works etc.
    return `<div class="page"><header class="page-hero"><p class="eyebrow">产品入口</p>
      <h1>你想如何创作影像？</h1>
      <p class="lead">原首页双产品入口内容保留于此；新首页为案例视频流。</p></header>
      ${productEntries()}
      <a class="btn btn-soft" href="#/">返回视频流首页</a>
    </div>`;
  }

  function bindSceneVideos(root) {
    GD.qsa('video.scene-video[data-src]', root).forEach((v) => {
      if (!v.getAttribute('src')) v.src = v.dataset.src;
      const play = () => { v.muted = true; v.play()?.catch?.(() => {}); };
      v.addEventListener('mouseenter', play);
      v.addEventListener('touchstart', play, { passive: true });
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) play();
            else v.pause();
          });
        }, { threshold: 0.4 });
        io.observe(v);
      }
    });
  }

  function renderExperienceList() {
    const hallCases = GD.content.cases.filter((c) => c.line === 'hall' && c.hasExperience);
    const unlocked = GD.store.isUnlocked();
    return `
      <div class="page" id="page-experience">
        <header class="page-hero mica hero-emphasis">
          <p class="eyebrow">互动体验</p>
          <h1>AI互动影像馆 · 现成案例</h1>
          <p class="lead emphasis">${GD.esc(GD.content.ui.states.experienceListLead)}</p>
        </header>
        <section class="section">
          <div class="card-grid cols-2">
            ${hallCases.map((c) => `
              <article class="card mica">
                <div class="card-media media-emphasis">${GD.img(c.cover || c.poster, c.title)}</div>
                <div class="card-body">
                  <p class="meta">${GD.esc(c.scene)}</p>
                  <h3>${GD.esc(c.title)}</h3>
                  <p class="note">${GD.esc(GD.content.ui.states.caseTag)}</p>
                  <div class="actions">
                    <a class="btn btn-soft" href="#${c.route}">查看案例</a>
                    <a class="btn btn-accent" href="#${unlocked ? c.route + '?section=experience' : '/experience-gate?next=' + encodeURIComponent(c.route + '?section=experience')}">进入体验</a>
                  </div>
                </div>
              </article>`).join('')}
          </div>
        </section>
        ${unlocked ? `
        <section class="section panel mica">
          <h2>体验已解锁</h2>
          <p class="lead">可进入互动 Demo 库与自由试用。</p>
          <div class="actions">
            <a class="btn btn-soft" href="#/works?view=library">互动 Demo 库</a>
            <a class="btn btn-soft" href="#/experience-center?mode=template">模板体验</a>
            <a class="btn btn-soft" href="#/experience-center?mode=custom">自定义体验</a>
          </div>
        </section>` : ''}
      </div>`;
  }


  GD.pages = {
    render(path, query) {
      if (path === '/') return { html: '', isFeed: true };
      if (path === '/products') return { html: renderProductsHome() };
      if (path === '/hall') return { html: renderHall(), after: (root) => bindSceneVideos(root) };
      if (path === '/bespoke') return { html: renderBespoke() };
      if (path.startsWith('/category/')) {
        const id = path.split('/')[2];
        return { html: renderCase(id, query), after: (root) => bindCasePage(root, id) };
      }
      if (path === '/works') {
        const published = query.view === 'published' || (query.product === 'bespoke' && query.view !== 'demo' && query.view !== 'library');
        // 案例默认全屏竖向无限视频流。互动 Demo 库保留在 ?view=library，样片在 ?view=published。
        if (query.view === 'library' || published) return { html: renderWorks(query) };
        return { html: '', isFeed: true };
      }
      if (path === '/experience') return { html: renderExperienceList() };
      if (path === '/experience-gate') return { html: renderGate(query), after: (root) => bindGate(root, query) };
      if (path === '/experience-center') return { html: renderCenter(query), after: (root) => bindCenter(root, query) };
      if (path.startsWith('/experience/')) {
        const [, , category, themeId] = path.split('/');
        return { html: renderThemeExperience(category, themeId), after: (root) => bindThemeExperience(root, category, themeId) };
      }
      if (path.startsWith('/theme/')) {
        const parts = path.split('/');
        return { html: renderLegacyTheme(parts[2], Number(parts[3])) };
      }
      if (path === '/cooperate') return { html: renderCooperate(query), after: (root) => bindDemand(root, query) };
      if (path === '/mine') return { html: renderMine(query), after: (root) => bindMine(root, query) };
      if (path === '/samples/hall') return { html: renderSamples('hall') };
      if (path === '/samples/bespoke') return { html: renderSamples('bespoke') };
      return { html: render404() };
    }
  };
})(window.GD);
