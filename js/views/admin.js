/* Khu vực quản trị: tổng quan, người dùng, nội dung, câu hỏi, trò chơi, đơn hàng, cấu hình */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const cfg = HCM.config;

  const TABS = [
    { id: 'dashboard', label: 'Tổng quan', icon: '📊' },
    { id: 'don-hang', label: 'Đơn hàng', icon: '🧾' },
    { id: 'nguoi-dung', label: 'Người dùng', icon: '👨‍👩‍👧' },
    { id: 'noi-dung', label: 'Nội dung học', icon: '📚' },
    { id: 'cau-hoi', label: 'Câu hỏi', icon: '❓' },
    { id: 'tro-choi', label: 'Trò chơi', icon: '🎮' },
    { id: 'cai-dat', label: 'Cấu hình & sao lưu', icon: '⚙️' }
  ];

  const TYPE_LABEL = {
    single: 'Trắc nghiệm', truefalse: 'Đúng / Sai', fill: 'Điền đáp án',
    match: 'Nối cặp', order: 'Sắp xếp'
  };

  function db() { return HCM.db.get(); }
  function adminUser() { return HCM.auth.currentUser(); }
  function tabUrl(id) { return '#/quan-tri' + (id === 'dashboard' ? '' : '/' + id); }

  function opts(list, value) {
    return list.map(o => '<option value="' + ui.esc(o.value) + '"' + (String(o.value) === String(value) ? ' selected' : '') + '>' + ui.esc(o.text) + '</option>').join('');
  }
  function gradeOpts(value) { return opts(cfg.grades.map(g => ({ value: g.grade, text: g.name })), value); }
  function subjectOpts(value) { return opts(cfg.subjects.map(s => ({ value: s.id, text: s.name })), value); }
  function semesterOpts(value) { return opts([{ value: 1, text: 'Học kỳ 1' }, { value: 2, text: 'Học kỳ 2' }], value); }

  function shell(active, ctx, inner) {
    const pendingCount = db().orders.filter(o => o.status === 'PENDING').length;
    const approveActive = ctx && ctx.query && ctx.query.status === 'PENDING';
    const links = TABS.map(t =>
      '<a class="admin-link' + (t.id === active && !approveActive ? ' active' : '') + '" href="' + tabUrl(t.id) + '"><span class="ico">' + t.icon + '</span>' + t.label + '</a>'
    ).join('');
    const approveLink = '<a class="admin-link' + (approveActive ? ' active' : '') + '" href="#/quan-tri/don-hang?status=PENDING"><span class="ico">✅</span>Duyệt thanh toán' +
      (pendingCount ? '<span class="badge badge-gold" style="margin-left:auto">' + pendingCount + '</span>' : '') + '</a>';
    return '<div class="page page-tight"><div class="container"><div class="admin-shell">' +
      '<aside class="admin-side"><div class="admin-brand"><span style="font-size:22px">🍄</span><div><b>Quản trị</b><div class="row-sub">' + ui.esc(adminUser().email) + '</div></div></div>' +
      '<nav class="admin-nav">' + links + approveLink + '</nav>' +
      '<div style="border-top:1px solid var(--line);margin-top:8px;padding:10px 10px 4px">' +
      '<a class="admin-link" href="#/app"><span class="ico">🏠</span>Trang phụ huynh</a>' +
      '<button class="admin-link" data-act="logout"><span class="ico">🚪</span>Đăng xuất</button>' +
      '</div></aside><main class="admin-main">' + inner + '</main></div></div></div>';
  }

  function head(title, sub, actions) {
    return '<div class="admin-head"><div><h1>' + ui.esc(title) + '</h1><p>' + ui.esc(sub || '') + '</p></div>' +
      (actions ? '<div class="flex flex-wrap gap1">' + actions + '</div>' : '') + '</div>';
  }

  /* ---------------- tổng quan ---------------- */
  function kpi(label, value, delta) {
    return '<div class="kpi"><div class="label">' + label + '</div><div class="num">' + value + '</div>' + (delta ? '<div class="delta">' + delta + '</div>' : '') + '</div>';
  }

  function dashboardRender(ctx) {
    const d = db();
    const parents = d.users.filter(u => u.role === 'PARENT');
    const pending = d.orders.filter(o => o.status === 'PENDING');
    const revenue = d.payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
    const approved = d.questions.filter(q => q.status === 'approved').length;
    const recent = d.orders.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6);
    const audits = d.audit_logs.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 7);
    const openRequests = d.password_reset_requests.filter(r => r.status === 'open');

    const orderRows = recent.map(o => {
      const u = d.users.find(x => x.id === o.userId);
      const c = d.courses.find(x => x.id === o.courseId);
      return '<tr><td><div class="row-title">' + ui.esc(o.code) + '</div><div class="row-sub">' + ui.date(o.createdAt, true) + '</div></td>' +
        '<td class="wrap">' + ui.esc(u ? u.email : '—') + '</td>' +
        '<td>' + ui.esc(c ? c.short : '—') + '</td>' +
        '<td>' + ui.money(o.amount) + '</td>' +
        '<td>' + ui.orderBadge(o.status) + '</td></tr>';
    }).join('');

    const auditHtml = audits.map(a =>
      '<div class="audit-item"><div class="when">' + ui.date(a.createdAt, true) + '</div><div><b>' + ui.esc(a.action) + '</b><div class="row-sub">' + ui.esc(a.detail || '') + '</div></div></div>'
    ).join('');

    const body =
      '<div class="kpis">' +
      kpi('💳 Doanh thu đã xác nhận', ui.money(revenue), d.payments.length + ' giao dịch') +
      kpi('⏳ Đơn chờ duyệt', pending.length, pending.length ? 'Cần đối chiếu và bấm Duyệt' : 'Không có đơn chờ') +
      kpi('👨‍👩‍👧 Phụ huynh / Hồ sơ', parents.length + ' / ' + d.student_profiles.length, d.enrollments.length + ' quyền học đang mở') +
      kpi('✅ Câu hỏi đã duyệt', approved + ' / ' + d.questions.length, d.lessons.length + ' bài học') +
      '</div>' +
      (openRequests.length ? '<div class="alert alert-warn">🔑 Có <b>' + openRequests.length + '</b> yêu cầu đặt lại mật khẩu chưa xử lý. <a href="' + tabUrl('nguoi-dung') + '"><b>Xem ngay</b></a></div>' : '') +
      '<div class="panel"><div class="panel-head"><h2>Đơn hàng gần đây</h2><a class="btn btn-ghost btn-sm" href="' + tabUrl('don-hang') + '">Xem tất cả</a></div>' +
      (recent.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Mã đơn</th><th>Phụ huynh</th><th>Khóa</th><th>Số tiền</th><th>Trạng thái</th></tr></thead><tbody>' + orderRows + '</tbody></table></div>'
        : '<div class="table-empty">Chưa có đơn hàng.</div>') + '</div>' +
      '<div class="panel"><div class="panel-head"><h2>Nhật ký quản trị</h2></div>' +
      (auditHtml || '<div class="table-empty">Chưa có thao tác nào.</div>') + '</div>';

    return shell('dashboard', ctx, head('Tổng quan hệ thống', 'Theo dõi hoạt động và xử lý đơn hàng mới nhất.', '') + body);
  }

  /* ---------------- người dùng ---------------- */
  function usersRender(ctx) {
    const d = db();
    const requests = d.password_reset_requests.filter(r => r.status === 'open');
    const requestHtml = requests.length ? '<div class="panel"><div class="panel-head"><h2>Yêu cầu đặt lại mật khẩu</h2><p>Xác minh phụ huynh qua kênh liên hệ trước khi đặt lại.</p></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Email</th><th>Ghi chú</th><th>Thời gian</th><th>Tài khoản</th><th></th></tr></thead><tbody>' +
      requests.map(r => {
        const u = d.users.find(x => x.email === r.email || x.phone === r.email);
        return '<tr><td>' + ui.esc(r.email) + '</td><td class="wrap">' + ui.esc(r.note || '—') + '</td>' +
          '<td>' + ui.date(r.createdAt, true) + '</td>' +
          '<td>' + (u ? (u.status === 'locked' ? ui.badge('Đang khóa', 'badge-red') : ui.badge('Hoạt động', 'badge-green')) : ui.badge('Không tồn tại', 'badge-gray')) + '</td>' +
          '<td class="actions">' +
          (u ? '<button class="btn btn-primary btn-xs" data-act="reset-user" data-id="' + u.id + '" data-req="' + r.id + '">Đặt lại mật khẩu</button>' : '') +
          '<button class="btn btn-ghost btn-xs" data-act="resolve-reset" data-id="' + r.id + '">Đã xử lý</button>' +
          '</td></tr>';
      }).join('') + '</tbody></table></div></div>' : '';

    const rows = d.users.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(u => {
      const kids = d.student_profiles.filter(p => p.parentId === u.id).length;
      const search = (u.email + ' ' + u.name + ' ' + (u.phone || '')).toLowerCase();
      return '<tr data-user-row data-text="' + ui.esc(search) + '"><td><div class="row-title">' + ui.esc(u.name) + '</div><div class="row-sub">' + ui.esc(u.email || u.phone) + '</div></td>' +
        '<td>' + ui.roleBadge(u.role) + '</td>' +
        '<td>' + (u.status === 'locked' ? ui.badge('Đang khóa', 'badge-red') : ui.badge('Hoạt động', 'badge-green')) + '</td>' +
        '<td>' + kids + '</td>' +
        '<td>' + ui.date(u.createdAt) + '<div class="row-sub">Đăng nhập: ' + (u.lastLoginAt ? ui.date(u.lastLoginAt, true) : 'chưa') + '</div></td>' +
        '<td class="actions">' +
        (u.role === 'ADMIN' ? '<span class="row-sub">Tài khoản quản trị</span>' :
          '<button class="btn btn-ghost btn-xs" data-act="toggle-user" data-id="' + u.id + '">' + (u.status === 'locked' ? '🔓 Mở khóa' : '🔒 Khóa') + '</button>') +
        '<button class="btn btn-ghost btn-xs" data-act="reset-user" data-id="' + u.id + '">🔑 Mật khẩu</button>' +
        '</td></tr>';
    }).join('');

    const body = requestHtml +
      '<div class="panel"><div class="panel-head"><h2>Danh sách tài khoản</h2><p>' + d.users.length + ' tài khoản</p></div>' +
      '<div class="filters"><div class="field"><label for="user-search">Tìm kiếm</label><input class="input wide" id="user-search" type="search" placeholder="Tên, email hoặc số điện thoại…"></div></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Tài khoản</th><th>Vai trò</th><th>Trạng thái</th><th>Hồ sơ bé</th><th>Ngày tạo</th><th>Thao tác</th></tr></thead><tbody id="user-rows">' +
      (rows || '<tr><td colspan="6" class="table-empty">Chưa có người dùng.</td></tr>') + '</tbody></table></div></div>';

    return shell('nguoi-dung', ctx, head('Người dùng', 'Phụ huynh tự đăng ký; quản trị viên chỉ hỗ trợ khóa/mở khóa và đặt lại mật khẩu.', '') + body);
  }

  function openResetUser(target, reqId) {
    const body = '<p class="muted" style="margin-top:0">Đặt mật khẩu tạm cho <b>' + ui.esc(target.email || target.phone) + '</b>. Hãy gửi mật khẩu mới cho phụ huynh qua kênh liên hệ đã xác minh và nhắc họ đổi lại sau khi đăng nhập.</p>' +
      ui.field('Mật khẩu mới', 'newPassword', { type: 'password', required: true, autocomplete: 'new-password', hint: 'Tối thiểu 8 ký tự, gồm chữ và số.' }) +
      ui.field('Nhập lại mật khẩu mới', 'newPassword2', { type: 'password', required: true, autocomplete: 'new-password' });

    formModal({
      title: 'Đặt lại mật khẩu', sub: 'Thao tác được ghi nhật ký quản trị.', body,
      saveText: 'Đặt lại mật khẩu',
      saveBusy: 'Đang cập nhật…',
      onSubmit: async form => {
        const p1 = form.querySelector('[name="newPassword"]');
        const p2 = form.querySelector('[name="newPassword2"]');
        if (p1.value !== p2.value) throw new HCM.auth.AuthError('Mật khẩu nhập lại chưa khớp.', 'VALIDATION');
        await HCM.auth.adminResetPassword(adminUser(), target.id, p1.value);
        if (reqId) {
          try { HCM.auth.adminResolveResetRequest(adminUser(), reqId); } catch (e) { /* ignore */ }
        }
        ui.toast('Đã đặt lại mật khẩu cho ' + (target.email || target.phone), 'ok');
        refresh();
      }
    });
  }

  /* ---------------- nội dung học ---------------- */
  function lessonsOf(topicId) {
    return db().lessons.filter(l => l.topicId === topicId).sort((a, b) => a.order - b.order);
  }

  function contentRender(ctx) {
    const d = db();
    const topics = d.topics.slice().sort((a, b) =>
      a.grade - b.grade || (a.subjectId === b.subjectId ? a.semester - b.semester : (a.subjectId === 'toan' ? -1 : 1)) || a.order - b.order);

    const cards = topics.map(t => {
      const g = ui.gradeInfo(t.grade);
      const s = ui.subjectInfo(t.subjectId);
      const lessons = lessonsOf(t.id);
      const lessonRows = lessons.map(l => {
        const qs = d.questions.filter(q => q.lessonId === l.id);
        return '<tr><td><div class="row-title">' + ui.esc(l.title) + '</div><div class="row-sub">' + ui.esc(l.summary || '') + '</div></td>' +
          '<td>' + qs.filter(q => q.status === 'approved').length + ' / ' + qs.length + '</td>' +
          '<td class="actions">' +
          '<button class="btn btn-ghost btn-xs" data-act="edit-lesson" data-id="' + l.id + '">✏️ Sửa</button>' +
          '<button class="btn btn-ghost btn-xs" data-act="del-lesson" data-id="' + l.id + '">🗑️</button>' +
          '</td></tr>';
      }).join('');

      return '<div class="panel" data-topic-card data-grade="' + t.grade + '" data-subject="' + t.subjectId + '" data-text="' + ui.esc((t.title + ' ' + lessons.map(l => l.title).join(' ')).toLowerCase()) + '">' +
        '<div class="panel-head"><div><h3>' + ui.esc(t.icon || '📘') + ' ' + ui.esc(t.title) + '</h3>' +
        '<p>' + g.emoji + ' ' + g.name + ' • ' + s.emoji + ' ' + s.name + ' • Học kỳ ' + t.semester + ' • ' + lessons.length + ' bài</p></div>' +
        '<div class="flex gap1 flex-wrap">' +
        '<button class="btn btn-primary btn-xs" data-act="add-lesson" data-id="' + t.id + '">➕ Bài học</button>' +
        '<button class="btn btn-ghost btn-xs" data-act="edit-topic" data-id="' + t.id + '">✏️ Sửa chủ đề</button>' +
        '<button class="btn btn-ghost btn-xs" data-act="del-topic" data-id="' + t.id + '">🗑️</button>' +
        '</div></div>' +
        (lessons.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Bài học</th><th>Câu đã duyệt</th><th></th></tr></thead><tbody>' + lessonRows + '</tbody></table></div>'
          : '<div class="table-empty">Chủ đề chưa có bài học. Hãy thêm bài đầu tiên.</div>') +
        '</div>';
    }).join('');

    const body =
      '<div class="filters">' +
      '<div class="field"><label for="content-grade">Lớp</label><select class="input" id="content-grade"><option value="">Tất cả lớp</option>' + gradeOpts('') + '</select></div>' +
      '<div class="field"><label for="content-subject">Môn</label><select class="input" id="content-subject"><option value="">Tất cả môn</option>' + subjectOpts('') + '</select></div>' +
      '<div class="field"><label for="content-search">Tìm chủ đề / bài</label><input class="input wide" id="content-search" type="search" placeholder="Nhập từ khóa…"></div>' +
      '</div>' +
      '<div id="content-list">' + (cards || ui.emptyState({ emoji: '📚', title: 'Chưa có chủ đề', text: 'Bấm “Thêm chủ đề” để bắt đầu.' })) + '</div>' +
      '<div class="table-empty hidden" id="content-none">Không tìm thấy chủ đề phù hợp bộ lọc.</div>';

    return shell('noi-dung', ctx, head('Nội dung học', 'Quản lý chủ đề, bài học Toán và Tiếng Việt từ tiền tiểu học đến lớp 4.', '<button class="btn btn-primary" data-act="add-topic">➕ Thêm chủ đề</button>') + body);
  }

  function openTopicModal(topic) {
    const t = topic || {};
    const body =
      '<div class="grid-2">' +
      ui.field('Lớp', 'grade', { type: 'select', required: true, options: gradeOpts(t.grade || 1) }) +
      ui.field('Môn học', 'subjectId', { type: 'select', required: true, options: subjectOpts(t.subjectId || 'toan') }) +
      '</div>' +
      '<div class="grid-2">' +
      ui.field('Học kỳ', 'semester', { type: 'select', required: true, options: semesterOpts(t.semester || 1) }) +
      ui.field('Biểu tượng', 'icon', { value: t.icon || '📘', hint: 'Một emoji, ví dụ 📘 ➕ 🔤' }) +
      '</div>' +
      ui.field('Tên chủ đề', 'title', { value: t.title || '', required: true, placeholder: 'Ví dụ: Cộng trong phạm vi 10' }) +
      ui.field('Mô tả ngắn', 'description', { type: 'textarea', value: t.description || '', placeholder: 'Giới thiệu ngắn cho phụ huynh và bé.' });

    formModal({
      title: topic ? 'Sửa chủ đề' : 'Thêm chủ đề', sub: 'Chủ đề hiển thị theo lớp, môn và học kỳ.', body,
      saveText: topic ? 'Lưu thay đổi' : 'Tạo chủ đề',
      onSubmit: async form => {
        const data = {
          id: t.id,
          grade: form.querySelector('[name="grade"]').value,
          subjectId: form.querySelector('[name="subjectId"]').value,
          semester: form.querySelector('[name="semester"]').value,
          icon: form.querySelector('[name="icon"]').value,
          title: form.querySelector('[name="title"]').value,
          description: form.querySelector('[name="description"]').value
        };
        HCM.auth.adminUpsertTopic(adminUser(), data);
        ui.toast(topic ? 'Đã cập nhật chủ đề.' : 'Đã tạo chủ đề mới.', 'ok');
        refresh();
      }
    });
  }

  function openLessonModal(topicId, lesson) {
    const l = lesson || {};
    const topic = db().topics.find(t => t.id === (lesson ? lesson.topicId : topicId));
    if (!topic) { ui.toast('Chủ đề không tồn tại.', 'err'); return; }
    const plain = (l.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n\n');
    const rich = (l.content || []).some(b => b.type !== 'text');

    const body =
      '<p class="muted" style="margin-top:0">Chủ đề: <b>' + ui.esc(topic.title) + '</b> • ' + ui.esc(ui.gradeLabel(topic.grade)) + ' • ' + ui.esc(ui.subjectInfo(topic.subjectId).name) + '</p>' +
      ui.field('Tên bài học', 'title', { value: l.title || '', required: true }) +
      ui.field('Tóm tắt', 'summary', { value: l.summary || '', placeholder: 'Một câu mô tả bài học' }) +
      ui.field('Nội dung (mỗi đoạn cách nhau một dòng trống)', 'content', {
        type: 'textarea', value: plain,
        hint: rich ? 'Bài này có khối nội dung đặc biệt (ví dụ, mẹo). Nội dung sẽ chỉ bị thay thế khi bạn chọn ô bên dưới.' : 'Hỗ trợ nhiều đoạn văn.'
      }) +
      (lesson ? '<label class="checkline"><input type="checkbox" name="replaceContent"> Thay thế toàn bộ nội dung hiện có bằng nội dung trong ô trên</label>' : '');

    formModal({
      title: lesson ? 'Sửa bài học' : 'Thêm bài học', wide: true, body,
      saveText: lesson ? 'Lưu thay đổi' : 'Tạo bài học',
      onSubmit: async form => {
        const data = {
          id: l.id,
          topicId: topic.id,
          title: form.querySelector('[name="title"]').value,
          summary: form.querySelector('[name="summary"]').value
        };
        const replace = !lesson || (form.querySelector('[name="replaceContent"]') && form.querySelector('[name="replaceContent"]').checked);
        if (replace) data.content = form.querySelector('[name="content"]').value;
        HCM.auth.adminUpsertLesson(adminUser(), data);
        ui.toast(lesson ? 'Đã cập nhật bài học.' : 'Đã tạo bài học mới.', 'ok');
        refresh();
      }
    });
  }

  /* ---------------- câu hỏi ---------------- */
  function lessonsSorted() {
    return db().lessons.slice().sort((a, b) =>
      a.grade - b.grade || (a.subjectId === b.subjectId ? 0 : (a.subjectId === 'toan' ? -1 : 1)) || a.order - b.order);
  }

  function lessonOptions(value) {
    const groups = {};
    lessonsSorted().forEach(l => {
      const key = ui.gradeLabel(l.grade) + ' • ' + ui.subjectInfo(l.subjectId).name;
      (groups[key] = groups[key] || []).push(l);
    });
    return Object.keys(groups).map(k =>
      '<optgroup label="' + ui.esc(k) + '">' + groups[k].map(l =>
        '<option value="' + l.id + '"' + (l.id === value ? ' selected' : '') + '>' + ui.esc(l.title) + '</option>'
      ).join('') + '</optgroup>'
    ).join('');
  }

  function questionsRender(ctx) {
    const d = db();
    const list = d.questions.slice().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    const rows = list.map(q => {
      const lesson = d.lessons.find(l => l.id === q.lessonId);
      const search = (q.prompt + ' ' + (lesson ? lesson.title : '')).toLowerCase();
      return '<tr data-q-row data-grade="' + q.grade + '" data-subject="' + q.subjectId + '" data-status="' + q.status + '" data-text="' + ui.esc(search) + '">' +
        '<td class="wrap"><div class="row-title">' + ui.esc(ui.truncate(q.prompt, 110)) + '</div>' +
        '<div class="row-sub">' + ui.esc(TYPE_LABEL[q.type] || q.type) + (q.hint ? ' • có gợi ý' : '') + '</div></td>' +
        '<td class="wrap"><div class="row-sub">' + ui.esc(lesson ? lesson.title : '—') + '</div>' +
        '<div class="row-sub">' + ui.esc(ui.gradeLabel(q.grade)) + ' • ' + ui.esc(ui.subjectInfo(q.subjectId).name) + ' • HK' + q.semester + '</div></td>' +
        '<td>' + ui.questionBadge(q.status) + '</td>' +
        '<td><div class="row-sub">v' + (q.version || 1) + ' • ' + ui.esc(q.model || '—') + '</div><div class="row-sub">' + ui.date(q.createdAt) + '</div></td>' +
        '<td class="actions">' +
        '<button class="btn btn-ghost btn-xs" data-act="edit-question" data-id="' + q.id + '">✏️</button>' +
        (q.status !== 'approved' ? '<button class="btn btn-soft btn-xs" data-act="approve-q" data-id="' + q.id + '">✅ Duyệt</button>' : '') +
        (q.status !== 'rejected' ? '<button class="btn btn-ghost btn-xs" data-act="reject-q" data-id="' + q.id + '">⛔</button>' : '') +
        '<button class="btn btn-ghost btn-xs" data-act="del-q" data-id="' + q.id + '">🗑️</button>' +
        '</td></tr>';
    }).join('');

    const body =
      '<div class="alert alert-info">Câu hỏi chỉ hiển thị cho bé khi ở trạng thái <b>Đã duyệt</b>. Sửa câu đã duyệt sẽ tăng phiên bản và ghi nhật ký; câu gửi duyệt được kiểm tra đáp án trước khi phát hành.</div>' +
      '<div class="filters">' +
      '<div class="field"><label for="f-q-grade">Lớp</label><select class="input" id="f-q-grade"><option value="">Tất cả</option>' + gradeOpts('') + '</select></div>' +
      '<div class="field"><label for="f-q-subject">Môn</label><select class="input" id="f-q-subject"><option value="">Tất cả</option>' + subjectOpts('') + '</select></div>' +
      '<div class="field"><label for="f-q-status">Trạng thái</label><select class="input" id="f-q-status"><option value="">Tất cả</option>' +
      '<option value="approved">Đã duyệt</option><option value="draft">Nháp</option><option value="rejected">Từ chối</option></select></div>' +
      '<div class="field"><label for="f-q-search">Tìm câu hỏi</label><input class="input wide" id="f-q-search" type="search" placeholder="Nội dung câu hỏi hoặc tên bài…"></div>' +
      '</div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Câu hỏi</th><th>Bài học</th><th>Trạng thái</th><th>Phiên bản</th><th>Thao tác</th></tr></thead><tbody id="q-rows">' +
      (rows || '<tr><td colspan="5" class="table-empty">Chưa có câu hỏi.</td></tr>') + '</tbody></table></div>' +
      '<div class="table-empty hidden" id="q-none">Không có câu hỏi phù hợp bộ lọc.</div>';

    const actions = '<button class="btn btn-soft" data-act="gen-questions">🤖 Tạo câu nháp (Toán)</button>' +
      '<button class="btn btn-primary" data-act="new-question">➕ Câu hỏi mới</button>';

    return shell('cau-hoi', ctx, head('Ngân hàng câu hỏi', 'Duyệt, chỉnh sửa và bổ sung câu hỏi tương tác cho từng bài.', actions) + body);
  }

  function openQuestionModal(q) {
    const data = q || {};
    const selectedLesson = data.lessonId || (db().lessons[0] && db().lessons[0].id);
    const type = data.type || 'single';

    const single = ui.field('Các lựa chọn (mỗi dòng một lựa chọn)', 'options', {
      type: 'textarea', value: (data.options || []).join('\n'), placeholder: 'Một đáp án mỗi dòng'
    }) + ui.field('Đáp án đúng (số thứ tự, bắt đầu từ 1)', 'correct', {
      type: 'number', min: 1, max: 8, value: data.correct != null ? data.correct + 1 : 1
    });
    const tf = ui.field('Đáp án', 'answer', {
      type: 'select', options: opts([{ value: 'true', text: 'Đúng' }, { value: 'false', text: 'Sai' }], data.answer === false ? 'false' : 'true')
    });
    const fill = ui.field('Các đáp án được chấp nhận (cách nhau bởi dấu |)', 'answers', {
      value: (data.answers || []).join(' | '), placeholder: 'Ví dụ: 7 | bảy'
    });
    const match = ui.field('Các cặp nối (mỗi dòng: vế trái | vế phải)', 'pairs', {
      type: 'textarea', value: (data.pairs || []).map(p => p.left + ' | ' + p.right).join('\n'), placeholder: 'con mèo | 🐱'
    });
    const order = ui.field('Các mục theo thứ tự đúng (mỗi dòng một mục)', 'items', {
      type: 'textarea', value: (data.items || []).join('\n')
    });

    const body =
      ui.field('Bài học', 'lessonId', { type: 'select', required: true, options: lessonOptions(selectedLesson) }) +
      '<div class="grid-2">' +
      ui.field('Loại câu hỏi', 'type', {
        type: 'select', required: true,
        options: opts(Object.keys(TYPE_LABEL).map(k => ({ value: k, text: TYPE_LABEL[k] })), type)
      }) +
      ui.field('Trạng thái khi lưu', 'status', {
        type: 'select',
        options: opts([{ value: 'draft', text: 'Nháp (chưa hiển thị)' }, { value: 'approved', text: 'Đã duyệt (hiển thị cho bé)' }], data.status === 'approved' ? 'approved' : 'draft')
      }) +
      '</div>' +
      ui.field('Nội dung câu hỏi', 'prompt', { type: 'textarea', value: data.prompt || '', required: true }) +
      '<div data-qtype="single">' + single + '</div>' +
      '<div data-qtype="truefalse">' + tf + '</div>' +
      '<div data-qtype="fill">' + fill + '</div>' +
      '<div data-qtype="match">' + match + '</div>' +
      '<div data-qtype="order">' + order + '</div>' +
      ui.field('Gợi ý (không bắt buộc)', 'hint', { value: data.hint || '' }) +
      ui.field('Lời giải thích đáp án', 'explanation', { type: 'textarea', value: data.explanation || '', required: true, hint: 'Bắt buộc – giúp bé hiểu vì sao đúng/sai.' });

    formModal({
      title: q ? 'Sửa câu hỏi' : 'Tạo câu hỏi', sub: 'Câu hỏi phải có đúng một đáp án đúng và lời giải thích.', wide: true, body,
      saveText: q ? 'Lưu câu hỏi' : 'Tạo câu hỏi',
      onMount: (modal, close) => {
        const form = modal.querySelector('#modal-form');
        const typeSel = form.querySelector('[name="type"]');
        function sync() {
          modal.querySelectorAll('[data-qtype]').forEach(el => el.classList.toggle('hidden', el.dataset.qtype !== typeSel.value));
        }
        typeSel.addEventListener('change', sync);
        sync();
      },
      onSubmit: async form => {
        const payload = {
          id: data.id,
          lessonId: form.querySelector('[name="lessonId"]').value,
          type: form.querySelector('[name="type"]').value,
          prompt: form.querySelector('[name="prompt"]').value,
          hint: form.querySelector('[name="hint"]').value,
          explanation: form.querySelector('[name="explanation"]').value,
          status: form.querySelector('[name="status"]').value
        };
        if (payload.type === 'single') {
          payload.options = form.querySelector('[name="options"]').value;
          payload.correct = Number(form.querySelector('[name="correct"]').value) - 1;
        } else if (payload.type === 'truefalse') {
          payload.answer = form.querySelector('[name="answer"]').value === 'true';
        } else if (payload.type === 'fill') {
          payload.answers = form.querySelector('[name="answers"]').value;
        } else if (payload.type === 'match') {
          payload.pairs = form.querySelector('[name="pairs"]').value;
        } else if (payload.type === 'order') {
          payload.items = form.querySelector('[name="items"]').value;
        }
        HCM.auth.adminUpsertQuestion(adminUser(), payload);
        ui.toast(q ? 'Đã lưu câu hỏi (phiên bản mới).' : 'Đã tạo câu hỏi.', 'ok');
        refresh();
      }
    });
  }

  function openGenerator() {
    const mathLessons = lessonsSorted().filter(l => l.subjectId === 'toan');
    const body = '<p class="muted" style="margin-top:0">Trình tạo nhanh sinh câu hỏi điền số theo lớp của bài Toán đã chọn. Tất cả câu mới ở trạng thái <b>Nháp</b> để quản trị viên duyệt.</p>' +
      ui.field('Bài Toán', 'lessonId', {
        type: 'select', required: true,
        options: mathLessons.map(l => '<option value="' + l.id + '">' + ui.esc(ui.gradeLabel(l.grade)) + ' • ' + ui.esc(l.title) + '</option>').join('')
      }) +
      ui.field('Số câu cần tạo (1–10)', 'count', { type: 'number', min: 1, max: 10, value: 3 });

    formModal({
      title: 'Tạo câu hỏi nháp', sub: 'Kiểm tra lại nội dung trước khi duyệt.', body,
      saveText: 'Tạo câu hỏi',
      onSubmit: async form => {
        const created = HCM.auth.generateQuestions(adminUser(), form.querySelector('[name="lessonId"]').value, form.querySelector('[name="count"]').value);
        if (!created.length) throw new Error('Không tạo được câu mới (có thể trùng câu đã có). Hãy thử bài khác.');
        ui.toast('Đã tạo ' + created.length + ' câu nháp. Hãy kiểm tra và duyệt.', 'ok');
        refresh();
      }
    });
  }

  /* ---------------- trò chơi ---------------- */
  function gamesRender(ctx) {
    const d = db();
    const cards = d.games.map(g => {
      const on = g.enabled !== false;
      return '<div class="panel" style="margin-bottom:12px"><div class="flex items-center justify-between gap1 flex-wrap">' +
        '<div class="flex items-center gap1"><img class="game-3d-sm" src="' + ui.gameIconFile(g.id) + '" alt="" width="30" height="30">' +
        '<div><div class="row-title">' + ui.esc(g.name) + '</div><div class="row-sub">' + (on ? 'Đang bật với học viên' : 'Đang tắt') + '</div></div></div>' +
        '<div class="flex items-center gap1">' +
        '<a class="btn btn-soft btn-xs" href="#/choi/admin-preview/' + g.id + '">▶ Chơi thử</a>' +
        '<button class="toggle' + (on ? ' on' : '') + '" data-act="toggle-game" data-id="' + g.id + '" aria-label="' + (on ? 'Tắt' : 'Bật') + ' ' + ui.esc(g.name) + '" aria-pressed="' + on + '"></button>' +
        '<button class="btn btn-ghost btn-xs" data-act="edit-game" data-id="' + g.id + '">✏️ Sửa</button>' +
        '</div></div>' +
        '<p class="row-sub" style="margin:8px 0 0">' + ui.esc(g.desc) + '</p>' +
        '</div>';
    }).join('');

    return shell('tro-choi', ctx, head('Trò chơi ôn tập', 'Bật/tắt, chỉnh mô tả và bấm “Chơi thử” để kiểm tra trò chơi ngay trên trang quản trị.', '') + cards);
  }

  function openGameModal(g) {
    const body =
      '<div class="grid-2">' + ui.field('Tên trò chơi', 'name', { value: g.name, required: true }) +
      ui.field('Biểu tượng', 'emoji', { value: g.emoji }) + '</div>' +
      ui.field('Mô tả ngắn', 'desc', { type: 'textarea', value: g.desc || '' }) +
      ui.field('Cách chơi', 'how', { type: 'textarea', value: g.how || '' });

    formModal({
      title: 'Sửa trò chơi', sub: 'Thay đổi áp dụng ngay cho phụ huynh và học viên.', body,
      saveText: 'Lưu thay đổi',
      onSubmit: async form => {
        HCM.auth.adminSaveGame(adminUser(), g.id, {
          name: form.querySelector('[name="name"]').value,
          emoji: form.querySelector('[name="emoji"]').value,
          desc: form.querySelector('[name="desc"]').value,
          how: form.querySelector('[name="how"]').value
        });
        ui.toast('Đã cập nhật trò chơi.', 'ok');
        refresh();
      }
    });
  }

  /* ---------------- đơn hàng ---------------- */
  function ordersRender(ctx) {
    const d = db();
    const status = ['PENDING', 'PAID', 'CANCELLED'].includes(ctx.query.status) ? ctx.query.status : '';
    const all = d.orders.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const list = status ? all.filter(o => o.status === status) : all;

    const filters = '<div class="tabbar">' +
      [['', 'Tất cả'], ['PENDING', 'Chờ duyệt'], ['PAID', 'Đã kích hoạt'], ['CANCELLED', 'Đã hủy']].map(x =>
        '<a class="btn btn-sm ' + ((status || '') === x[0] ? 'btn-primary' : 'btn-ghost') + '" href="#/quan-tri/don-hang' + (x[0] ? '?status=' + x[0] : '') + '">' + x[1] + '</a>'
      ).join('') + '</div>';

    const rows = list.map(o => {
      const u = d.users.find(x => x.id === o.userId);
      const c = d.courses.find(x => x.id === o.courseId);
      const enr = o.enrollmentId ? d.enrollments.find(e => e.id === o.enrollmentId) : null;
      return '<tr><td><div class="row-title">' + ui.esc(o.code) + '</div><div class="row-sub">' + ui.date(o.createdAt, true) + '</div></td>' +
        '<td class="wrap"><div class="row-title">' + ui.esc(u ? u.name : '—') + '</div><div class="row-sub">' + ui.esc(u ? (u.email || u.phone) : '') + '</div></td>' +
        '<td>' + ui.esc(c ? c.short : '—') + '</td>' +
        '<td>' + ui.money(o.amount) + '</td>' +
        '<td>' + ui.orderBadge(o.status) +
        (o.status === 'PAID' && enr ? '<div class="row-sub">Kích hoạt: ' + ui.date(enr.grantedAt, true) + '</div>' : '') + '</td>' +
        '<td>' + (o.claimedPaidAt
          ? '<span class="badge badge-gold">Đã báo CK' + (o.claimCount > 1 ? ' ×' + o.claimCount : '') + '</span><div class="row-sub">' + ui.date(o.claimedPaidAt, true) + '</div>'
          : '<span class="row-sub">Chưa báo</span>') + '</td>' +
        '<td class="actions">' +
        (o.status === 'PENDING'
          ? '<button class="btn btn-primary btn-xs" data-act="confirm-order" data-id="' + o.id + '">✅ Duyệt</button>' +
            '<button class="btn btn-ghost btn-xs" data-act="cancel-order" data-id="' + o.id + '">Hủy</button>'
          : '<span class="row-sub">' + (o.status === 'PAID' ? 'Đã cấp quyền học' : 'Không thao tác') + '</span>') +
        '</td></tr>';
    }).join('');

    const body = filters +
      '<div class="alert alert-info">Chỉ bấm <b>Duyệt</b> sau khi đã đối chiếu sao kê ngân hàng. Hệ thống chỉ cấp quyền học <b>một lần duy nhất</b> cho mỗi đơn; bấm Duyệt lặp lại không tạo thêm quyền hoặc giao dịch.</div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Mã đơn</th><th>Phụ huynh</th><th>Khóa</th><th>Số tiền</th><th>Trạng thái</th><th>Phụ huynh báo CK</th><th>Thao tác</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="7" class="table-empty">Không có đơn hàng phù hợp.</td></tr>') + '</tbody></table></div>';

    return shell('don-hang', ctx, head('Đơn hàng & thanh toán', 'Đối chiếu chuyển khoản và bấm Duyệt để mở khóa học cho phụ huynh.', '') + body);
  }

  function openConfirmOrder(order) {
    const d = db();
    const u = d.users.find(x => x.id === order.userId);
    const c = d.courses.find(x => x.id === order.courseId);
    const body = '<div class="alert alert-warn">Chỉ bấm Duyệt khi khoản chuyển khoản <b>' + ui.money(order.amount) + '</b> đã thực sự về tài khoản. Thao tác này cấp quyền học trọn đời cho phụ huynh và không thể hoàn tác tự động.</div>' +
      '<div class="card" style="margin-bottom:12px"><div class="row-title">' + ui.esc(order.code) + '</div>' +
      '<div class="row-sub">Phụ huynh: ' + ui.esc(u ? (u.email || u.phone) : '—') + '</div>' +
      '<div class="row-sub">Khóa: ' + ui.esc(c ? c.name : '—') + ' – ' + ui.money(order.amount) + '</div>' +
      (order.claimedPaidAt ? '<div class="row-sub">Phụ huynh đã báo chuyển khoản lúc ' + ui.date(order.claimedPaidAt, true) + '.</div>' : '<div class="row-sub">Phụ huynh chưa bấm “Tôi đã chuyển khoản”.</div>') + '</div>' +
      ui.field('Ghi chú duyệt (không bắt buộc)', 'note', { type: 'textarea', value: 'Đã đối chiếu sao kê ngân hàng' });

    formModal({
      title: 'Duyệt thanh toán', sub: 'Đơn ' + order.code, body,
      saveText: 'Duyệt & cấp quyền',
      onSubmit: async form => {
        const r = HCM.auth.confirmPayment(adminUser(), order.id, form.querySelector('[name="note"]').value);
        if (r.already) ui.toast('Đơn này đã được duyệt trước đó. Không tạo thêm quyền học.', 'info');
        else ui.toast('Đã duyệt đơn và cấp quyền học cho phụ huynh.', 'ok');
        refresh();
      }
    });
  }

  /* ---------------- cấu hình & sao lưu ---------------- */
  function settingsRender(ctx) {
    const d = db();
    const s = d.settings;
    const backup = HCM.db.dailyBackup();
    const audits = d.audit_logs.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 40);

    const priceRows = d.courses.map(c =>
      '<div class="grid-2">' +
      ui.field(c.name + ' – giá (₫)', 'price_' + c.id, { type: 'number', min: 1000, max: 5000000, value: c.price, hint: 'Một lần mua, dùng trọn đời.' }) +
      '</div>'
    ).join('');

    const settingsForm =
      '<form id="settings-form" class="panel" novalidate>' +
      '<div class="panel-head"><h2>Thông tin nhận thanh toán</h2><p>Hiển thị trên trang thanh toán VietQR.</p></div>' +
      '<div class="alert alert-danger hidden" id="settings-error"></div>' +
      '<div class="grid-2">' +
      ui.field('Ngân hàng', 'bankName', { value: s.bankName, required: true }) +
      ui.field('Mã BIN (6 chữ số)', 'bankId', { value: s.bankId, required: true, inputmode: 'numeric' }) +
      '</div>' +
      '<div class="grid-2">' +
      ui.field('Số tài khoản', 'accountNo', { value: s.accountNo, required: true, inputmode: 'numeric' }) +
      ui.field('Tên chủ tài khoản', 'accountName', { value: s.accountName, required: true }) +
      '</div>' +
      '<div class="grid-2">' +
      ui.field('Email hỗ trợ', 'supportEmail', { type: 'email', value: s.supportEmail, required: true }) +
      ui.field('Điện thoại hỗ trợ', 'supportPhone', { value: s.supportPhone }) +
      '</div>' +
      '<label class="checkline"><input type="checkbox" name="demoBank"' + (s.demoBank ? ' checked' : '') + '> Đang dùng thông tin ngân hàng demo (nhắc phụ huynh không chuyển tiền thật)</label>' +
      '<hr style="border:0;border-top:1px dashed var(--line);margin:16px 0">' +
      '<div class="panel-head"><h2>Giá khóa học</h2></div>' + priceRows +
      '<button class="btn btn-primary" type="submit">💾 Lưu cấu hình</button>' +
      '</form>';

    const backupPanel =
      '<div class="panel"><div class="panel-head"><h2>Sao lưu & phục hồi</h2><p>Dữ liệu demo lưu trong trình duyệt này.</p></div>' +
      '<p class="row-sub" style="margin-top:0">' + (backup
        ? 'Bản sao lưu tự động gần nhất: <b>' + ui.date(backup.at, true) + '</b> (ngày ' + ui.esc(backup.day) + ', ' + backup.users + ' tài khoản).'
        : 'Chưa có bản sao lưu tự động trong trình duyệt này.') + '</p>' +
      '<div class="flex flex-wrap gap1">' +
      '<button class="btn btn-primary" data-act="export-db">⬇️ Xuất tệp JSON</button>' +
      '<button class="btn btn-soft" data-act="import-db">⬆️ Nhập tệp JSON</button>' +
      '<button class="btn btn-ghost" data-act="restore-daily">♻️ Phục hồi bản tự động hôm nay</button>' +
      '<input type="file" id="import-file" accept="application/json,.json" class="hidden">' +
      '</div>' +
      '<p class="form-note">Nhập tệp sẽ thay thế toàn bộ dữ liệu hiện tại. Hãy xuất bản sao lưu trước khi nhập.</p></div>';

    const testPanel =
      '<div class="panel"><div class="panel-head"><h2>Kiểm thử bảo mật & nghiệp vụ</h2><p>Chạy trên bản sao dữ liệu, không ảnh hưởng dữ liệu thật.</p></div>' +
      '<button class="btn btn-soft" data-act="run-tests" id="run-tests">🧪 Chạy kiểm thử tự động</button>' +
      '<div id="selftest-results" style="margin-top:12px"></div></div>';

    const auditPanel =
      '<div class="panel"><div class="panel-head"><h2>Nhật ký quản trị</h2><p>40 thao tác gần nhất</p></div>' +
      (audits.length ? audits.map(a =>
        '<div class="audit-item"><div class="when">' + ui.date(a.createdAt, true) + '</div><div><b>' + ui.esc(a.action) + '</b>' +
        '<div class="row-sub">' + ui.esc(a.detail || '') + (a.actorEmail ? ' • ' + ui.esc(a.actorEmail) : '') + '</div></div></div>'
      ).join('') : '<div class="table-empty">Chưa có nhật ký.</div>') + '</div>';

    return shell('cai-dat', ctx, head('Cấu hình & sao lưu', 'Thông tin thanh toán, giá khóa, sao lưu dữ liệu và kiểm thử.', '') +
      settingsForm + backupPanel + testPanel + auditPanel);
  }

  /* ---------------- modal form dùng chung ---------------- */
  function formModal(o) {
    const body = '<div class="alert alert-danger hidden" id="modal-error"></div><form id="modal-form" novalidate>' + (o.body || '') + '</form>';
    const footer = '<button class="btn btn-ghost" type="button" data-x="cancel">Hủy</button>' +
      '<button class="btn btn-primary" type="button" data-x="save">' + ui.esc(o.saveText || 'Lưu') + '</button>';
    const m = ui.openModal({ title: o.title, sub: o.sub, body, footer, wide: o.wide !== false, static: false });
    const form = m.el.querySelector('#modal-form');
    const errBox = m.el.querySelector('#modal-error');
    const btn = m.el.querySelector('[data-x="save"]');
    m.el.querySelector('[data-x="cancel"]').addEventListener('click', m.close);
    btn.addEventListener('click', () => form.requestSubmit());
    if (o.onMount) o.onMount(m.el, m.close);
    form.addEventListener('submit', async e => {
      e.preventDefault();
      errBox.classList.add('hidden');
      ui.clearErrors(form);
      ui.setBusy(btn, true, o.saveBusy || 'Đang lưu…');
      try {
        await o.onSubmit(form, m);
        m.close();
      } catch (ex) {
        errBox.textContent = ex && ex.message ? ex.message : 'Không lưu được. Vui lòng thử lại.';
        errBox.classList.remove('hidden');
        ui.toast(errBox.textContent, 'err');
      } finally {
        ui.setBusy(btn, false);
      }
    });
    return m;
  }

  function refresh() { HCM.router.handle(); }

  async function openImport() {
    const input = document.getElementById('import-file');
    if (!input) return;
    input.value = '';
    input.click();
  }

  async function handleImport(file) {
    if (!file) return;
    const ok = await ui.confirm({
      title: 'Nhập dữ liệu từ tệp?',
      text: 'Toàn bộ dữ liệu hiện tại sẽ bị thay thế bằng nội dung tệp "' + file.name + '". Hãy chắc chắn bạn đã xuất bản sao lưu trước đó.',
      okText: 'Nhập và thay thế', danger: true
    });
    if (!ok) return;
    try {
      const text = await file.text();
      const obj = JSON.parse(text);
      await HCM.db.importFile(obj);
      ui.toast('Đã nhập dữ liệu từ tệp sao lưu.', 'ok');
      refresh();
    } catch (ex) {
      ui.toast(ex && ex.message ? ex.message : 'Tệp không hợp lệ.', 'err');
    }
  }

  function renderTestResults(box, out) {
    const head = '<div class="alert ' + (out.failed ? 'alert-danger' : 'alert-success') + '">' +
      (out.failed ? '❌ ' : '✅ ') + '<b>' + out.passed + '/' + out.results.length + '</b> kiểm thử đạt' +
      (out.failed ? ' – ' + out.failed + ' lỗi cần xem lại.' : ' – tất cả nghiệp vụ quan trọng hoạt động đúng.') +
      ' <span class="row-sub">(' + out.totalMs + ' ms)</span></div>';
    box.innerHTML = head + out.results.map(r =>
      '<div class="test-result ' + (r.pass ? 'pass' : 'fail') + '"><span class="ticon">' + (r.pass ? '✅' : '❌') + '</span>' +
      '<div><b>' + ui.esc(r.name) + '</b><span>' + ui.esc(r.detail) + ' • ' + r.ms + ' ms</span></div></div>'
    ).join('');
  }

  /* ---------------- mount ---------------- */
  function mount(root, ctx) {
    const userNow = adminUser();
    if (!userNow) return;
    const tab = ctx.params.tab || 'dashboard';

    const settingsForm = root.querySelector('#settings-form');
    if (settingsForm) {
      settingsForm.addEventListener('submit', async e => {
        e.preventDefault();
        const errBox = root.querySelector('#settings-error');
        errBox.classList.add('hidden');
        const btn = settingsForm.querySelector('button[type="submit"]');
        ui.setBusy(btn, true, 'Đang lưu…');
        try {
          const val = n => settingsForm.querySelector('[name="' + n + '"]').value;
          HCM.auth.adminUpdateSettings(adminUser(), {
            bankName: val('bankName'), bankId: val('bankId'), accountNo: val('accountNo'),
            accountName: val('accountName'), supportEmail: val('supportEmail'), supportPhone: val('supportPhone'),
            demoBank: settingsForm.querySelector('[name="demoBank"]').checked,
            prices: HCM.db.get().courses.map(c => ({ id: c.id, price: Number(val('price_' + c.id)) }))
          });
          ui.toast('Đã lưu cấu hình.', 'ok');
        } catch (ex) {
          errBox.textContent = ex.message;
          errBox.classList.remove('hidden');
        } finally { ui.setBusy(btn, false); }
      });
    }

    const importInput = root.querySelector('#import-file');
    if (importInput) importInput.addEventListener('change', () => handleImport(importInput.files[0]));

    /* bộ lọc người dùng */
    const userSearch = root.querySelector('#user-search');
    if (userSearch) {
      userSearch.addEventListener('input', () => {
        const q = userSearch.value.trim().toLowerCase();
        root.querySelectorAll('[data-user-row]').forEach(tr => {
          tr.classList.toggle('hidden', q && tr.dataset.text.indexOf(q) < 0);
        });
      });
    }

    /* bộ lọc nội dung */
    const contentFilter = () => {
      const g = (root.querySelector('#content-grade') || {}).value || '';
      const s = (root.querySelector('#content-subject') || {}).value || '';
      const q = ((root.querySelector('#content-search') || {}).value || '').trim().toLowerCase();
      let shown = 0;
      root.querySelectorAll('[data-topic-card]').forEach(card => {
        const ok = (!g || card.dataset.grade === g) && (!s || card.dataset.subject === s) && (!q || card.dataset.text.indexOf(q) >= 0);
        card.classList.toggle('hidden', !ok);
        if (ok) shown++;
      });
      const none = root.querySelector('#content-none');
      if (none) none.classList.toggle('hidden', shown > 0);
    };
    ['content-grade', 'content-subject', 'content-search'].forEach(id => {
      const el = root.querySelector('#' + id);
      if (el) el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', contentFilter);
    });

    /* bộ lọc câu hỏi */
    const qFilter = () => {
      const g = (root.querySelector('#f-q-grade') || {}).value || '';
      const s = (root.querySelector('#f-q-subject') || {}).value || '';
      const st = (root.querySelector('#f-q-status') || {}).value || '';
      const q = ((root.querySelector('#f-q-search') || {}).value || '').trim().toLowerCase();
      let shown = 0;
      root.querySelectorAll('[data-q-row]').forEach(tr => {
        const ok = (!g || tr.dataset.grade === g) && (!s || tr.dataset.subject === s) && (!st || tr.dataset.status === st) &&
          (!q || tr.dataset.text.indexOf(q) >= 0);
        tr.classList.toggle('hidden', !ok);
        if (ok) shown++;
      });
      const none = root.querySelector('#q-none');
      if (none) none.classList.toggle('hidden', shown > 0);
    };
    ['f-q-grade', 'f-q-subject', 'f-q-status'].forEach(id => {
      const el = root.querySelector('#' + id);
      if (el) el.addEventListener('change', qFilter);
    });
    const qSearch = root.querySelector('#f-q-search');
    if (qSearch) qSearch.addEventListener('input', qFilter);

    /* thao tác chung: gắn vào khung quản trị (được thay mỗi lần render) để không tích lũy listener */
    const scope = root.querySelector('.admin-shell') || root;
    scope.addEventListener('click', async e => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      const id = btn.dataset.id;
      const d = db();

      if (act === 'logout') {
        HCM.auth.logout();
        ui.flash('Đã đăng xuất.', 'ok');
        HCM.router.go('/');
        return;
      }

      if (act === 'add-topic') { openTopicModal(null); return; }
      if (act === 'edit-topic') { const t = d.topics.find(x => x.id === id); if (t) openTopicModal(t); return; }
      if (act === 'del-topic') {
        const t = d.topics.find(x => x.id === id);
        if (!t) return;
        const ok = await ui.confirm({ title: 'Xóa chủ đề?', text: 'Xóa “' + t.title + '” cùng toàn bộ bài học, câu hỏi và tiến độ liên quan. Thao tác không thể hoàn tác.', okText: 'Xóa chủ đề', danger: true });
        if (!ok) return;
        try { HCM.auth.adminDeleteTopic(adminUser(), id); ui.toast('Đã xóa chủ đề.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }
      if (act === 'add-lesson') { openLessonModal(id, null); return; }
      if (act === 'edit-lesson') { const l = d.lessons.find(x => x.id === id); if (l) openLessonModal(l.topicId, l); return; }
      if (act === 'del-lesson') {
        const l = d.lessons.find(x => x.id === id);
        if (!l) return;
        const ok = await ui.confirm({ title: 'Xóa bài học?', text: 'Xóa “' + l.title + '”, câu hỏi và tiến độ học của bài này.', okText: 'Xóa bài', danger: true });
        if (!ok) return;
        try { HCM.auth.adminDeleteLesson(adminUser(), id); ui.toast('Đã xóa bài học.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }

      if (act === 'new-question') { openQuestionModal(null); return; }
      if (act === 'edit-question') { const q = d.questions.find(x => x.id === id); if (q) openQuestionModal(q); return; }
      if (act === 'gen-questions') { openGenerator(); return; }
      if (act === 'approve-q') {
        try { HCM.auth.adminSetQuestionStatus(adminUser(), id, 'approved'); ui.toast('Đã duyệt câu hỏi.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }
      if (act === 'reject-q') {
        try { HCM.auth.adminSetQuestionStatus(adminUser(), id, 'rejected'); ui.toast('Đã từ chối câu hỏi.', 'info'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }
      if (act === 'del-q') {
        const ok = await ui.confirm({ title: 'Xóa câu hỏi?', text: 'Câu hỏi sẽ bị xóa vĩnh viễn khỏi ngân hàng.', okText: 'Xóa', danger: true });
        if (!ok) return;
        try { HCM.auth.adminDeleteQuestion(adminUser(), id); ui.toast('Đã xóa câu hỏi.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }

      if (act === 'toggle-game') {
        const g = d.games.find(x => x.id === id);
        if (!g) return;
        try {
          HCM.auth.adminSaveGame(adminUser(), id, { enabled: g.enabled === false });
          ui.toast((g.enabled === false ? 'Đã bật ' : 'Đã tắt ') + g.name + '.', 'ok');
          refresh();
        } catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }
      if (act === 'edit-game') { const g = d.games.find(x => x.id === id); if (g) openGameModal(g); return; }

      if (act === 'confirm-order') {
        const o = d.orders.find(x => x.id === id);
        if (o) openConfirmOrder(o);
        return;
      }
      if (act === 'cancel-order') {
        const o = d.orders.find(x => x.id === id);
        if (!o) return;
        const ok = await ui.confirm({ title: 'Hủy đơn ' + o.code + '?', text: 'Đơn sẽ chuyển sang trạng thái đã hủy. Phụ huynh có thể tạo đơn mới khi cần.', okText: 'Hủy đơn', danger: true });
        if (!ok) return;
        try { HCM.auth.cancelOrder(adminUser(), id, 'Quản trị viên hủy đơn'); ui.toast('Đã hủy đơn.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }

      if (act === 'toggle-user') {
        const u = d.users.find(x => x.id === id);
        if (!u) return;
        const lock = u.status !== 'locked';
        const ok = await ui.confirm({
          title: lock ? 'Khóa tài khoản?' : 'Mở khóa tài khoản?',
          text: (lock ? 'Phụ huynh sẽ không thể đăng nhập cho đến khi được mở khóa: ' : 'Mở khóa đăng nhập cho: ') + (u.email || u.phone),
          okText: lock ? 'Khóa' : 'Mở khóa', danger: lock
        });
        if (!ok) return;
        try { HCM.auth.adminSetUserStatus(adminUser(), id, lock ? 'locked' : 'active'); ui.toast(lock ? 'Đã khóa tài khoản.' : 'Đã mở khóa tài khoản.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }
      if (act === 'reset-user') {
        const u = d.users.find(x => x.id === id);
        if (u) openResetUser(u, btn.dataset.req);
        return;
      }
      if (act === 'resolve-reset') {
        try { HCM.auth.adminResolveResetRequest(adminUser(), id); ui.toast('Đã đánh dấu xử lý yêu cầu.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }

      if (act === 'run-tests') {
        const box = root.querySelector('#selftest-results');
        if (!box) return;
        ui.setBusy(btn, true, 'Đang chạy kiểm thử…');
        box.innerHTML = '<div class="row-sub">Đang chạy trên bản sao dữ liệu…</div>';
        try {
          const out = await HCM.selftest.run();
          renderTestResults(box, out);
        } catch (ex) {
          box.innerHTML = '<div class="alert alert-danger">Không chạy được kiểm thử: ' + ui.esc(ex.message) + '</div>';
        } finally { ui.setBusy(btn, false); }
        return;
      }

      if (act === 'export-db') {
        const payload = HCM.db.exportFile();
        ui.download('hoc-cung-mario-backup-' + HCM.util.todayKey() + '.json', JSON.stringify(payload, null, 2));
        ui.toast('Đã xuất tệp sao lưu.', 'ok');
        return;
      }
      if (act === 'import-db') { openImport(); return; }
      if (act === 'restore-daily') {
        const info = HCM.db.dailyBackup();
        if (!info) { ui.toast('Chưa có bản sao lưu tự động.', 'info'); return; }
        const ok = await ui.confirm({
          title: 'Phục hồi bản sao lưu?',
          text: 'Dữ liệu hiện tại sẽ được thay bằng bản sao lưu ngày ' + info.day + ' (' + ui.date(info.at, true) + ').',
          okText: 'Phục hồi', danger: true
        });
        if (!ok) return;
        try { HCM.db.restoreDailyBackup(); ui.toast('Đã phục hồi bản sao lưu tự động.', 'ok'); refresh(); }
        catch (ex) { ui.toast(ex.message, 'err'); }
        return;
      }
    });
  }

  HCM.views = HCM.views || {};
  HCM.views.admin = {
    render(ctx) {
      const tab = ctx.params.tab || 'dashboard';
      switch (tab) {
        case 'dashboard': return dashboardRender(ctx);
        case 'don-hang': return ordersRender(ctx);
        case 'nguoi-dung': return usersRender(ctx);
        case 'noi-dung': return contentRender(ctx);
        case 'cau-hoi': return questionsRender(ctx);
        case 'tro-choi': return gamesRender(ctx);
        case 'cai-dat': return settingsRender(ctx);
        default:
          return '<div class="page"><div class="container">' + ui.emptyState({
            emoji: '🧭', title: 'Mục quản trị không tồn tại',
            text: 'Hãy chọn một mục trong thanh điều hướng quản trị.',
            action: '<a class="btn btn-primary" href="#/quan-tri">Về tổng quan</a>'
          }) + '</div></div>';
      }
    },
    mount
  };
})();
