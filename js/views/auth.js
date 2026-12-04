/* Đăng nhập, đăng ký, quên mật khẩu */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const sec = HCM.security;

  function safeNext() {
    let next = '';
    try { next = sessionStorage.getItem('hcm.next') || ''; } catch (e) { next = ''; }
    if (!next || !next.startsWith('#')) return '';
    if (/^#\/(dang-nhap|dang-ky|quen-mat-khau)/.test(next)) return '';
    return next;
  }

  function clearNext() {
    try { sessionStorage.removeItem('hcm.next'); } catch (e) { /* ignore */ }
  }

  function afterLogin(user) {
    const next = safeNext();
    clearNext();
    if (next) return next;
    return user.role === 'ADMIN' ? '#/quan-tri' : '#/app';
  }

  function alreadyLogged(user) {
    return '<div class="page"><div class="container narrow"><div class="card" style="text-align:center;padding:34px">' +
      ui.avatar({ avatar: '🍄' }, 'xl') +
      '<h2 style="margin:12px 0 4px">Bạn đã đăng nhập</h2>' +
      '<p class="muted">Xin chào ' + ui.esc(user.name) + ' (' + ui.esc(user.email || user.phone) + ').</p>' +
      '<div class="hero-cta" style="justify-content:center">' +
      '<a class="btn btn-primary" href="' + (user.role === 'ADMIN' ? '#/quan-tri' : '#/app') + '">Vào trang của tôi</a>' +
      '<button class="btn btn-ghost" data-logout>Đăng xuất</button></div>' +
      '</div></div></div>';
  }

  function errorBox(id) {
    return '<div class="alert alert-danger hidden" id="' + id + '" role="alert"></div>';
  }

  function loginRender(ctx) {
    const user = HCM.auth.currentUser();
    if (user) return alreadyLogged(user);
    return '<div class="page"><div class="auth-wrap"><div class="auth-layout">' +
      '<div class="auth-card">' +
      '<div class="flex items-center gap1" style="margin-bottom:16px"><span style="font-size:2rem">🍄</span><strong style="font-family:var(--font-head);font-size:1.1rem">Học cùng Mario</strong></div>' +
      '<h1 style="font-size:1.6rem;margin-bottom:4px">Đăng nhập phụ huynh</h1>' +
      '<p class="muted" style="margin-bottom:18px">Tiếp tục hành trình học tập của bé.</p>' +
      errorBox('login-error') +
      '<form id="login-form" novalidate>' +
      ui.field('Email hoặc số điện thoại', 'email', { type: 'text', required: true, placeholder: 'phuhuynh@demo.vn hoặc 0912345678', autocomplete: 'username' }) +
      ui.field('Mật khẩu', 'password', { type: 'password', required: true, placeholder: 'Nhập mật khẩu', autocomplete: 'current-password' }) +
      '<div class="flex justify-between items-center" style="margin:2px 0 14px"><label class="checkline" style="margin:0"><input type="checkbox" data-toggle-pw> Hiện mật khẩu</label>' +
      '<a href="#/quen-mat-khau" style="font-size:.84rem;font-weight:800">Quên mật khẩu?</a></div>' +
      '<button class="btn btn-primary btn-block btn-lg" type="submit">Đăng nhập</button>' +
      '</form>' +
      '<p class="form-note" style="margin-top:14px">Chưa có tài khoản? <a href="#/dang-ky"><b>Đăng ký miễn phí</b></a></p>' +
      '<div class="demo-box">' +
      '<div style="font-weight:800;margin-bottom:6px">Tài khoản dùng thử</div>' +
      '<div class="flex flex-wrap gap1"><button type="button" class="btn btn-xs btn-soft" data-demo="parent">Phụ huynh demo</button>' +
      '<button type="button" class="btn btn-xs btn-soft" data-demo="admin">Quản trị demo</button></div>' +
      '<p class="tiny muted" style="margin:8px 0 0">Phụ huynh: ' + ui.esc(HCM.config.demo.parentEmail) + ' / ' + ui.esc(HCM.config.demo.parentPassword) +
      '<br>Quản trị: ' + ui.esc(HCM.config.demo.adminEmail) + ' / ' + ui.esc(HCM.config.demo.adminPassword) + '</p>' +
      '</div>' +
      '</div>' +
      '<aside class="auth-side">' +
      '<h2 style="color:#fff">Học vui mỗi ngày cùng bé</h2>' +
      '<p style="color:rgba(255,255,255,.92)">Bài học tương tác, trò chơi ôn tập và bảng thành tích giúp bé háo hức học mỗi ngày.</p>' +
      '<div class="hero-stats" style="color:#fff">' +
      '<div><b style="color:#fff">' + HCM.db.get().lessons.length + '</b>Bài học</div>' +
      '<div><b style="color:#fff">' + HCM.db.get().topics.length + '</b>Chủ đề</div>' +
      '<div><b style="color:#fff">9</b>Trò chơi</div></div>' +
      '<div class="alert alert-info" style="margin-top:20px;background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.3);color:#fff">Bản demo miễn phí chạy trên trình duyệt, không gửi dữ liệu lên máy chủ.</div>' +
      '</aside></div></div></div>';
  }

  function loginMount(root) {
    if (root.querySelector('#login-form') == null) return;
    const form = root.querySelector('#login-form');
    const err = root.querySelector('#login-error');
    root.querySelectorAll('[data-demo]').forEach(btn => btn.addEventListener('click', () => {
      const isAdmin = btn.dataset.demo === 'admin';
      form.email.value = isAdmin ? HCM.config.demo.adminEmail : HCM.config.demo.parentEmail;
      form.password.value = isAdmin ? HCM.config.demo.adminPassword : HCM.config.demo.parentPassword;
      ui.fieldError(form.email, ''); ui.fieldError(form.password, '');
      err.classList.add('hidden');
    }));
    const pwToggle = root.querySelector('[data-toggle-pw]');
    if (pwToggle) pwToggle.addEventListener('change', () => { form.password.type = pwToggle.checked ? 'text' : 'password'; });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.classList.add('hidden');
      ui.clearErrors(form);
      const identifier = form.email.value.trim();
      const password = form.password.value;
      let e1 = '';
      if (!identifier) e1 = 'Vui lòng nhập email hoặc số điện thoại.';
      else if (identifier.indexOf('@') >= 0) e1 = sec.validators.email(identifier);
      else e1 = sec.validators.phone(identifier);
      if (e1) ui.fieldError(form.email, e1);
      if (!password) ui.fieldError(form.password, 'Vui lòng nhập mật khẩu.');
      if (e1 || !password) return;
      const btn = form.querySelector('button[type="submit"]');
      ui.setBusy(btn, true, 'Đang đăng nhập…');
      try {
        const user = await HCM.auth.login(identifier, password);
        ui.flash('Chào mừng ' + user.name + ' quay lại!', 'ok');
        HCM.router.go(afterLogin(user));
      } catch (ex) {
        err.textContent = ex.message;
        err.classList.remove('hidden');
        ui.toast(ex.message, 'err');
      } finally {
        ui.setBusy(btn, false);
      }
    });
  }

  function registerRender() {
    const user = HCM.auth.currentUser();
    if (user) return alreadyLogged(user);
    return '<div class="page"><div class="auth-wrap"><div class="auth-layout">' +
      '<div class="auth-card">' +
      '<h1 style="font-size:1.6rem;margin-bottom:4px">Tạo tài khoản phụ huynh</h1>' +
      '<p class="muted" style="margin-bottom:18px">Học sinh không tự đăng ký – phụ huynh tạo tài khoản và hồ sơ cho bé.</p>' +
      errorBox('register-error') +
      '<form id="register-form" novalidate>' +
      ui.field('Họ tên phụ huynh', 'name', { required: true, placeholder: 'Nguyễn Thị Mai', autocomplete: 'name' }) +
      ui.field('Email (không bắt buộc)', 'email', { type: 'email', placeholder: 'email@cua-ban.vn', autocomplete: 'email', inputmode: 'email', hint: 'Có thể bỏ qua. Nếu không nhập email, bạn đăng nhập bằng số điện thoại.' }) +
      ui.field('Số điện thoại (dùng để đăng nhập)', 'phone', { type: 'tel', required: true, placeholder: '0912 345 678', autocomplete: 'tel', inputmode: 'tel' }) +
      '<div class="form-row">' +
      ui.field('Mật khẩu', 'password', { type: 'password', required: true, placeholder: 'Ít nhất 8 ký tự', autocomplete: 'new-password' }) +
      ui.field('Nhập lại mật khẩu', 'password2', { type: 'password', required: true, placeholder: 'Nhập lại mật khẩu', autocomplete: 'new-password' }) +
      '</div>' +
      '<label class="checkline"><input type="checkbox" name="consent"> Tôi là phụ huynh/người giám hộ và đồng ý <a href="#/dieu-khoan" target="_blank">điều khoản</a> cùng <a href="#/quyen-rieng-tu" target="_blank">chính sách quyền riêng tư</a>.</label>' +
      '<div class="flex gap1" style="margin-top:16px;flex-wrap:wrap">' +
      '<button class="btn btn-primary btn-lg" type="submit" id="register-submit">Tạo tài khoản</button>' +
      '</div>' +
      '</form>' +
      '<p class="form-note" style="margin-top:14px">Đã có tài khoản? <a href="#/dang-nhap"><b>Đăng nhập</b></a></p>' +
      '</div>' +
      '<aside class="auth-side">' +
      '<h2 style="color:#fff">Một tài khoản, nhiều hồ sơ bé</h2>' +
      '<div class="grid" style="margin-top:14px;gap:12px">' +
      [['👧', 'Hồ sơ riêng cho từng bé', 'Tên hiển thị, lớp học và ảnh đại diện dễ thương.'],
        ['📈', 'Theo dõi tiến độ', 'Xem bài đã học, điểm luyện tập và thành tích của từng bé.'],
        ['🔒', 'An toàn cho trẻ', 'Không quảng cáo, không chat công khai, mật khẩu băm an toàn.']]
        .map(f => '<div class="feature" style="color:#fff"><div class="emoji" style="background:rgba(255,255,255,.18)">' + f[0] + '</div><div><h4 style="color:#fff">' + f[1] + '</h4><p style="color:rgba(255,255,255,.85)">' + f[2] + '</p></div></div>').join('') +
      '</div></aside>' +
      '</div></div></div>';
  }

  function registerMount(root) {
    const form = root.querySelector('#register-form');
    if (!form) return;
    const err = root.querySelector('#register-error');
    const submitBtn = root.querySelector('#register-submit');
    const nameInput = form.querySelector('[name="name"]');

    function validateBase() {
      ui.clearErrors(form);
      let ok = true;
      const email = form.email.value.trim();
      const checks = [
        [nameInput, sec.validators.name(nameInput.value)],
        [form.email, email ? sec.validators.email(email) : ''],
        [form.phone, sec.validators.phone(form.phone.value)],
        [form.password, sec.validators.password(form.password.value)],
        [form.password2, form.password2.value === form.password.value && form.password2.value ? '' : 'Mật khẩu nhập lại chưa khớp.']
      ];
      checks.forEach(c => { if (c[1]) { ui.fieldError(c[0], c[1]); ok = false; } });
      if (!form.consent.checked) {
        ui.toast('Vui lòng đồng ý điều khoản và chính sách quyền riêng tư.', 'err');
        ok = false;
      }
      return ok;
    }

    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.classList.add('hidden');
      ui.clearErrors(form);
      if (!validateBase()) return;
      ui.setBusy(submitBtn, true, 'Đang tạo tài khoản…');
      try {
        const user = await HCM.auth.register({
          name: nameInput.value, email: form.email.value, phone: form.phone.value,
          password: form.password.value, consent: form.consent.checked
        });
        clearNext();
        ui.flash('Tài khoản đã sẵn sàng! Hãy tạo hồ sơ cho bé.', 'ok');
        HCM.router.go(user.role === 'ADMIN' ? '#/quan-tri' : '#/app/ho-so');
      } catch (ex) {
        err.textContent = ex.message;
        err.classList.remove('hidden');
        ui.toast(ex.message, 'err');
      } finally {
        ui.setBusy(submitBtn, false);
      }
    });
  }

  function forgotRender() {
    return '<div class="page"><div class="auth-wrap"><div class="auth-layout">' +
      '<div class="auth-card">' +
      '<h1 style="font-size:1.6rem;margin-bottom:4px">Quên mật khẩu</h1>' +
      '<p class="muted" style="margin-bottom:18px">Gửi yêu cầu đặt lại mật khẩu tới quản trị viên.</p>' +
      errorBox('forgot-error') +
      '<div class="alert alert-success hidden" id="forgot-ok"></div>' +
      '<form id="forgot-form" novalidate>' +
      ui.field('Email hoặc số điện thoại đã đăng ký', 'email', { type: 'text', required: true, placeholder: 'email@cua-ban.vn hoặc 0912345678', autocomplete: 'username' }) +
      ui.field('Ghi chú thêm (không bắt buộc)', 'note', { type: 'textarea', placeholder: 'Ví dụ: tôi đã đổi số điện thoại…' }) +
      '<button class="btn btn-primary btn-block" type="submit">Gửi yêu cầu</button>' +
      '</form>' +
      '<p class="form-note" style="margin-top:14px">Nhớ ra mật khẩu? <a href="#/dang-nhap"><b>Đăng nhập</b></a></p>' +
      '<div class="demo-box">Bản demo: yêu cầu được lưu lại để quản trị viên xem trong trang quản trị. Hệ thống không tiết lộ thông tin liên hệ có tồn tại hay không.</div>' +
      '</div>' +
      '<aside class="auth-side"><h2 style="color:#fff">Hỗ trợ nhanh</h2>' +
      '<p style="color:rgba(255,255,255,.9)">Quản trị viên sẽ đối chiếu thông tin và đặt lại mật khẩu cho bạn. Sau khi nhận mật khẩu mới, hãy đăng nhập và đổi lại ngay.</p>' +
      '<a class="btn btn-white" href="#/">Về trang chủ</a></aside>' +
      '</div></div></div>';
  }

  function forgotMount(root) {
    const form = root.querySelector('#forgot-form');
    if (!form) return;
    const err = root.querySelector('#forgot-error');
    const ok = root.querySelector('#forgot-ok');
    form.addEventListener('submit', e => {
      e.preventDefault();
      err.classList.add('hidden'); ok.classList.add('hidden');
      ui.clearErrors(form);
      const identifier = form.email.value.trim();
      let e1 = '';
      if (!identifier) e1 = 'Vui lòng nhập email hoặc số điện thoại.';
      else if (identifier.indexOf('@') >= 0) e1 = sec.validators.email(identifier);
      else e1 = sec.validators.phone(identifier);
      if (e1) { ui.fieldError(form.email, e1); return; }
      try {
        HCM.auth.requestPasswordReset(identifier, form.note.value);
        form.reset();
        ok.textContent = 'Đã gửi yêu cầu. Nếu thông tin tồn tại, quản trị viên sẽ liên hệ và đặt lại mật khẩu cho bạn.';
        ok.classList.remove('hidden');
        ui.toast('Đã gửi yêu cầu đặt lại mật khẩu.', 'ok');
      } catch (ex) {
        err.textContent = ex.message; err.classList.remove('hidden');
      }
    });
  }

  HCM.views = HCM.views || {};
  HCM.views.auth = {
    login: { render: loginRender, mount: loginMount },
    register: { render: registerRender, mount: registerMount },
    forgot: { render: forgotRender, mount: forgotMount }
  };
})();
