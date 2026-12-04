/* Bộ định tuyến hash + bảo vệ truy cập */
(function () {
  'use strict';
  const HCM = window.HCM;
  const routes = [];
  let currentCleanup = null;
  let rendering = false;

  function normalize(path) {
    let p = String(path || '/').split('?')[0];
    if (!p.startsWith('/')) p = '/' + p;
    p = p.replace(/\/+$/, '');
    return p || '/';
  }

  function register(path, def) {
    const parts = normalize(path).split('/').filter(Boolean);
    routes.push({ path: normalize(path), parts, def });
  }

  function match(path) {
    const segs = normalize(path).split('/').filter(Boolean);
    for (const r of routes) {
      if (r.parts.length !== segs.length) continue;
      const params = {};
      let ok = true;
      for (let i = 0; i < r.parts.length; i++) {
        const p = r.parts[i];
        if (p.startsWith(':')) params[p.slice(1)] = decodeURIComponent(segs[i]);
        else if (p !== segs[i]) { ok = false; break; }
      }
      if (ok) return { route: r, params };
    }
    return null;
  }

  function go(path, opts) {
    const target = String(path).startsWith('#') ? path : '#' + (path.startsWith('/') ? path : '/' + path);
    if (opts && opts.replace) {
      history.replaceState(null, '', target);
      handle();
    } else if (location.hash === target) {
      handle();
    } else {
      location.hash = target;
    }
  }

  function setCleanup(fn) {
    if (typeof fn === 'function') currentCleanup = fn;
  }
  function runCleanup() {
    if (currentCleanup) {
      try { currentCleanup(); } catch (e) { console.warn('cleanup', e); }
      currentCleanup = null;
    }
  }

  function parseQuery() {
    const raw = location.hash.replace(/^#/, '');
    const qIndex = raw.indexOf('?');
    if (qIndex < 0) return {};
    const out = {};
    new URLSearchParams(raw.slice(qIndex + 1)).forEach((v, k) => { out[k] = v; });
    return out;
  }

  async function handle() {
    if (rendering) return;
    rendering = true;
    try {
      runCleanup();
      if (HCM.app && HCM.app.beforeRoute) HCM.app.beforeRoute();

      const raw = location.hash.replace(/^#/, '') || '/';
      const path = normalize(raw);
      const query = parseQuery();
      const found = match(path);
      const root = document.getElementById('view');
      if (!root) return;

      if (!found) {
        document.title = 'Không tìm thấy trang • ' + HCM.config.brand;
        root.innerHTML = '<div class="container" style="padding:48px 0">' +
          HCM.ui.emptyState({ emoji: '🗺️', title: 'Không tìm thấy trang', text: 'Đường dẫn này không tồn tại hoặc đã được thay đổi.', action: '<a class="btn btn-primary" href="#/">Về trang chủ</a>' }) +
          '</div>';
        window.scrollTo(0, 0);
        if (HCM.app && HCM.app.updateChrome) HCM.app.updateChrome(null);
        return;
      }

      const { route, params } = found;
      const def = route.def;
      const user = HCM.auth.currentUser();

      if (def.require === 'user' && !user) {
        sessionStorage.setItem('hcm.next', location.hash || '#/');
        HCM.ui.toast('Bạn cần đăng nhập để tiếp tục.', 'info');
        go('/dang-nhap');
        return;
      }
      if (def.require === 'admin' && (!user || user.role !== 'ADMIN')) {
        if (user) {
          HCM.ui.toast('Trang quản trị chỉ dành cho quản trị viên.', 'err');
          go('/app');
        } else {
          sessionStorage.setItem('hcm.next', '#/quan-tri');
          HCM.ui.toast('Vui lòng đăng nhập bằng tài khoản quản trị.', 'info');
          go('/dang-nhap');
        }
        return;
      }

      document.title = (def.title ? def.title + ' • ' : '') + HCM.config.brand;
      root.innerHTML = HCM.ui.pageLoading();
      window.scrollTo(0, 0);
      if (HCM.app && HCM.app.updateChrome) HCM.app.updateChrome(user);

      const ctx = { params, query, path, user };
      let html;
      try {
        html = await def.render(ctx);
      } catch (err) {
        console.error(err);
        if (err && err.code === 'AUTH') {
          sessionStorage.setItem('hcm.next', location.hash);
          HCM.ui.toast(err.message || 'Phiên đăng nhập đã hết hạn.', 'err');
          go('/dang-nhap');
          return;
        }
        if (err && err.code === 'FORBIDDEN') {
          root.innerHTML = '<div class="container" style="padding:40px 0">' + HCM.ui.emptyState({
            emoji: '🔒', title: 'Không có quyền truy cập',
            text: err.message || 'Bạn không có quyền xem nội dung này.',
            action: '<a class="btn btn-primary" href="#/app">Về trang của bé</a>'
          }) + '</div>';
          return;
        }
        if (err && err.code === 'ENROLL') {
          root.innerHTML = '<div class="container" style="padding:40px 0">' + HCM.ui.emptyState({
            emoji: '🎟️', title: 'Chưa kích hoạt khóa học',
            text: err.message || 'Bé cần được kích hoạt khóa học để mở bài này.',
            action: '<a class="btn btn-gold" href="#/thanh-toan">Xem bảng giá & thanh toán</a>'
          }) + '</div>';
          return;
        }
        root.innerHTML = '<div class="container" style="padding:40px 0">' + HCM.ui.errorState(err && err.message) + '</div>';
        return;
      }

      if (html === null || html === undefined) return;
      root.innerHTML = html;
      if (typeof def.mount === 'function') {
        try { await def.mount(root, ctx); } catch (err) {
          console.error(err);
          HCM.ui.toast(err && err.message ? err.message : 'Có lỗi khi hiển thị trang.', 'err');
        }
      }
      if (HCM.app && HCM.app.updateChrome) HCM.app.updateChrome(HCM.auth.currentUser());
      HCM.ui.consumeFlash();
    } finally {
      rendering = false;
    }
  }

  function start() {
    window.addEventListener('hashchange', handle);
    if (!location.hash) location.replace('#/');
    handle();
  }

  HCM.router = { register, go, start, handle, setCleanup, normalize, match };
})();
