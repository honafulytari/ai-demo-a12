window.GD = window.GD || {};
(function (GD) {
  const listeners = [];
  GD.router = {
    on(fn) { listeners.push(fn); },
    go(path, query = {}) {
      location.hash = GD.toHash(path, query);
    },
    replace(path, query = {}) {
      const url = location.pathname + location.search + GD.toHash(path, query);
      history.replaceState(null, '', url);
      this._emit();
    },
    current() {
      const { path, query } = GD.parseHash();
      return { path: GD.normalizePath(path), query };
    },
    _emit() {
      const cur = this.current();
      listeners.forEach((fn) => fn(cur));
    },
    start() {
      window.addEventListener('hashchange', () => this._emit());
      if (!location.hash) location.hash = '#/';
      else this._emit();
    }
  };
})(window.GD);
