/* Khu vực phụ huynh: tổng quan, hồ sơ bé, đơn hàng, tài khoản */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const sec = HCM.security;
  const cfg = HCM.config;

  function db() { return HCM.db.get(); }
  function user() { return HCM.auth.currentUser(); }
  function profiles(u) { return HCM.auth.profilesFor(u.id); }

  function gradeProgress(profileId, grade) {
    const d = db();
    const total = d.lessons.filter(l => l.grade === grade).length;
    const done = HCM.auth.progressFor(profileId).filter(p => {
      const lesson = d.lessons.find(l => l.id === p.lessonId);
      return lesson && lesson.grade === grade && p.completedAt;
    }).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function accessChips(u) {
    return db().courses.map(c => {
      const owned = HCM.auth.enrollmentsFor(u.id).some(e => e.courseId === c.id);
      return '<span class="chip" style="border-color:' + (owned ? '#bbe9cb' : 'var(--line)') + '">' +
        (owned ? '✅' : '🔒') + ' ' + ui.esc(c.short) + ' <b>' + (owned ? 'Đã kích hoạt' : 'Chưa mua') + '</b></span>';
    }).join('');
  }

  function profileCard(u, p) {
    const gp = gradeProgress(p.id, p.grade);
    const stats = HCM.auth.statsFor(p.id);
    const grade = ui.gradeInfo(p.grade);
    return '<div class="card profile-card">' +
      '<div class="profile-head"><div class="flex items-center gap1">' + ui.avatar(p, 'lg') +
      '<div><div class="row-title" style="font-size:1.1rem">' + ui.esc(p.name) + '</div>' +
      '<div class="row-sub">' + grade.emoji + ' ' + ui.esc(grade.name) + ' • ' + ui.coin(p.coins || 0) + '</div></div></div></div>' +
      '<div class="profile-stats">' +
      '<div class="stat-pill"><b>' + gp.done + '/' + gp.total + '</b><span>Bài đã học</span></div>' +
      '<div class="stat-pill"><b>' + stats.avgPercent + '%</b><span>Điểm TB</span></div>' +
      '<div class="stat-pill"><b>' + stats.gamePlays + '</b><span>Lượt chơi</span></div>' +
      '</div>' +
      ui.progress(gp.pct, 'green') +
      '<div class="profile-actions">' +
      '<a class="btn btn-primary btn-sm" href="#/hoc/' + p.id + '">📚 Vào học</a>' +
      '<a class="btn btn-soft btn-sm" href="#/app/thanh-tich/' + p.id + '">🏆 Thành tích</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/app/tro-choi/' + p.id + '">🎮 Trò chơi</a>' +
      '<button class="btn btn-ghost btn-sm" data-edit-profile="' + p.id + '">✏️ Sửa</button>' +
      '</div></div>';
  }

  function dashboardRender() {
    const u = user();
    const list = profiles(u);
    if (u.role === 'ADMIN') {
      return '<div class="page"><div class="container"><div class="alert alert-info">Bạn đang đăng nhập bằng tài khoản quản trị. ' +
        '<a href="#/quan-tri"><b>Mở trang quản trị</b></a> để quản lý hệ thống.</div></div></div>';
    }
    const orders = HCM.auth.ordersFor(u.id);
    const pending = orders.filter(o => o.status === 'PENDING').length;
    return '<div class="page"><div class="container">' +
      '<div class="dash-hero">' +
      '<div class="card" style="display:flex;flex-direction:column;gap:10px">' +
      '<div class="flex items-center gap1">' + ui.avatar({ avatar: '👩‍👧' }, 'lg') +
      '<div><span class="eyebrow">Khu vực phụ huynh</span><h1 style="margin:0;font-size:1.55rem">Xin chào, ' + ui.esc(u.name) + '!</h1>' +
      '<p class="muted" style="margin:2px 0 0">Chọn hồ sơ bé để bắt đầu buổi học hôm nay.</p></div></div>' +
      '<div class="pill-row" style="margin-top:6px">' + accessChips(u) + '</div>' +
      '<div class="flex flex-wrap gap1" style="margin-top:6px">' +
      '<a class="btn btn-gold btn-sm" href="#/thanh-toan">🎟️ Mua / gia hạn khóa</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/app/don-hang">🧾 Đơn hàng' + (pending ? ' <span class="badge badge-gold">' + pending + ' chờ</span>' : '') + '</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/app/tai-khoan">⚙️ Tài khoản</a>' +
      '</div></div>' +
      '<div class="card" style="display:flex;flex-direction:column;justify-content:center;gap:10px">' +
      '<div class="stat-card" style="padding:14px"><div class="label">👧 Hồ sơ bé</div><div class="value">' + list.length + ' / ' + cfg.maxProfilesPerParent + '</div><div class="sub">Mỗi bé có tiến độ riêng</div></div>' +
      '<div class="stat-card" style="padding:14px"><div class="label">🎓 Khóa đã kích hoạt</div><div class="value">' + HCM.auth.enrollmentsFor(u.id).length + ' / 2</div><div class="sub">Học lâu dài, không hết hạn</div></div>' +
      '</div></div>' +

      '<div class="page-head" style="margin-top:8px"><div><h2 style="margin:0">Hồ sơ của bé</h2><p>Mỗi hồ sơ có lớp học, xu thưởng và tiến độ riêng.</p></div>' +
      '<button class="btn btn-primary" data-add-profile>➕ Thêm hồ sơ bé</button></div>' +
      (list.length ? '<div class="grid grid-2">' + list.map(p => profileCard(u, p)).join('') + '</div>'
        : ui.emptyState({
          emoji: '🧒', title: 'Chưa có hồ sơ bé',
          text: 'Tạo hồ sơ đầu tiên để bé bắt đầu học Toán và Tiếng Việt cùng Mario.',
          action: '<button class="btn btn-gold" data-add-profile>Tạo hồ sơ cho bé</button>'
        })) +

      (orders.length ? '<div class="section-sm"><div class="section-head"><div><h2 style="margin:0;font-size:1.25rem">Đơn hàng gần đây</h2></div>' +
        '<a class="btn btn-link" href="#/app/don-hang">Xem tất cả</a></div>' +
        orders.slice(0, 3).map(o => orderRow(o)).join('') + '</div>' : '') +
      '</div></div>';
  }

  function orderRow(o) {
    const course = HCM.auth.courseById(o.courseId);
    return '<div class="order-row">' +
      '<div style="flex:1;min-width:180px"><div class="row-title">' + ui.esc(course ? course.name : o.courseId) + '</div>' +
      '<div class="row-sub">Mã ' + ui.esc(o.code) + ' • ' + ui.date(o.createdAt, true) + '</div></div>' +
      '<div class="nowrap"><b>' + ui.money(o.amount) + '</b></div>' +
      ui.orderBadge(o.status) +
      '<a class="btn btn-ghost btn-sm" href="#/don-hang/' + o.id + '">Chi tiết</a>' +
      '</div>';
  }

  /* ---------- modal hồ sơ ---------- */
  function avatarOptions(u, profile) {
    const free = cfg.shopAvatars.filter(a => a.cost === 0).map(a => a.id);
    const allowed = profile ? profile.unlockedAvatars : free;
    return cfg.shopAvatars.filter(a => allowed.includes(a.id)).map(a =>
      '<option value="' + a.id + '"' + (profile && profile.avatarId === a.id ? ' selected' : (!profile && a.id === 'rabbit' ? ' selected' : '')) + '>' +
      a.emoji + ' ' + ui.esc(a.name) + (a.cost ? ' (đã mở khóa)' : '') + '</option>').join('');
  }

  function openProfileModal(u, profile, done) {
    const isEdit = !!profile;
    const modal = ui.openModal({
      title: isEdit ? 'Sửa hồ sơ bé' : 'Thêm hồ sơ bé',
      sub: isEdit ? 'Thông tin này chỉ hiển thị trong tài khoản của bạn.' : 'Bé sẽ học theo lớp đã chọn. Có thể đổi lớp sau.',
      body: '<form id="profile-form" novalidate>' +
        '<div class="alert alert-danger hidden" id="profile-error"></div>' +
        '<div class="field"><label for="pf-name">Tên hiển thị của bé <span class="req">*</span></label>' +
        '<input class="input" id="pf-name" name="pname" maxlength="30" placeholder="Ví dụ: Bé Na" value="' + ui.esc(isEdit ? profile.name : '') + '">' +
        '<div class="error-msg" role="alert"></div></div>' +
        '<div class="form-row"><div class="field"><label for="pf-grade">Lớp học <span class="req">*</span></label>' +
        '<select class="input" id="pf-grade" name="pgrade">' +
        db().grades.map(g => '<option value="' + g.grade + '"' + (isEdit && profile.grade === g.grade ? ' selected' : '') + '>' + g.emoji + ' ' + ui.esc(g.name) + '</option>').join('') +
        '</select></div>' +
        '<div class="field"><label for="pf-avatar">Ảnh đại diện</label>' +
        '<select class="input" id="pf-avatar" name="pavatar">' + avatarOptions(u, profile) + '</select>' +
        '<div class="hint">' + (isEdit ? 'Bé có thể mở thêm ảnh trong mục Thành tích.' : 'Bé kiếm xu để mở thêm ảnh đại diện.') + '</div></div></div>' +
        '</form>',
      footer: '<button class="btn btn-ghost" data-x="cancel" type="button">Hủy</button>' +
        '<button class="btn btn-primary" type="submit" form="profile-form">' + (isEdit ? 'Lưu thay đổi' : 'Tạo hồ sơ') + '</button>',
      onMount(el, close) {
        const form = el.querySelector('#profile-form');
        const err = el.querySelector('#profile-error');
        el.querySelector('[data-x="cancel"]').addEventListener('click', close);
        form.addEventListener('submit', e => {
          e.preventDefault();
          err.classList.add('hidden');
          ui.clearErrors(form);
          const name = form.querySelector('[name="pname"]');
          const e1 = sec.validators.childName(name.value);
          if (e1) { ui.fieldError(name, e1); return; }
          try {
            const payload = { name: name.value, grade: Number(form.querySelector('[name="pgrade"]').value), avatarId: form.querySelector('[name="pavatar"]').value };
            const saved = isEdit ? HCM.auth.updateProfile(u, profile.id, payload) : HCM.auth.createProfile(u, payload);
            HCM.auth.rememberProfile(u.id, saved.id);
            close();
            ui.toast(isEdit ? 'Đã cập nhật hồ sơ bé.' : 'Đã tạo hồ sơ cho bé!', 'ok');
            done && done(saved);
          } catch (ex) {
            err.textContent = ex.message;
            err.classList.remove('hidden');
          }
        });
      }
    });
    return modal;
  }

  function dashboardMount(root) {
    const u = user();
    if (!u) return;
    function add() {
      openProfileModal(u, null, () => HCM.router.handle());
    }
    root.querySelectorAll('[data-add-profile]').forEach(b => b.addEventListener('click', add));
    root.querySelectorAll('[data-edit-profile]').forEach(b => b.addEventListener('click', () => {
      const p = HCM.auth.findProfile(b.dataset.editProfile);
      if (p) openProfileModal(u, p, () => HCM.router.handle());
    }));
  }

  /* ---------- trang hồ sơ ---------- */
  function profilesRender() {
    const u = user();
    const list = profiles(u);
    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><span>Hồ sơ bé</span></nav>' +
      '<div class="page-head"><div><h1>Hồ sơ của bé</h1><p>Tạo tối đa ' + cfg.maxProfilesPerParent + ' hồ sơ. Mỗi hồ sơ có tiến độ và phần thưởng riêng.</p></div>' +
      (list.length < cfg.maxProfilesPerParent ? '<button class="btn btn-primary" data-add-profile>➕ Thêm hồ sơ</button>' : '') + '</div>' +
      '<div class="alert alert-info" style="margin-bottom:16px">🔒 Bé không tự đăng nhập. Mọi thay đổi hồ sơ do phụ huynh thực hiện. Tên và ảnh đại diện là thông tin tối thiểu, không yêu cầu dữ liệu nhạy cảm.</div>' +
      (list.length ? '<div class="grid grid-2">' + list.map(p => {
        const g = ui.gradeInfo(p.grade);
        const gp = gradeProgress(p.id, p.grade);
        const has = HCM.auth.hasAccess(u.id, p.grade);
        return '<div class="card">' +
          '<div class="flex justify-between items-center flex-wrap gap1">' +
          '<div class="flex items-center gap1">' + ui.avatar(p, 'lg') +
          '<div><div class="row-title" style="font-size:1.1rem">' + ui.esc(p.name) + '</div>' +
          '<div class="row-sub">' + g.emoji + ' ' + ui.esc(g.name) + ' • ' + ui.coin(p.coins || 0) + '</div></div></div>' +
          (has ? '<span class="badge badge-green">Đã mở khóa học</span>' : '<span class="badge badge-gold">Chưa mua khóa lớp ' + p.grade + '</span>') +
          '</div>' +
          '<p class="card-sub" style="margin-top:10px">Tiến độ lớp ' + p.grade + ': ' + gp.done + '/' + gp.total + ' bài (' + gp.pct + '%)</p>' +
          ui.progress(gp.pct, 'green') +
          '<div class="profile-actions" style="margin-top:14px">' +
          '<a class="btn btn-primary btn-sm" href="#/hoc/' + p.id + '">Vào học</a>' +
          '<button class="btn btn-soft btn-sm" data-edit-profile="' + p.id + '">Sửa hồ sơ</button>' +
          '<a class="btn btn-ghost btn-sm" href="#/app/thanh-tich/' + p.id + '">Thành tích</a>' +
          '<button class="btn btn-brick btn-sm" data-del-profile="' + p.id + '">Xóa</button>' +
          '</div>' +
          (!has ? '<div class="lock-note" style="margin-top:10px">🔒 Mua khóa ' + (p.grade <= 2 ? 'Lớp 1 + Lớp 2' : 'Lớp 3 + Lớp 4') + ' để mở bài học cho bé. <a href="#/thanh-toan">Xem ngay</a></div>' : '') +
          '</div>';
      }).join('') + '</div>'
        : ui.emptyState({
          emoji: '🧒', title: 'Chưa có hồ sơ bé', text: 'Hãy tạo hồ sơ để bé bắt đầu học.',
          action: '<button class="btn btn-gold" data-add-profile>Tạo hồ sơ bé</button>'
        })) +
      '</div></div>';
  }

  function profilesMount(root) {
    const u = user();
    if (!u) return;
    const addBtns = root.querySelectorAll('[data-add-profile]');
    addBtns.forEach(b => b.addEventListener('click', () => openProfileModal(u, null, () => HCM.router.handle())));
    root.querySelectorAll('[data-edit-profile]').forEach(b => b.addEventListener('click', () => {
      const p = HCM.auth.findProfile(b.dataset.editProfile);
      if (p) openProfileModal(u, p, () => HCM.router.handle());
    }));
    root.querySelectorAll('[data-del-profile]').forEach(b => b.addEventListener('click', async () => {
      const p = HCM.auth.findProfile(b.dataset.delProfile);
      if (!p) return;
      const ok = await ui.confirm({
        title: 'Xóa hồ sơ bé?',
        text: 'Toàn bộ tiến độ học, điểm trò chơi và thành tích của ' + p.name + ' sẽ bị xóa vĩnh viễn. Thao tác này không thể hoàn tác.',
        okText: 'Xóa hồ sơ', danger: true
      });
      if (!ok) return;
      try {
        HCM.auth.deleteProfile(u, p.id);
        ui.toast('Đã xóa hồ sơ bé.', 'ok');
        HCM.router.handle();
      } catch (ex) { ui.toast(ex.message, 'err'); }
    }));
  }

  /* ---------- đơn hàng ---------- */
  function ordersRender() {
    const u = user();
    const list = HCM.auth.ordersFor(u.id);
    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><span>Đơn hàng</span></nav>' +
      '<div class="page-head"><div><h1>Đơn hàng</h1><p>Theo dõi trạng thái và quyền học của tài khoản.</p></div>' +
      '<a class="btn btn-gold" href="#/thanh-toan">➕ Mua khóa học</a></div>' +
      '<div class="grid grid-3" style="margin-bottom:18px">' +
      '<div class="stat-card"><div class="label">🧾 Tổng đơn</div><div class="value">' + list.length + '</div></div>' +
      '<div class="stat-card"><div class="label">⏳ Chờ xác nhận</div><div class="value">' + list.filter(o => o.status === 'PENDING').length + '</div></div>' +
      '<div class="stat-card"><div class="label">✅ Đã kích hoạt</div><div class="value">' + list.filter(o => o.status === 'PAID').length + '</div></div>' +
      '</div>' +
      (list.length ? list.map(o => orderRow(o)).join('')
        : ui.emptyState({ emoji: '🧾', title: 'Chưa có đơn hàng', text: 'Mua khóa học để bé bắt đầu học các bài đầy đủ.', action: '<a class="btn btn-gold" href="#/thanh-toan">Xem bảng giá</a>' })) +
      '</div></div>';
  }

  /* ---------- tài khoản ---------- */
  function accountRender() {
    const u = user();
    return '<div class="page"><div class="container narrow">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><span>Tài khoản</span></nav>' +
      '<div class="page-head"><div><h1>Tài khoản</h1><p>Thông tin phụ huynh và bảo mật đăng nhập.</p></div></div>' +
      '<div class="card" style="margin-bottom:16px">' +
      '<div class="flex items-center gap1">' + ui.avatar({ avatar: '👤' }, 'lg') +
      '<div><h3 style="margin:0">' + ui.esc(u.name) + '</h3><div class="row-sub">' + ui.esc(u.email || u.phone) + '</div></div>' +
      '<div class="ml-auto">' + ui.roleBadge(u.role) + '</div></div>' +
      '<div class="grid grid-2" style="margin-top:16px">' +
      '<div><div class="tiny muted">Số điện thoại</div><strong>' + ui.esc(u.phone || '—') + '</strong></div>' +
      '<div><div class="tiny muted">Ngày tạo tài khoản</div><strong>' + ui.date(u.createdAt) + '</strong></div>' +
      '<div><div class="tiny muted">Xác minh liên hệ</div><strong>' + (u.contactVerified ? '✅ Đã xác minh' : 'Chưa xác minh') + '</strong></div>' +
      '<div><div class="tiny muted">Hồ sơ bé</div><strong>' + profiles(u).length + ' hồ sơ</strong></div>' +
      '</div></div>' +
      '<div class="card" style="margin-bottom:16px"><h3 style="margin-top:0">Đổi mật khẩu</h3>' +
      '<div class="alert alert-danger hidden" id="pw-error"></div>' +
      '<form id="pw-form" novalidate>' +
      ui.field('Mật khẩu hiện tại', 'current', { type: 'password', required: true, autocomplete: 'current-password' }) +
      '<div class="form-row">' + ui.field('Mật khẩu mới', 'next', { type: 'password', required: true, autocomplete: 'new-password', hint: 'Ít nhất 8 ký tự, có chữ và số.' }) +
      ui.field('Nhập lại mật khẩu mới', 'next2', { type: 'password', required: true, autocomplete: 'new-password' }) + '</div>' +
      '<button class="btn btn-primary" type="submit">Cập nhật mật khẩu</button>' +
      '</form></div>' +
      '<div class="card"><h3 style="margin-top:0">Phiên đăng nhập</h3>' +
      '<p class="card-sub">Phiên có hiệu lực ' + cfg.sessionHours + ' giờ. Đăng xuất khi dùng máy chung.</p>' +
      '<button class="btn btn-brick" data-logout>Đăng xuất</button>' +
      '<p class="form-note" style="margin-top:14px">Xem <a href="#/quyen-rieng-tu">chính sách quyền riêng tư</a> để biết dữ liệu được lưu thế nào.</p>' +
      '</div></div></div>';
  }

  function accountMount(root) {
    const u = user();
    const form = root.querySelector('#pw-form');
    if (!form) return;
    const err = root.querySelector('#pw-error');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.classList.add('hidden');
      ui.clearErrors(form);
      const cur = form.querySelector('[name="current"]');
      const next = form.querySelector('[name="next"]');
      const next2 = form.querySelector('[name="next2"]');
      const e1 = !cur.value ? 'Nhập mật khẩu hiện tại.' : '';
      const e2 = sec.validators.password(next.value) || '';
      const e3 = next.value !== next2.value ? 'Mật khẩu nhập lại chưa khớp.' : '';
      ui.fieldError(cur, e1); ui.fieldError(next, e2); ui.fieldError(next2, e3);
      if (e1 || e2 || e3) return;
      const btn = form.querySelector('button[type="submit"]');
      ui.setBusy(btn, true, 'Đang cập nhật…');
      try {
        await HCM.auth.changePassword(u, cur.value, next.value);
        form.reset();
        ui.toast('Đã đổi mật khẩu thành công.', 'ok');
      } catch (ex) {
        err.textContent = ex.message;
        err.classList.remove('hidden');
      } finally { ui.setBusy(btn, false); }
    });
  }

  HCM.views = HCM.views || {};
  HCM.views.parent = {
    dashboard: { render: dashboardRender, mount: dashboardMount },
    profiles: { render: profilesRender, mount: profilesMount },
    orders: { render: ordersRender },
    account: { render: accountRender, mount: accountMount }
  };
})();
