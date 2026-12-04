/* Khởi động ứng dụng: khung trang, điều hướng và bảng tuyến */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const cfg = HCM.config;

  function currentPath() {
    return HCM.router.normalize(location.hash.replace(/^#/, '') || '/');
  }

  function link(href, label, icon, active) {
    return '<a class="header-link' + (active ? ' active' : '') + '" href="' + href + '">' +
      (icon ? '<span aria-hidden="true">' + icon + '</span>' : '') + ui.esc(label) + '</a>';
  }

  function headerHtml(user) {
    const path = currentPath();
    const is = p => path === p || (p !== '/' && path.indexOf(p + '/') === 0);
    let nav = '';
    let actions = '';
    let chip = '';

    if (!user) {
      nav = link('#/', 'Trang chủ', '', path === '/') +
        link('#/khoa-hoc', 'Khóa học', '', is('/khoa-hoc')) +
        link('#/bang-gia', 'Bảng giá', '', is('/bang-gia')) +
        link('#/gioi-thieu', 'Giới thiệu', '', is('/gioi-thieu'));
      actions = '<a class="btn btn-ghost btn-sm" href="#/dang-nhap"><span class="lbl">Đăng nhập</span></a>' +
        '<a class="btn btn-primary btn-sm" href="#/dang-ky"><span class="lbl">Đăng ký</span></a>';
    } else if (user.role === 'ADMIN') {
      nav = link('#/quan-tri', 'Quản trị', '', is('/quan-tri')) +
        link('#/khoa-hoc', 'Khóa học', '', is('/khoa-hoc')) +
        link('#/bang-gia', 'Bảng giá', '', is('/bang-gia')) +
        link('#/app', 'Khu phụ huynh', '', is('/app'));
      chip = userChip(user);
    } else {
      const pid = HCM.auth.defaultProfileId(user);
      const gamesUrl = pid ? '#/app/tro-choi/' + pid : '#/app/ho-so';
      nav = link('#/app', 'Khu của bé', '', is('/app')) +
        link('#/khoa-hoc', 'Khóa học', '', is('/khoa-hoc')) +
        link('#/bang-gia', 'Bảng giá', '', is('/bang-gia')) +
        link(gamesUrl, 'Trò chơi', '', path.indexOf('/choi/') === 0 || path.indexOf('/app/tro-choi') === 0);
      chip = userChip(user);
    }

    return '<div class="header-inner">' +
      '<a class="brand" href="#/"><span class="brand-logo" aria-hidden="true"><img src="assets/img/icon-logo.png" alt="" width="42" height="42"></span>' +
      '<span><span class="brand-name">' + ui.esc(cfg.brand) + '</span><span class="brand-sub">Toán &amp; Tiếng Việt từ tiền tiểu học đến lớp 4</span></span></a>' +
      '<nav class="header-nav" id="header-nav" aria-label="Điều hướng chính">' + nav + '</nav>' +
      '<div class="header-actions">' +
      '<button class="nav-toggle" type="button" data-nav-toggle aria-label="Mở menu" aria-expanded="false">☰</button>' +
      actions + chip +
      '</div></div>';
  }

  function userChip(user) {
    const label = user.role === 'ADMIN' ? 'Quản trị' : 'Phụ huynh';
    return '<div class="header-user">' +
      '<button class="user-chip" type="button" data-user-toggle aria-haspopup="true" aria-expanded="false">' +
      '<span class="avatar">' + (user.role === 'ADMIN' ? '🛡️' : '<img src="assets/img/icon-parent.png" alt="" width="32" height="32">') + '</span>' +
      '<span>' + ui.esc(label) + '</span><span aria-hidden="true" style="font-size:.7rem">▼</span></button>' +
      '<div class="menu-pop hidden" id="user-menu" role="menu">' +
      '<div class="menu-head">' + ui.esc(user.name) + '</div>' +
      (user.role === 'ADMIN'
        ? '<a href="#/quan-tri" role="menuitem">📊 Trang quản trị</a><a href="#/app" role="menuitem">🏠 Khu phụ huynh</a>'
        : '<a href="#/app" role="menuitem">🏠 Khu của bé</a><a href="#/app/ho-so" role="menuitem">👧 Hồ sơ bé</a>' +
          '<a href="#/app/don-hang" role="menuitem">🧾 Đơn hàng</a><a href="#/thanh-toan" role="menuitem">🎟️ Mua khóa học</a>') +
      '<a href="#/app/tai-khoan" role="menuitem">⚙️ Tài khoản</a>' +
      '<div class="sep"></div><button type="button" data-logout role="menuitem">🚪 Đăng xuất</button>' +
      '</div></div>';
  }

  function footerHtml() {
    const s = HCM.db.get().settings;
    const year = new Date().getFullYear();
    return '<div class="container"><div class="footer-grid">' +
      '<div><div class="footer-brand"><span class="brand-logo" style="width:38px;height:38px"><img src="assets/img/icon-logo.png" alt="" width="38" height="38"></span>' +
      '<span class="brand-name">' + ui.esc(cfg.brand) + '</span></div>' +
      '<p>' + ui.esc(cfg.tagline) + '</p>' +
      '<div class="footer-note">Bản demo miễn phí: dữ liệu chỉ lưu trong trình duyệt này. Khi vận hành chính thức cho 200–500 học viên cần máy chủ, cơ sở dữ liệu và cổng thanh toán thật.</div></div>' +
      '<div><h4>Học tập</h4><a href="#/khoa-hoc">Khóa Lớp 1 &amp; 2</a><a href="#/khoa-hoc">Khóa Lớp 3 &amp; 4</a>' +
      '<a href="#/khoa-hoc">Toán</a><a href="#/khoa-hoc">Tiếng Việt</a><a href="#/dang-nhap">Trò chơi ôn tập</a></div>' +
      '<div><h4>Dành cho phụ huynh</h4><a href="#/bang-gia">Bảng giá</a><a href="#/thanh-toan">Thanh toán VietQR</a>' +
      '<a href="#/dang-ky">Tạo tài khoản</a><a href="#/quen-mat-khau">Quên mật khẩu</a><a href="#/dieu-khoan">Điều khoản</a></div>' +
      '<div><h4>Hỗ trợ</h4><p style="margin:0 0 4px">' + ui.esc(s.supportEmail) + '<br>' + ui.esc(s.supportPhone) + '</p>' +
      '<a href="mailto:' + ui.esc(s.supportEmail) + '">Gửi email hỗ trợ</a>' +
      '<figure style="margin:10px 0 0;max-width:150px"><img src="assets/img/zalo-qr.jpg" alt="Mã QR Zalo liên hệ Học cùng Mario" width="150" height="150" style="display:block;width:150px;height:150px;background:#fff;padding:6px;border-radius:10px;box-sizing:border-box"><figcaption class="tiny" style="margin-top:5px">Quét mã QR để liên hệ Zalo</figcaption></figure>' +
      '<a href="#/quyen-rieng-tu">Quyền riêng tư &amp; dữ liệu trẻ em</a>' +
      '<a href="#/gioi-thieu">Về Học cùng Mario</a></div>' +
      '</div><div class="footer-bottom"><span>© ' + year + ' ' + ui.esc(cfg.brand) + ' • Bản demo giáo dục.</span>' +
      '<span>Không dùng thông tin ngân hàng thật khi chạy bản demo.</span></div></div>';
  }

  function bnavItem(href, icon, label, active) {
    return '<a class="bnav-item' + (active ? ' active' : '') + '" href="' + href + '"><span class="ico">' + icon + '</span>' + ui.esc(label) + '</a>';
  }

  function bottomNavHtml(user) {
    const path = currentPath();
    const is = p => path === p || (p !== '/' && path.indexOf(p + '/') === 0);
    let items;
    if (!user) {
      items = bnavItem('#/', '🏠', 'Trang chủ', path === '/') +
        bnavItem('#/khoa-hoc', '📚', 'Khóa học', is('/khoa-hoc')) +
        bnavItem('#/bang-gia', '🎟️', 'Bảng giá', is('/bang-gia')) +
        bnavItem('#/gioi-thieu', '🍄', 'Giới thiệu', is('/gioi-thieu')) +
        bnavItem('#/dang-nhap', '🔑', 'Đăng nhập', is('/dang-nhap'));
    } else if (user.role === 'ADMIN') {
      items = bnavItem('#/quan-tri', '📊', 'Quản trị', is('/quan-tri')) +
        bnavItem('#/quan-tri/don-hang', '🧾', 'Đơn hàng', path === '/quan-tri/don-hang') +
        bnavItem('#/quan-tri/cau-hoi', '❓', 'Câu hỏi', path === '/quan-tri/cau-hoi') +
        bnavItem('#/', '🏠', 'Trang chủ', path === '/') +
        bnavItem('#/app/tai-khoan', '⚙️', 'Tài khoản', is('/app/tai-khoan'));
    } else {
      const pid = HCM.auth.defaultProfileId(user);
      const hub = pid ? '#/hoc/' + pid : '#/app/ho-so';
      items = bnavItem(hub, '📚', 'Vào học', pid ? is('/hoc/' + pid) : is('/app/ho-so')) +
        bnavItem(pid ? '#/app/tro-choi/' + pid : '#/app/ho-so', '🎮', 'Trò chơi', pid ? is('/app/tro-choi/' + pid) || is('/choi/' + pid) : false) +
        bnavItem(pid ? '#/app/thanh-tich/' + pid : '#/app/ho-so', '🏆', 'Thành tích', pid ? is('/app/thanh-tich/' + pid) : false) +
        bnavItem('#/thanh-toan', '🎟️', 'Mua khóa', is('/thanh-toan')) +
        bnavItem('#/app/tai-khoan', '👤', 'Tài khoản', is('/app/tai-khoan'));
    }
    return items;
  }

  function updateChrome(user) {
    const header = document.getElementById('site-header');
    const footer = document.getElementById('site-footer');
    const bnav = document.getElementById('bottom-nav');
    if (header) header.innerHTML = headerHtml(user);
    if (footer) footer.innerHTML = footerHtml();
    if (bnav) {
      bnav.innerHTML = bottomNavHtml(user);
      bnav.hidden = false;
      document.body.classList.add('has-bnav');
    }
  }

  function registerRoutes() {
    const R = HCM.router;
    const pub = HCM.views.public;
    const auth = HCM.views.auth;
    const parent = HCM.views.parent;
    const learn = HCM.views.learn;
    const games = HCM.views.games;
    const rewards = HCM.views.rewards;
    const payment = HCM.views.payment;
    const admin = HCM.views.admin;

    R.register('/', { title: '', render: pub.home });
    R.register('/gioi-thieu', { title: 'Giới thiệu', render: pub.about });
    R.register('/khoa-hoc', { title: 'Khóa học', render: pub.courses });
    R.register('/bang-gia', { title: 'Bảng giá', render: pub.pricing });
    R.register('/dieu-khoan', { title: 'Điều khoản sử dụng', render: pub.terms });
    R.register('/quyen-rieng-tu', { title: 'Quyền riêng tư', render: pub.privacy });

    R.register('/dang-nhap', { title: 'Đăng nhập', render: auth.login.render, mount: auth.login.mount });
    R.register('/dang-ky', { title: 'Đăng ký', render: auth.register.render, mount: auth.register.mount });
    R.register('/quen-mat-khau', { title: 'Quên mật khẩu', render: auth.forgot.render, mount: auth.forgot.mount });

    R.register('/app', { title: 'Khu vực phụ huynh', require: 'user', render: parent.dashboard.render, mount: parent.dashboard.mount });
    R.register('/app/ho-so', { title: 'Hồ sơ của bé', require: 'user', render: parent.profiles.render, mount: parent.profiles.mount });
    R.register('/app/don-hang', { title: 'Đơn hàng của tôi', require: 'user', render: parent.orders.render });
    R.register('/app/tai-khoan', { title: 'Tài khoản', require: 'user', render: parent.account.render, mount: parent.account.mount });

    R.register('/hoc/:profileId', { title: 'Chọn lớp & môn', require: 'user', render: learn.hub.render });
    R.register('/hoc/:profileId/ket-qua', { title: 'Kết quả học tập', require: 'user', render: learn.results.render });
    R.register('/hoc/:profileId/bai/:lessonId', { title: 'Bài học', require: 'user', render: learn.lesson.render });
    R.register('/hoc/:profileId/bai/:lessonId/luyen-tap', { title: 'Luyện tập', require: 'user', render: learn.quiz.render, mount: learn.quiz.mount });
    R.register('/hoc/:profileId/:grade', { title: 'Chọn môn học', require: 'user', render: learn.subjects.render });
    R.register('/hoc/:profileId/:grade/:subject', { title: 'Chủ đề', require: 'user', render: learn.topics.render });
    R.register('/hoc/:profileId/:grade/:subject/:topicId', { title: 'Danh sách bài', require: 'user', render: learn.lessons.render });

    R.register('/app/tro-choi/:profileId', { title: 'Trò chơi ôn tập', require: 'user', render: games.list.render });
    R.register('/choi/:profileId/:gameId', { title: 'Chơi trò chơi', require: 'user', render: games.play.render, mount: games.play.mount });
    R.register('/app/thanh-tich/:profileId', { title: 'Thành tích của bé', require: 'user', render: rewards.render, mount: rewards.mount });

    R.register('/thanh-toan', { title: 'Mua khóa học', render: payment.pricing.render, mount: payment.pricing.mount });
    R.register('/don-hang/:orderId', { title: 'Chi tiết đơn hàng', require: 'user', render: payment.order.render, mount: payment.order.mount });

    R.register('/quan-tri', { title: 'Quản trị', require: 'admin', render: admin.render, mount: admin.mount });
    R.register('/quan-tri/:tab', { title: 'Quản trị', require: 'admin', render: admin.render, mount: admin.mount });
  }

  function bindGlobal() {
    document.addEventListener('click', e => {
      const navBtn = e.target.closest('[data-nav-toggle]');
      if (navBtn) {
        const nav = document.getElementById('header-nav');
        if (nav) {
          const open = nav.classList.toggle('open');
          navBtn.setAttribute('aria-expanded', String(open));
        }
        return;
      }
      const userBtn = e.target.closest('[data-user-toggle]');
      const menu = document.getElementById('user-menu');
      if (userBtn && menu) {
        menu.classList.toggle('hidden');
        userBtn.setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
        return;
      }
      if (menu && !e.target.closest('#user-menu')) menu.classList.add('hidden');

      const logoutBtn = e.target.closest('[data-logout]');
      if (logoutBtn) {
        HCM.auth.logout();
        ui.flash('Bạn đã đăng xuất an toàn.', 'ok');
        HCM.router.go('/');
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const menu = document.getElementById('user-menu');
      if (menu) menu.classList.add('hidden');
      const nav = document.getElementById('header-nav');
      if (nav) nav.classList.remove('open');
    });

    window.addEventListener('hashchange', () => {
      const menu = document.getElementById('user-menu');
      if (menu) menu.classList.add('hidden');
      const nav = document.getElementById('header-nav');
      if (nav) nav.classList.remove('open');
    });
  }

  function bootError(e) {
    const root = document.getElementById('view');
    if (!root) return;
    root.innerHTML = '<div class="container" style="padding:48px 0">' +
      '<div class="card" style="max-width:620px;margin:0 auto;text-align:center">' +
      '<div style="font-size:44px">🍄💤</div><h2>Không mở được lớp học</h2>' +
      '<p class="muted">' + ui.esc(e && e.message ? e.message : 'Lỗi không xác định.') + '</p>' +
      '<p class="form-note">Trình duyệt cần cho phép localStorage. Hãy tắt chế độ ẩn danh, hoặc mở trang bằng địa chỉ http/https thay vì tệp cục bộ.</p>' +
      '<button class="btn btn-primary" type="button" data-boot-retry>Thử lại</button></div></div>';
    const btn = root.querySelector('[data-boot-retry]');
    if (btn) btn.addEventListener('click', () => location.reload());
  }

  async function boot() {
    const header = document.getElementById('site-header');
    if (header) header.innerHTML = '<div class="header-inner"><a class="brand" href="#/"><span class="brand-logo"><img src="assets/img/icon-logo.png" alt="" width="42" height="42"></span><span><span class="brand-name">' + ui.esc(cfg.brand) + '</span></span></a></div>';
    bindGlobal();
    try {
      await HCM.db.ensureReady();
      updateChrome(HCM.auth.currentUser());
      registerRoutes();
      HCM.app = {
        beforeRoute() {
          document.body.classList.remove('menu-open');
        },
        updateChrome
      };
      HCM.router.start();
    } catch (e) {
      console.error(e);
      bootError(e);
    }
  }

  boot();
})();
