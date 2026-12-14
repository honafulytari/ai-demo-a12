window.GD = window.GD || {};
(function (GD) {
  const C = () => window.GD_CONFIG;
  const mem = {
    favorites: null,
    experiences: {},
    themeDraft: null,
    centerDrafts: { template: null, custom: null },
    requests: {},
    photos: {},
    comments: null,
    auth: null
  };

  function lsGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  }
  function lsSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }
  function ssGet(key, fallback) {
    try {
      const v = sessionStorage.getItem(key);
      return v == null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  }
  function ssSet(key, val) {
    try {
      sessionStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  function maskPhone(phone) {
    const s = String(phone || '');
    if (s.length < 7) return s;
    return s.slice(0, 3) + '****' + s.slice(-4);
  }

  GD.store = {
    getTheme() {
      return lsGet(C().THEME_KEY, 'dark');
    },
    setTheme(t) {
      lsSet(C().THEME_KEY, t);
    },
    getMotion() {
      const sys = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (sys) return 'off-system';
      return lsGet(C().MOTION_KEY, 'on');
    },
    setMotion(m) {
      lsSet(C().MOTION_KEY, m);
    },
    overlaySeen() {
      return sessionStorage.getItem(C().OVERLAY_SEEN_KEY) === '1';
    },
    setOverlaySeen() {
      sessionStorage.setItem(C().OVERLAY_SEEN_KEY, '1');
    },
    clearOverlaySeen() {
      sessionStorage.removeItem(C().OVERLAY_SEEN_KEY);
    },
    isUnlocked() {
      return sessionStorage.getItem(C().UNLOCK_KEY) === '1';
    },
    unlock() {
      sessionStorage.setItem(C().UNLOCK_KEY, '1');
    },
    lock() {
      sessionStorage.removeItem(C().UNLOCK_KEY);
    },
    getFavorites() {
      if (mem.favorites) return mem.favorites;
      const v = lsGet(C().FAVORITES_KEY, []);
      mem.favorites = Array.isArray(v) ? v : [];
      return mem.favorites;
    },
    toggleFavorite(id) {
      const list = this.getFavorites().slice();
      const i = list.indexOf(id);
      let persisted = true;
      if (i >= 0) list.splice(i, 1);
      else list.push(id);
      mem.favorites = list;
      persisted = lsSet(C().FAVORITES_KEY, list);
      return { list, added: i < 0, persisted };
    },
    isFavorite(id) {
      return this.getFavorites().includes(id);
    },
    getAuth() {
      if (mem.auth) return mem.auth;
      const v = lsGet(C().AUTH_KEY, null);
      mem.auth = v && v.phone ? v : null;
      return mem.auth;
    },
    isLoggedIn() {
      return !!this.getAuth()?.phone;
    },
    loginDemo(phone) {
      const cleaned = String(phone || '').replace(/\D/g, '');
      if (!/^1\d{10}$/.test(cleaned)) {
        return { ok: false, msg: '请输入11位手机号' };
      }
      const auth = { phone: cleaned, masked: maskPhone(cleaned), at: Date.now(), demo: true };
      mem.auth = auth;
      lsSet(C().AUTH_KEY, auth);
      return { ok: true, auth };
    },
    logoutDemo() {
      mem.auth = null;
      try { localStorage.removeItem(C().AUTH_KEY); } catch {}
    },
    getCommentsMap() {
      if (mem.comments) return mem.comments;
      const v = lsGet(C().COMMENTS_KEY, {});
      mem.comments = v && typeof v === 'object' ? v : {};
      return mem.comments;
    },
    getComments(caseId) {
      const map = this.getCommentsMap();
      return Array.isArray(map[caseId]) ? map[caseId] : [];
    },
    addComment(caseId, text) {
      const auth = this.getAuth();
      if (!auth) return { ok: false, needLogin: true };
      const body = String(text || '').trim();
      if (!body) return { ok: false, msg: '请输入评论内容' };
      if (body.length > 200) return { ok: false, msg: '评论请控制在200字以内' };
      const map = this.getCommentsMap();
      const list = Array.isArray(map[caseId]) ? map[caseId].slice() : [];
      list.unshift({
        id: 'c_' + Date.now(),
        text: body,
        masked: auth.masked,
        at: Date.now(),
        demo: true
      });
      map[caseId] = list.slice(0, 50);
      mem.comments = map;
      lsSet(C().COMMENTS_KEY, map);
      return { ok: true, list: map[caseId] };
    },
    getCaseExp(id) {
      return mem.experiences[id] || null;
    },
    setCaseExp(id, data) {
      mem.experiences[id] = data;
    },
    listCaseExps() {
      return Object.entries(mem.experiences).map(([id, data]) => ({ id, ...data }));
    },
    getThemeDraft() {
      return mem.themeDraft;
    },
    setThemeDraft(d) {
      mem.themeDraft = d;
    },
    clearThemeDraft() {
      const old = mem.themeDraft;
      if (old && old.photoUrl) URL.revokeObjectURL(old.photoUrl);
      mem.themeDraft = null;
    },
    getCenterDraft(mode) {
      return mem.centerDrafts[mode] || null;
    },
    setCenterDraft(mode, d) {
      mem.centerDrafts[mode] = d;
    },
    getRequest(key) {
      return mem.requests[key] || null;
    },
    setRequest(key, data) {
      mem.requests[key] = data;
    },
    listRequests() {
      return Object.entries(mem.requests).map(([key, data]) => ({ key, ...data }));
    }
  };
})(window.GD);
