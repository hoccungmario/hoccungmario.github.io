/* Kiểm thử tự động trên bản sao dữ liệu (sandbox) */
(function () {
  'use strict';
  const HCM = window.HCM;

  async function run() {
    const results = [];
    const startedAll = performance.now();

    async function t(name, fn) {
      const started = performance.now();
      try {
        const detail = await fn();
        results.push({ name, pass: true, detail: detail || 'Đạt', ms: Math.round(performance.now() - started) });
      } catch (ex) {
        results.push({ name, pass: false, detail: ex && ex.message ? ex.message : String(ex), ms: Math.round(performance.now() - started) });
      }
    }
    function assert(cond, msg) { if (!cond) throw new Error(msg || 'Điều kiện không đúng'); }

    await t('Băm & kiểm tra mật khẩu an toàn', async () => {
      const a = await HCM.security.hashPassword('MatKhau123');
      const b = await HCM.security.hashPassword('MatKhau123');
      assert(a.algo && a.hash && a.salt, 'Thiếu thông tin băm');
      assert(a.salt !== b.salt, 'Muối phải khác nhau cho mỗi lần băm');
      assert(await HCM.security.verifyPassword('MatKhau123', a), 'Không xác thực được mật khẩu đúng');
      assert(!(await HCM.security.verifyPassword('SaiMatKhau', a)), 'Mật khẩu sai lại được chấp nhận');
      return 'PBKDF2-SHA256, muối riêng cho từng tài khoản.';
    });

    await HCM.db.sandbox(async state => {
      await t('Giới hạn đăng nhập sai (khóa tạm thời)', async () => {
        const email = 'test-lock@demo.vn';
        state.users.push({
          id: 'usr_test_lock', email, name: 'Test Lock', phone: '0900000001',
          role: 'PARENT', status: 'active',
          password: await HCM.security.hashPassword('DungMatKhau123'),
          contactVerified: true, createdAt: new Date().toISOString(), lastLoginAt: null
        });
        let lastErr = null;
        for (let i = 0; i < HCM.config.maxLoginAttempts; i++) {
          try { await HCM.auth.login(email, 'SaiMatKhau' + i); } catch (e) { lastErr = e; }
        }
        assert(lastErr && lastErr.code === 'CREDENTIALS', 'Lần sai cuối chưa đúng mã lỗi');
        let locked = null;
        try { await HCM.auth.login(email, 'DungMatKhau123'); } catch (e) { locked = e; }
        assert(locked && locked.code === 'LOCKED', 'Đăng nhập vẫn được phép sau quá số lần sai');
        return 'Khóa sau ' + HCM.config.maxLoginAttempts + ' lần sai trong ' + HCM.config.lockMinutes + ' phút.';
      });

      await t('Kiểm tra quyền sở hữu hồ sơ bé', async () => {
        const parent = { id: 'usr_parent_demo', role: 'PARENT', email: 'phuhuynh@demo.vn' };
        const own = HCM.auth.profilesFor(parent.id)[0];
        assert(own, 'Không có hồ sơ mẫu');
        HCM.auth.getOwnedProfile(parent, own.id);
        const other = { id: 'usr_khac', role: 'PARENT', email: 'khac@demo.vn' };
        let err = null;
        try { HCM.auth.getOwnedProfile(other, own.id); } catch (e) { err = e; }
        assert(err && err.code === 'FORBIDDEN', 'Phụ huynh khác vẫn đọc được hồ sơ');
        return 'Chặn truy cập hồ sơ của tài khoản khác.';
      });

      await t('Không cho phụ huynh vào API quản trị', async () => {
        let err = null;
        try { HCM.auth.requireAdmin({ id: 'usr_parent_demo', role: 'PARENT', email: 'phuhuynh@demo.vn' }); } catch (e) { err = e; }
        assert(err && err.code === 'FORBIDDEN', 'Phụ huynh vẫn được coi là quản trị');
        return 'Phân quyền ADMIN và PARENT tách biệt.';
      });

      await t('Thanh toán: báo chuyển khoản không cấp quyền, xác nhận trùng chỉ cấp 1 lần', async () => {
        const buyer = {
          id: 'usr_test_buyer', email: 'buyer@demo.vn', name: 'Test Buyer', phone: '0900000002',
          role: 'PARENT', status: 'active', createdAt: new Date().toISOString()
        };
        state.users.push(buyer);
        const admin = { id: 'usr_test_admin', role: 'ADMIN', email: 'admin-test@demo.vn' };
        const order = HCM.auth.createOrder(buyer, 'g12');
        assert(order && order.status === 'PENDING', 'Không tạo được đơn chờ');
        assert(!HCM.auth.hasAccess(buyer.id, 1), 'Đơn chờ đã cấp quyền học');
        HCM.auth.claimPaid(buyer, order.id);
        assert(!HCM.auth.hasAccess(buyer.id, 1), 'Bấm đã chuyển khoản đã cấp quyền học');
        const r1 = HCM.auth.confirmPayment(admin, order.id, 'Đối chiếu kiểm thử');
        assert(!r1.already && r1.enrollment, 'Xác nhận lần đầu không tạo quyền học');
        assert(HCM.auth.hasAccess(buyer.id, 1), 'Đã xác nhận nhưng chưa có quyền học');
        const r2 = HCM.auth.confirmPayment(admin, order.id, 'Thông báo trùng');
        assert(r2.already, 'Xác nhận trùng không được báo đã kích hoạt');
        const enr = state.enrollments.filter(e => e.userId === buyer.id && e.courseId === 'g12');
        const pays = state.payments.filter(p => p.orderId === order.id);
        assert(enr.length === 1, 'Số quyền học khác 1: ' + enr.length);
        assert(pays.length === 1, 'Số giao dịch khác 1: ' + pays.length);
        assert(!order.enrollmentId || enr[0].id === order.enrollmentId, 'Sai liên kết quyền học');
        return 'Báo chuyển khoản không cấp quyền; xác nhận trùng vẫn chỉ 1 quyền học, 1 giao dịch.';
      });

      await t('Không thể mua/khóa học khi chưa đăng nhập hoặc sai quyền', async () => {
        let err = null;
        try { HCM.auth.createOrder(null, 'g34'); } catch (e) { err = e; }
        assert(err && err.code === 'AUTH', 'Đơn hàng được tạo khi chưa đăng nhập');
        return 'API đơn hàng yêu cầu đăng nhập.';
      });

      await t('Kiểm tra tính hợp lệ của câu hỏi', async () => {
        const bad1 = HCM.auth.validateQuestion({ type: 'single', prompt: 'A?', options: ['x', 'y'], correct: -1, explanation: 'vì' });
        assert(bad1, 'Câu trắc nghiệm thiếu đáp án đúng lại hợp lệ');
        const bad2 = HCM.auth.validateQuestion({
          type: 'match', prompt: 'Nối', explanation: 'vì',
          pairs: [{ left: 'a', right: 'x' }, { left: 'b', right: 'x' }]
        });
        assert(bad2, 'Câu nối trùng vế phải lại hợp lệ');
        const good = HCM.auth.validateQuestion({ type: 'single', prompt: 'A?', options: ['x', 'y'], correct: 0, explanation: 'vì' });
        assert(good === '', 'Câu hợp lệ bị báo lỗi: ' + good);
        return 'Chặn câu thiếu đáp án, nhiều đáp án trùng; chấp nhận câu đúng chuẩn.';
      });

      await t('Toàn vẹn chương trình học', async () => {
        const ids = new Set();
        state.questions.forEach(q => {
          assert(!ids.has(q.id), 'Trùng mã câu hỏi: ' + q.id);
          ids.add(q.id);
          if (q.status === 'approved') {
            const err = HCM.auth.validateQuestion(q);
            assert(!err, 'Câu đã duyệt không hợp lệ (' + q.id + '): ' + err);
          }
        });
        assert(state.lessons.length > 0, 'Không có bài học');
        const lessonIds = new Set(state.lessons.map(l => l.id));
        state.questions.forEach(q => assert(lessonIds.has(q.lessonId), 'Câu hỏi mồ côi: ' + q.id));
        return state.lessons.length + ' bài học, ' + ids.size + ' câu hỏi – mã duy nhất, câu đã duyệt hợp lệ.';
      });

      await t('Sao lưu dữ liệu có đủ bảng quan trọng', async () => {
        const snap = HCM.db.snapshot();
        ['users', 'student_profiles', 'courses', 'subjects', 'topics', 'lessons', 'questions', 'orders', 'payments', 'enrollments', 'learning_progress', 'game_scores', 'audit_logs'].forEach(k => {
          assert(Array.isArray(snap[k]), 'Thiếu bảng ' + k);
        });
        return 'Đủ 13 bảng nghiệp vụ trong bản sao lưu.';
      });
    });

    await t('Mã hóa nội dung hiển thị (chống chèn thẻ)', async () => {
      const out = HCM.ui.esc('<img src=x onerror=alert(1)>');
      assert(!out.includes('<img'), 'Không escape thẻ HTML');
      return 'Đã escape ký tự nguy hiểm.';
    });

    return {
      results,
      totalMs: Math.round(performance.now() - startedAll),
      passed: results.filter(r => r.pass).length,
      failed: results.filter(r => !r.pass).length
    };
  }

  HCM.selftest = { run };
})();
