window.GD = window.GD || {};
(function (GD) {
  let state = {
    index: 0,
    muted: true,
    textOn: true,
    destroyed: false,
    observer: null,
    root: null
  };

  function caseByIndex(i, cases) {
    const n = cases.length;
    return cases[((i % n) + n) % n];
  }

  function feedSubLine(c) {
    const tag = GD.content.ui.states.caseTag;
    // B: remove slogan-style subtitle; keep reference label only
    return tag;
  }

  function renderItem(c, idx) {
    const saved = GD.store.isFavorite(c.id);
    return `
      <article class="feed-item" data-idx="${idx}" data-id="${GD.esc(c.id)}">
        <div class="feed-item-bg" style="background-image:url('${GD.esc(c.poster)}')" aria-hidden="true"></div>
        <video class="feed-media" playsinline webkit-playsinline muted loop preload="metadata"
          poster="${GD.esc(c.poster)}" data-src="${GD.esc(c.video)}" aria-label="${GD.esc(c.title)}"></video>
        <div class="feed-gradient"></div>
        <div class="feed-meta" data-text="1" style="${state.textOn ? '' : 'opacity:0;pointer-events:none'}">
          <span class="line-tag ${c.line}">${c.line === 'hall' ? 'AI互动影像馆' : 'AI定制影像馆'}</span>
          <h2 class="feed-title">${GD.esc(c.title)}</h2>
          <p class="feed-sub">${GD.esc(feedSubLine(c))}</p>
          <div class="feed-actions-row">
            <a class="btn btn-ghost" href="#${GD.esc(c.route)}">查看案例</a>
            <a class="btn btn-accent" href="#/${c.line === 'hall' ? 'hall' : 'bespoke'}">了解产品</a>
          </div>
        </div>
        <div class="feed-side">
          <button type="button" class="side-btn fav-btn ${saved ? 'is-on' : ''}" data-fav="${GD.esc(c.id)}" aria-label="私藏">
            <span>${saved ? '★' : '☆'}</span>私藏
          </button>
          <button type="button" class="side-btn" data-share="${GD.esc(c.id)}" aria-label="转发">
            <span>↗</span>转发
          </button>
          <button type="button" class="side-btn" data-comment="${GD.esc(c.id)}" aria-label="评论">
            <span>💬</span>评论
          </button>
          <button type="button" class="side-btn mute-btn" aria-label="声音开关"><span>${state.muted ? '🔇' : '🔊'}</span>声音</button>
        </div>
      </article>`;
  }

  function ensureVideos(root) {
    GD.qsa('video[data-src]', root).forEach((v) => {
      if (!v.getAttribute('src')) {
        v.src = v.dataset.src;
      }
    });
  }

  function playVisible(root) {
    const items = GD.qsa('.feed-item', root);
    let best = null, bestRatio = 0;
    items.forEach((item) => {
      const r = item.getBoundingClientRect();
      const visible = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
      const ratio = visible / Math.max(1, r.height);
      if (ratio > bestRatio) { bestRatio = ratio; best = item; }
    });
    items.forEach((item) => {
      const v = item.querySelector('video');
      if (!v) return;
      if (item === best && bestRatio > 0.55) {
        v.muted = state.muted;
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
        state.index = Number(item.dataset.idx) || 0;
        const shell = root.closest('.feed-shell');
        const amb = shell && shell.querySelector('.feed-ambient');
        const poster = item.querySelector('video').poster;
        if (amb) amb.style.backgroundImage = `url("${poster}")`;
        const ambV = shell.querySelector('#ambientVideo');
        if (ambV) {
          const src = item.querySelector('video').currentSrc || item.querySelector('video').getAttribute('src') || item.querySelector('video').dataset.src;
          if (src && ambV.dataset.bind !== src) {
            ambV.dataset.bind = src;
            ambV.src = src;
            ambV.poster = poster;
          }
          ambV.muted = true;
          ambV.play()?.catch?.(() => {});
        }
        const casesLen = (window.GD.content?.cases || []).length || 8;
        const logical = ((state.index % casesLen) + casesLen) % casesLen;
        const caseObj = (window.GD.content?.cases || [])[logical];
        const asideCase = document.getElementById('asideCase');
        if (asideCase && caseObj) asideCase.textContent = caseObj.title;
        GD.qsa('#feedProgress i').forEach((dot, i) => dot.classList.toggle('is-on', i === logical));
      } else {
        v.pause();
      }
    });
  }

  function buildLoopList(cases) {
    return [...cases, ...cases, ...cases];
  }

  function openCommentSheet(caseId) {
    const c = (GD.content.cases || []).find((x) => x.id === caseId);
    if (!c) return;
    const auth = GD.store.getAuth();
    const comments = GD.store.getComments(caseId);
    const listHtml = comments.length
      ? comments.map((cm) => `
          <div class="comment-item">
            <strong>${GD.esc(cm.masked)}</strong>
            <p>${GD.esc(cm.text)}</p>
            <p class="meta"></p>
          </div>`).join('')
      : `<p class="note">还没有评论。登录后可发表。</p>`;

    const bodyHtml = `
      <p class="lead">${GD.esc(c.title)}</p>
      ${GD.content.ui.states.commentDemoNote ? `<p class="note">${GD.esc(GD.content.ui.states.commentDemoNote)}</p>` : ''}
      <div class="comment-list" id="commentList">${listHtml}</div>
      ${auth ? `
        <div class="field">
          <label for="commentInput">写评论</label>
          <textarea id="commentInput" maxlength="200" placeholder="说点什么"></textarea>
        </div>
        <p class="warn" id="commentErr" hidden></p>
      ` : `
        <div class="panel mica">
          <p>${GD.esc(GD.content.ui.states.commentNeedLogin)}</p>
          <div class="field">
            <label for="commentPhone">手机号</label>
            <input id="commentPhone" inputmode="numeric" autocomplete="tel" placeholder="11位手机号" />
          </div>
          <p class="warn" id="loginErr" hidden></p>
        </div>
      `}
    `;

    const actions = auth
      ? `<button type="button" class="btn btn-accent" data-post-comment>发布评论</button>
         <button type="button" class="btn btn-soft" data-close>关闭</button>`
      : `<button type="button" class="btn btn-accent" data-login-comment>登录并继续</button>
         <button type="button" class="btn btn-soft" data-close>关闭</button>`;

    const m = GD.app.showModal({
      title: '评论',
      bodyHtml,
      actions
    });

    m.root.querySelector('[data-login-comment]')?.addEventListener('click', () => {
      const phone = m.root.querySelector('#commentPhone')?.value || '';
      const r = GD.store.loginDemo(phone);
      const err = m.root.querySelector('#loginErr');
      if (!r.ok) {
        if (err) { err.hidden = false; err.textContent = r.msg; }
        return;
      }
      m.close();
      openCommentSheet(caseId);
    });

    m.root.querySelector('[data-post-comment]')?.addEventListener('click', () => {
      const text = m.root.querySelector('#commentInput')?.value || '';
      const r = GD.store.addComment(caseId, text);
      const err = m.root.querySelector('#commentErr');
      if (!r.ok) {
        if (r.needLogin) {
          m.close();
          openCommentSheet(caseId);
          return;
        }
        if (err) { err.hidden = false; err.textContent = r.msg || '无法发布'; }
        return;
      }
      GD.toast('评论已发布');
      m.close();
      openCommentSheet(caseId);
    });
  }

  GD.feed = {
    mount(container, content, { showOverlay = true } = {}) {
      state.destroyed = false;
      const cases = content.cases;
      const loop = buildLoopList(cases);
      const midStart = cases.length;
      const seen = GD.store.overlaySeen();
      const show = showOverlay && !seen;

      container.innerHTML = `
        <div class="feed-shell" id="feedShell">
          <div class="feed-ambient" style="background-image:url('${GD.esc(cases[0].poster)}')"></div>
          <video class="feed-ambient-video" id="ambientVideo" muted loop playsinline autoplay poster="${GD.esc(cases[0].poster)}" aria-hidden="true"></video>
          <aside class="desktop-feed-aside" id="feedAside">
            <h2>咣当</h2>
            <p class="aside-case" id="asideCase">${GD.esc(cases[0].title)}</p>
            <p>两条业务线案例合流的影像流。方向键或滚轮切换；播完列表后循环。</p>
            <div class="feed-progress" id="feedProgress">${cases.map((_,i)=>`<i class="${i===0?'is-on':''}"></i>`).join('')}</div>
            <div class="kbd"><span>↑</span><span>↓</span><span>滚轮</span><span>M 静音</span></div>
          </aside>
          <div class="feed-stage-wrap" id="feedStageWrap">
            <div class="feed-stage" id="feedStage" tabindex="0" aria-label="客户案例视频流">
              ${loop.map((c, i) => renderItem(c, i)).join('')}
            </div>
            <div class="entry-overlay ${show ? '' : 'is-hide'}" id="entryOverlay" role="dialog" aria-label="开场介绍">
              <div class="title-seq">
                <div class="wordmark">
                  <img src="assets/images/brand/guangdang-logo.png" alt="咣当原品牌Logo" />
                  <h1>咣当</h1>
                </div>
                <p class="slogan">让真实故事成为影像</p>
                <div class="title-logic">
                  <p><strong>AI定制影像馆</strong>把独特故事做成完整成片</p>
                  <p><strong>AI互动影像馆</strong>让每位参与者生成专属短片</p>
                </div>
                <button type="button" class="btn btn-accent" id="enterFeedBtn" style="width:fit-content;min-width:160px">进入影像流</button>
                <p class="overlay-hint">下滑或点击进入 · 案例为画面参考 / 创意案例</p>
              </div>
            </div>
          </div>
        </div>`;

      const stage = GD.qs('#feedStage', container);
      const shell = GD.qs('#feedShell', container);
      state.root = stage;
      ensureVideos(stage);

      requestAnimationFrame(() => {
        const target = stage.children[midStart];
        if (target) target.scrollIntoView({ block: 'start' });
        playVisible(stage);
      });

      const onScroll = () => {
        if (state.destroyed) return;
        playVisible(stage);
        const n = cases.length;
        const idx = state.index;
        if (idx < n * 0.5) {
          const t = stage.children[idx + n];
          if (t) t.scrollIntoView({ block: 'start' });
        } else if (idx >= n * 2.5) {
          const t = stage.children[idx - n];
          if (t) t.scrollIntoView({ block: 'start' });
        }
      };
      stage.addEventListener('scroll', onScroll, { passive: true });

      stage.addEventListener('click', (e) => {
        if (e.target.closest('a,button')) return;
        state.textOn = !state.textOn;
        GD.qsa('.feed-meta', stage).forEach((m) => {
          m.style.opacity = state.textOn ? '' : '0';
          m.style.pointerEvents = state.textOn ? '' : 'none';
        });
      });

      shell.addEventListener('click', async (e) => {
        const fav = e.target.closest('[data-fav]');
        if (fav) {
          const id = fav.getAttribute('data-fav');
          const r = GD.store.toggleFavorite(id);
          GD.toast(r.added
            ? (r.persisted ? GD.content.ui.states.savedOk : '已私藏，本次浏览中可在我的中查看')
            : GD.content.ui.states.unsavedOk);
          GD.qsa(`[data-fav="${id}"]`, shell).forEach((b) => {
            b.classList.toggle('is-on', r.added);
            b.querySelector('span').textContent = r.added ? '★' : '☆';
          });
          return;
        }
        const shareBtn = e.target.closest('[data-share]');
        if (shareBtn) {
          const id = shareBtn.getAttribute('data-share');
          const c = cases.find((x) => x.id === id);
          const url = location.origin + location.pathname + (c ? '#' + c.route : location.hash);
          const r = await GD.copyWithFallback(url);
          if (r.ok) GD.toast(GD.content.ui.states.shareOk);
          else GD.toast('请复制浏览器地址分享：' + url, 4000);
          return;
        }
        const commentBtn = e.target.closest('[data-comment]');
        if (commentBtn) {
          openCommentSheet(commentBtn.getAttribute('data-comment'));
          return;
        }
        if (e.target.closest('.mute-btn')) {
          state.muted = !state.muted;
          GD.qsa('video', stage).forEach((v) => { v.muted = state.muted; });
          GD.qsa('.mute-btn span', shell).forEach((s) => { s.textContent = state.muted ? '🔇' : '🔊'; });
        }
      });

      let allowOverlayDismiss = false;
      const dismissOverlay = () => {
        const ov = GD.qs('#entryOverlay', container);
        if (!ov || ov.classList.contains('is-hide')) return;
        ov.classList.add('is-hide');
        shell.classList.remove('overlay-open');
        GD.store.setOverlaySeen();
      };
      if (show) shell.classList.add('overlay-open');
      const enterBtn = GD.qs('#enterFeedBtn', container);
      if (enterBtn) enterBtn.addEventListener('click', dismissOverlay);
      setTimeout(() => { allowOverlayDismiss = true; }, 900);
      let lastScrollTop = stage.scrollTop;
      stage.addEventListener('scroll', () => {
        if (!allowOverlayDismiss) { lastScrollTop = stage.scrollTop; return; }
        const delta = Math.abs(stage.scrollTop - lastScrollTop);
        lastScrollTop = stage.scrollTop;
        if (delta > 24) dismissOverlay();
      }, { passive: true });

      const onKey = (e) => {
        if (state.destroyed) return;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        if (e.key === 'ArrowDown' || e.key === 'j') {
          e.preventDefault();
          stage.children[Math.min(state.index + 1, stage.children.length - 1)]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (e.key === 'ArrowUp' || e.key === 'k') {
          e.preventDefault();
          stage.children[Math.max(state.index - 1, 0)]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (e.key === 'm') {
          state.muted = !state.muted;
          GD.qsa('video', stage).forEach((v) => { v.muted = state.muted; });
        }
      };
      window.addEventListener('keydown', onKey);
      state._onKey = onKey;
      state._onScroll = onScroll;

      state.observer = new IntersectionObserver(() => playVisible(stage), { root: stage, threshold: [0.6] });
      GD.qsa('.feed-item', stage).forEach((it) => state.observer.observe(it));
    },
    destroy() {
      state.destroyed = true;
      if (state.observer) state.observer.disconnect();
      if (state._onKey) window.removeEventListener('keydown', state._onKey);
      if (state.root) {
        GD.qsa('video', state.root).forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
      }
      state.root = null;
    },
    showOverlayAgain(container) {
      GD.store.clearOverlaySeen();
      const ov = container.querySelector('#entryOverlay');
      if (ov) ov.classList.remove('is-hide');
    }
  };
})(window.GD);
