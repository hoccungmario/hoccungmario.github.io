/* Mua khóa học, đơn hàng và VietQR */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;

  function db() { return HCM.db.get(); }
  function user() { return HCM.auth.currentUser(); }

  function qrUrl(order) {
    const s = db().settings;
    if (s.qrImage) return s.qrImage;
    return 'https://img.vietqr.io/image/' + encodeURIComponent(s.bankId + '-' + s.accountNo) + '-compact2.png' +
      '?amount=' + encodeURIComponent(order.amount) +
      '&addInfo=' + encodeURIComponent(order.code) +
      '&accountName=' + encodeURIComponent(s.accountName || '');
  }

  function courseCard(u, course) {
    const owned = HCM.auth.enrollmentsFor(u.id).some(e => e.courseId === course.id);
    const pid = HCM.auth.defaultProfileId(u);
    return '<div class="price-card' + (course.featured ? ' featured' : '') + '">' +
      '<div class="flex items-center gap1"><span style="font-size:2rem">' + ui.esc(course.emoji) + '</span>' +
      '<div><h3 style="margin:0">' + ui.esc(course.name) + '</h3><p class="card-sub">' + ui.esc(course.badge) + '</p></div></div>' +
      '<div class="price-value"><b>' + ui.money(course.price) + '</b></div>' +
      '<p class="card-sub">Trọn bộ Toán &amp; Tiếng Việt • HK1 + HK2 • Học lâu dài</p>' +
      (owned ? '<span class="badge badge-green">✅ Đã kích hoạt</span><a class="btn btn-green btn-block" href="' + (pid ? '#/hoc/' + pid : '#/app/ho-so') + '">' + (pid ? 'Vào học ngay' : 'Tạo hồ sơ bé') + '</a>'
        : '<button class="btn btn-gold btn-block" type="button" data-buy-course="' + course.id + '">Tạo đơn ' + ui.money(course.price) + '</button>') +
      '</div>';
  }

  function pricingRender() {
    const u = user();
    const d = db();
    if (!u) {
      return '<div class="page"><div class="container">' +
        '<div class="page-head"><div><h1>Thanh toán khóa học</h1><p>Đăng ký tài khoản phụ huynh để tạo đơn và nhận quyền học.</p></div></div>' +
        '<div class="grid grid-3">' + d.courses.map(c => '<div class="price-card' + (c.featured ? ' featured' : '') + '">' +
          '<div class="flex items-center gap1"><span style="font-size:2rem">' + c.emoji + '</span><div><h3 style="margin:0">' + ui.esc(c.name) + '</h3><p class="card-sub">' + ui.esc(c.badge) + '</p></div></div>' +
          '<div class="price-value"><b>' + ui.money(c.price) + '</b></div>' +
          '<p class="card-sub">Toán &amp; Tiếng Việt • Học kỳ 1 + 2 • Học lâu dài</p>' +
          '<a class="btn btn-gold btn-block" href="#/dang-ky">Đăng ký để mua</a></div>').join('') + '</div>' +
        '<div class="alert alert-info" style="margin-top:18px">Đã có tài khoản? <a href="#/dang-nhap"><b>Đăng nhập</b></a> rồi quay lại trang này.</div>' +
        '</div></div>';
    }
    if (u.role === 'ADMIN') {
      return '<div class="page"><div class="container"><div class="alert alert-info">Tài khoản quản trị không cần mua khóa học. <a href="#/quan-tri/don-hang"><b>Quản lý đơn hàng</b></a></div></div></div>';
    }
    const orders = HCM.auth.ordersFor(u.id);
    const pending = orders.filter(o => o.status === 'PENDING');
    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><span>Thanh toán</span></nav>' +
      '<div class="page-head"><div><h1>Mua khóa học</h1><p>Chọn gói phù hợp, quét VietQR chuyển khoản và chờ quản trị viên bấm Duyệt.</p></div>' +
      '<a class="btn btn-ghost" href="#/app/don-hang">🧾 Đơn hàng của tôi</a></div>' +
      '<div class="grid grid-3">' + d.courses.map(c => courseCard(u, c)).join('') + '</div>' +
      (pending.length ? '<div class="card" style="margin-top:20px"><h3 style="margin-top:0">⏳ Đơn đang chờ xác nhận</h3>' +
        pending.map(o => '<div class="order-row"><div style="flex:1"><div class="row-title">' + ui.esc((HCM.auth.courseById(o.courseId) || {}).name || o.courseId) + '</div>' +
          '<div class="row-sub">Mã ' + ui.esc(o.code) + ' • ' + ui.money(o.amount) + '</div></div>' +
          (o.claimedPaidAt ? '<span class="badge badge-gold">Đã báo chuyển khoản</span>' : '<span class="badge badge-gray">Chưa báo chuyển khoản</span>') +
          '<a class="btn btn-gold btn-sm" href="#/don-hang/' + o.id + '">Xem QR</a></div>').join('') + '</div>' : '') +
      '<div class="alert alert-warn" style="margin-top:18px"><strong>Quy trình kích hoạt:</strong> sau khi chuyển khoản, bạn bấm “Tôi đã chuyển khoản” trong trang đơn hàng. Quản trị viên đối chiếu sao kê và bấm <b>Duyệt</b>. Khóa học chỉ mở sau bước Duyệt, mỗi đơn chỉ cấp một lần.</div>' +
      '<p class="form-note">Cần hỗ trợ? Email <a href="mailto:' + ui.esc(d.settings.supportEmail) + '">' + ui.esc(d.settings.supportEmail) + '</a></p>' +
      '</div></div>';
  }

  function pricingMount(root) {
    const u = user();
    if (!u || u.role !== 'PARENT') return;
    root.querySelectorAll('[data-buy-course]').forEach(btn => btn.addEventListener('click', async () => {
      ui.setBusy(btn, true, 'Đang tạo đơn…');
      try {
        const order = HCM.auth.createOrder(u, btn.dataset.buyCourse);
        ui.toast('Đã tạo đơn ' + order.code + '.', 'ok');
        HCM.router.go('/don-hang/' + order.id);
      } catch (ex) {
        ui.toast(ex.message, 'err');
        ui.setBusy(btn, false);
      }
    }));
  }

  function notFound(text) {
    return '<div class="page"><div class="container">' + ui.emptyState({ emoji: '🧾', title: 'Không mở được đơn hàng', text: text || 'Đơn hàng không tồn tại hoặc không thuộc tài khoản của bạn.', action: '<a class="btn btn-primary" href="#/app/don-hang">Về danh sách đơn</a>' }) + '</div></div>';
  }

  function orderRender(ctx) {
    const u = user();
    let order;
    try {
      order = HCM.auth.orderById(ctx.params.orderId);
    } catch (e) { order = null; }
    if (!order) return notFound();
    if (order.userId !== u.id && u.role !== 'ADMIN') return notFound('Bạn không có quyền xem đơn hàng này.');
    const course = HCM.auth.courseById(order.courseId);
    const s = db().settings;
    const qr = qrUrl(order);
    const paid = order.status === 'PAID';
    const cancelled = order.status === 'CANCELLED';
    const claimed = !!order.claimedPaidAt;

    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><a href="#/app/don-hang">Đơn hàng</a><span>›</span><span>' + ui.esc(order.code) + '</span></nav>' +
      '<div class="page-head"><div><h1 style="margin:0">Đơn hàng ' + ui.esc(order.code) + '</h1>' +
      '<p>' + ui.esc(course ? course.name : order.courseId) + ' • Tạo lúc ' + ui.date(order.createdAt, true) + '</p></div>' +
      '<div class="flex items-center gap1">' + ui.orderBadge(order.status) + '<span class="badge badge-blue">' + ui.money(order.amount) + '</span></div></div>' +
      (paid ? '<div class="alert alert-success">✅ Thanh toán đã được duyệt. Quyền học đã được kích hoạt vĩnh viễn cho tài khoản của bạn.</div>' : '') +
      (cancelled ? '<div class="alert alert-danger">Đơn hàng đã bị hủy. Bạn có thể tạo đơn mới từ <a href="#/thanh-toan">trang thanh toán</a>.</div>' : '') +
      '<div class="pay-layout">' +
      '<div class="card">' +
      '<h3 style="margin-top:0">Thông tin chuyển khoản</h3>' +
      (s.demoBank ? '<div class="alert alert-warn tiny">Đây là tài khoản ngân hàng demo. Quản trị viên cần cập nhật thông tin thật trong trang quản trị trước khi thu tiền.</div>' : '') +
      '<div class="bank-line"><span>Ngân hàng</span><b>' + ui.esc(s.bankName) + ' <span class="muted tiny">(BIN ' + ui.esc(s.bankId) + ')</span></b></div>' +
      '<div class="bank-line"><span>Số tài khoản</span><span><b>' + ui.esc(s.accountNo) + '</b> <button class="copy-btn" type="button" data-copy="' + ui.esc(s.accountNo) + '">Sao chép</button></span></div>' +
      '<div class="bank-line"><span>Chủ tài khoản</span><b>' + ui.esc(s.accountName) + '</b></div>' +
      '<div class="bank-line"><span>Số tiền</span><span><b>' + ui.money(order.amount) + '</b> <button class="copy-btn" type="button" data-copy="' + order.amount + '">Sao chép</button></span></div>' +
      '<div class="bank-line"><span>Nội dung chuyển khoản</span><span><b>' + ui.esc(order.code) + '</b> <button class="copy-btn" type="button" data-copy="' + ui.esc(order.code) + '">Sao chép</button></span></div>' +
      '<div class="alert alert-info tiny" style="margin-top:14px">Vui lòng giữ <b>đúng nội dung</b> “' + ui.esc(order.code) + '” để quản trị viên đối chiếu nhanh. Hệ thống không tự động cấp quyền học khi có chuyển khoản.</div>' +
      (!paid && !cancelled ? '<div style="margin-top:14px">' +
        (claimed
          ? '<div class="alert alert-gold alert-warn tiny">Bạn đã gửi thông báo chuyển khoản lúc ' + ui.date(order.claimedPaidAt, true) + '. Quản trị viên sẽ đối chiếu và bấm Duyệt. Trong lúc chờ, khóa học <b>chưa</b> được kích hoạt.</div>' +
          '<button class="btn btn-soft btn-block" type="button" data-refresh>🔄 Kiểm tra lại trạng thái</button>'
          : '<button class="btn btn-gold btn-block btn-lg" type="button" data-claim>✅ Tôi đã chuyển khoản</button>' +
          '<p class="form-note" style="margin-top:8px">Nút này chỉ gửi thông báo cho quản trị viên, không kích hoạt khóa học.</p>') +
        '</div>' : '') +
      (paid ? '<div class="mt2"><a class="btn btn-green btn-block" href="' +
        (u.role === 'ADMIN' ? '#/quan-tri/don-hang' : (HCM.auth.defaultProfileId(u) ? '#/hoc/' + HCM.auth.defaultProfileId(u) : '#/app/ho-so')) + '">' +
        (u.role === 'ADMIN' ? 'Về quản lý đơn hàng' : (HCM.auth.defaultProfileId(u) ? 'Vào học ngay' : 'Tạo hồ sơ cho bé')) + '</a></div>' : '') +
      '</div>' +
      '<div>' +
      '<div class="qr-card">' +
      (cancelled ? '<div class="qr-fallback">Đơn đã hủy – không cần chuyển khoản.</div>' :
        '<img src="' + qr + '" alt="Mã QR chuyển khoản cho đơn ' + ui.esc(order.code) + '" data-qr>' +
        '<div class="qr-fallback hidden" data-qr-fallback>Không tải được ảnh QR. Bạn vẫn có thể chuyển khoản theo thông tin bên trái.</div>' +
        '<p class="tiny muted" style="margin:4px 0 0">Quét mã bằng ứng dụng ngân hàng để điền thông tin tài khoản nhận.</p>' +
        '<div class="alert alert-warn tiny" style="text-align:left;margin-top:10px">Mã QR không tự điền số tiền và nội dung. Khi chuyển khoản, vui lòng nhập đúng <b>' + ui.money(order.amount) + '</b> và nội dung <b>' + ui.esc(order.code) + '</b>.</div>') +
      '</div>' +
      '<div class="card" style="margin-top:14px"><h3 style="margin-top:0">Tiến trình</h3><div class="timeline">' +
      '<div class="tline done"><span class="dot">1</span><div><h5>Đã tạo đơn hàng</h5><p>' + ui.date(order.createdAt, true) + '</p></div></div>' +
      '<div class="tline ' + (claimed || paid ? 'done' : 'current') + '"><span class="dot">2</span><div><h5>Chuyển khoản &amp; báo thanh toán</h5><p>' +
      (claimed ? 'Đã báo lúc ' + ui.date(order.claimedPaidAt, true) : 'Quét QR, chuyển đúng số tiền và nội dung') + '</p></div></div>' +
      '<div class="tline ' + (paid ? 'done' : claimed ? 'current' : '') + '"><span class="dot">3</span><div><h5>Quản trị viên duyệt</h5><p>' +
      (paid ? 'Đã duyệt lúc ' + ui.date(order.paidAt, true) : 'Đối chiếu sao kê ngân hàng') + '</p></div></div>' +
      '<div class="tline ' + (paid ? 'done' : '') + '"><span class="dot">4</span><div><h5>Kích hoạt quyền học</h5><p>' +
      (paid ? 'Đã kích hoạt • Không hết hạn' : 'Chỉ sau khi quản trị viên bấm Duyệt') + '</p></div></div>' +
      '</div></div>' +
      '</div></div>' +
      '<p class="form-note" style="margin-top:14px">Cần hỗ trợ? <a href="mailto:' + ui.esc(s.supportEmail) + '">' + ui.esc(s.supportEmail) + '</a> • ' + ui.esc(s.supportPhone) + '</p>' +
      '</div></div>';
  }

  function orderMount(root, ctx) {
    const u = user();
    const order = HCM.auth.orderById(ctx.params.orderId);
    if (!order) return;
    root.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => ui.copy(b.dataset.copy)));
    const img = root.querySelector('[data-qr]');
    if (img) {
      img.addEventListener('error', () => {
        const fb = root.querySelector('[data-qr-fallback]');
        img.style.display = 'none';
        if (fb) fb.classList.remove('hidden');
      });
    }
    const claim = root.querySelector('[data-claim]');
    if (claim) claim.addEventListener('click', async () => {
      const ok = await ui.confirm({
        title: 'Báo đã chuyển khoản?',
        text: 'Hệ thống chỉ ghi nhận thông báo của bạn. Khóa học chưa được kích hoạt cho đến khi quản trị viên đối chiếu và xác nhận thanh toán. Tiếp tục?',
        okText: 'Đã chuyển khoản', cancelText: 'Để sau'
      });
      if (!ok) return;
      try {
        HCM.auth.claimPaid(u, order.id);
        ui.toast('Đã gửi thông báo. Vui lòng chờ quản trị viên bấm Duyệt.', 'ok');
        HCM.router.handle();
      } catch (ex) { ui.toast(ex.message, 'err'); }
    });
    const refresh = root.querySelector('[data-refresh]');
    if (refresh) refresh.addEventListener('click', () => {
      ui.toast('Đã làm mới trạng thái đơn hàng.', 'info');
      HCM.router.handle();
    });
  }

  HCM.views = HCM.views || {};
  HCM.views.payment = {
    pricing: { render: pricingRender, mount: pricingMount },
    order: { render: orderRender, mount: orderMount }
  };
})();
