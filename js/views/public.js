/* Trang công khai: chủ, giới thiệu, khóa học, bảng giá, điều khoản */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const esc = ui.esc;

  function db() { return HCM.db.get(); }

  function counts() {
    const d = db();
    return {
      lessons: d.lessons.length,
      topics: d.topics.length,
      questions: d.questions.filter(q => q.status === 'approved').length,
      games: d.games.filter(g => g.enabled !== false).length
    };
  }

  function primaryCta(user) {
    if (!user) {
      return '<a class="btn btn-gold btn-lg" href="#/dang-ky">Học thử miễn phí ngay</a>' +
        '<a class="btn btn-white btn-lg" href="#/khoa-hoc">Xem các khóa học</a>';
    }
    const pid = HCM.auth.defaultProfileId(user);
    return (pid
      ? '<a class="btn btn-gold btn-lg" href="#/hoc/' + pid + '">Vào học ngay</a>'
      : '<a class="btn btn-gold btn-lg" href="#/app/ho-so">Tạo hồ sơ cho bé</a>') +
      '<a class="btn btn-white btn-lg" href="#/khoa-hoc">Xem các khóa học</a>';
  }

  function courseAccess(user, courseId) {
    return !!(user && HCM.auth.enrollmentsFor(user.id).some(e => e.courseId === courseId));
  }

  const META_ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.2c-1.5-1.3-3.6-1.9-5.8-1.7-.7.1-1.2.6-1.2 1.3v11.6c0 .8.7 1.3 1.5 1.2 2-.2 4 .4 5.5 1.6 1.5-1.2 3.5-1.8 5.5-1.6.8.1 1.5-.4 1.5-1.2V5.8c0-.7-.5-1.2-1.2-1.3-2.2-.2-4.3.4-5.8 1.7Z"/><path d="M12 6.2v13.9"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.8" width="18" height="16" rx="3"/><path d="M8 3v3M16 3v3M3 9.6h18"/><path d="M7.6 13.2h2.8M7.6 16.4h5.6"/></svg>',
    lessons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 7.6 8-4.4 8 4.4-8 4.4z"/><path d="m4 12.1 8 4.4 8-4.4"/><path d="m4 16.6 8 4.4 8-4.4"/></svg>'
  };
  const SUBJECT_COURSE_ICON = { toan: 'icon-topic-numbers.png', tiengviet: 'icon-topic-reading.png' };

  function chip(icon, text, extra) {
    return '<span class="meta-chip' + (extra ? ' ' + extra : '') + '">' + icon + esc(text) + '</span>';
  }

  function courseChips(grades, lessonCount) {
    return '<div class="meta-chips">' +
      grades.map(g => chip('<img class="meta-grade" src="assets/img/icon-grade-' + g.grade + '.png" alt="" width="22" height="22">', g.name)).join('') +
      chip(META_ICONS.book, 'Toán & Tiếng Việt', 'plain') +
      chip(META_ICONS.calendar, 'HK1 + HK2', 'plain') +
      chip(META_ICONS.lessons, lessonCount + ' bài học', 'plain') +
      '</div>';
  }

  function subjectPanel(topics, sid) {
    const info = ui.subjectInfo(sid);
    const list = topics.filter(t => t.subjectId === sid).sort((a, b) => a.grade - b.grade || a.semester - b.semester);
    const rows = list.slice(0, 6).map(t =>
      '<li><span class="ct-grade">' + ui.esc(ui.gradeLabel(t.grade)) + '</span>' +
      '<span class="ct-name">' + esc(t.title) + '</span>' +
      '<span class="ct-hk">HK' + t.semester + '</span></li>').join('');
    return '<div class="card-soft course-subject">' +
      '<div class="course-subject-head">' +
      '<img class="course-subject-icon" src="assets/img/' + (SUBJECT_COURSE_ICON[sid] || 'icon-topic-reading.png') + '" alt="" width="44" height="44">' +
      '<div class="course-subject-title"><strong>' + esc(info.name) + '</strong><span>' + list.length + ' chủ đề · ' + (sid === 'toan' ? 'Số học, hình học' : 'Đọc, viết, nghe nói') + '</span></div>' +
      '</div>' +
      '<ul class="course-topic-list">' + rows + '</ul>' +
      (list.length > 6 ? '<div class="course-more">… và ' + (list.length - 6) + ' chủ đề khác</div>' : '') +
      '</div>';
  }

  function pricingCard(course, user) {
    const owned = courseAccess(user, course.id);
    const pid = user ? HCM.auth.defaultProfileId(user) : null;
    let cta;
    if (owned) {
      cta = pid
        ? '<a class="btn btn-green btn-block" href="#/hoc/' + pid + '">Đã kích hoạt – Vào học</a>'
        : '<a class="btn btn-green btn-block" href="#/app/ho-so">Đã kích hoạt – Tạo hồ sơ bé</a>';
    } else if (!user) {
      cta = '<a class="btn btn-gold btn-block" href="#/dang-ky">Đăng ký &amp; mua khóa</a>';
    } else if (user.role === 'ADMIN') {
      cta = '<a class="btn btn-soft btn-block" href="#/quan-tri">Quản trị viên</a>';
    } else {
      cta = '<a class="btn btn-gold btn-block" href="#/thanh-toan">Tạo đơn ' + ui.money(course.price) + '</a>';
    }
    return '<div class="price-card' + (course.featured ? ' featured' : '') + '">' +
      (course.featured ? '<div class="price-ribbon">PHỔ BIẾN NHẤT</div>' : '') +
      '<div class="flex items-center gap1"><img class="course-3d" src="' + ui.courseIconFile(course.id) + '" alt="" width="44" height="44">' +
      '<div><h3 style="margin:0">' + ui.esc(course.name) + '</h3><p class="muted" style="margin:2px 0 0;font-size:.85rem">' + ui.esc(course.badge) + '</p></div></div>' +
      '<div class="price-value"><b>' + ui.money(course.price) + '</b><s>199.000 ₫</s></div>' +
      '<p class="card-sub">Mua một lần – Học lâu dài, không giới hạn thời gian.</p>' +
      '<ul class="price-list">' +
      ['Toán và Tiếng Việt, đủ học kỳ 1 và học kỳ 2',
        'Bài học theo chủ đề, bám sát sách giáo khoa',
        'Trắc nghiệm, điền đáp án, nối, sắp xếp, đọc hiểu',
        'Trò chơi ôn tập, xu thưởng và thành tích riêng cho bé',
        'Lưu tiến độ riêng cho từng hồ sơ bé'].map(x => '<li><span class="tick">✓</span><span>' + ui.esc(x) + '</span></li>').join('') +
      '</ul>' +
      cta +
      '</div>';
  }

  function home() {
    const c = counts();
    const d = db();
    const g0 = d.courses.find(x => x.id === 'g0');
    const g12 = d.courses.find(x => x.id === 'g12');
    const g34 = d.courses.find(x => x.id === 'g34');
    const user = HCM.auth.currentUser();
    const topicsSample = d.topics.filter(t => t.grade === 1).slice(0, 3);

    return '<div class="page-tight">' +
      '<div class="container">' +
      '<section class="hero-wrap"><div class="hero"><div class="hero-grid">' +
      '<div class="hero-copy">' +
      '<span class="hero-badge">🍄 Học vui mỗi ngày • Tiền tiểu học – Lớp 4</span>' +
      '<h1>Học Toán &amp; Tiếng Việt<br><span class="hl">cùng Mario thật vui!</span></h1>' +
      '<p class="hero-lead">Bài học sinh động, bài tập tương tác và trò chơi ôn tập giúp bé từ tiền tiểu học đến lớp 4 học nhẹ nhàng mỗi ngày. Phụ huynh tạo hồ sơ riêng cho từng bé và theo dõi tiến độ ngay trên điện thoại.</p>' +
      '<div class="hero-cta">' + primaryCta(user) + '</div>' +
      '<div class="hero-stats">' +
      '<div><b>' + ui.num(c.lessons) + '</b>Bài học</div>' +
      '<div><b>' + ui.num(c.questions) + '</b>Câu hỏi tương tác</div>' +
      '<div><b>' + d.grades.length + '</b>Lớp • 2 môn</div>' +
      '<div><b>' + ui.num(c.games) + '</b>Trò chơi ôn tập</div>' +
      '</div></div>' +
      '<div class="hero-art"><figure class="hero-banner-wrap">' +
      '<img class="hero-banner" src="assets/img/hero-banner.jpg" alt="Kết nối tri thức – Khóa học Cấp 1, học cùng Mario" width="1280" height="720">' +
      '</figure></div>' +
      '</div></div></section>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow">Hành trình học tập</span>' +
      '<h2>Bé học theo đúng nhịp của mình</h2><p>Từ chọn lớp đến nhận thưởng, mọi bước đều đơn giản và thân thiện với trẻ nhỏ.</p></div></div>' +
      '<div class="steps">' +
      [['icon-step-parent', 'Phụ huynh đăng ký', 'Tạo tài khoản và hồ sơ riêng cho từng bé.'],
        ['icon-step-graduation', 'Chọn lớp &amp; môn', 'Tiền tiểu học và lớp 1, 2, 3, 4 với môn Toán hoặc Tiếng Việt.'],
        ['icon-step-book', 'Học theo chủ đề', 'Nội dung chia học kỳ 1 và học kỳ 2 rõ ràng.'],
        ['icon-step-trophy', 'Luyện tập &amp; nhận thưởng', 'Làm bài, nhận xu, mở khóa thành tích và chơi game.']]
        .map(s => '<div class="step"><img class="step-icon" src="assets/img/' + s[0] + '.png" alt="" width="54" height="54"><h4>' + s[1] + '</h4><p>' + s[2] + '</p></div>').join('') +
      '</div></section>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow gold">Chương trình</span>' +
      '<h2>Từ tiền tiểu học đến lớp 4</h2><p>Toán và Tiếng Việt, đủ học kỳ 1 và học kỳ 2. Mỗi lớp chia chủ đề rõ ràng, bài học ngắn gọn đi kèm bài tập tương tác.</p></div>' +
      '<a class="btn btn-ghost" href="#/khoa-hoc">Xem toàn bộ khóa học</a></div>' +
      '<div class="grid grid-5">' +
      db().grades.map(g => {
        const info = ui.gradeInfo(g.grade);
        const cInfo = HCM.auth.courseForGrade(g.grade);
        const count = db().lessons.filter(l => l.grade === g.grade).length;
        const owned = courseAccess(user, cInfo ? cInfo.id : '');
        return '<a class="card card-link grade-card" href="#/khoa-hoc">' +
          '<div class="grade-top"><div><div class="grade-num" style="color:' + info.color + '">' + ui.esc(ui.gradeLabel(g.grade)) + '</div>' +
          '<p class="card-sub">' + ui.esc(info.desc) + '</p></div><img class="grade-emoji-img" src="assets/img/icon-grade-' + g.grade + '.png" alt="' + ui.esc(ui.gradeLabel(g.grade)) + '" width="58" height="58"></div>' +
          '<div class="badge ' + (owned ? 'badge-green' : 'badge-gray') + '">' + (owned ? 'Đã kích hoạt' : 'Chưa kích hoạt') + '</div>' +
          '<p class="card-sub" style="margin-top:10px">' + count + ' bài học • Toán &amp; Tiếng Việt</p>' +
          '</a>';
      }).join('') +
      '</div></section>' +

      '<section class="section"><div class="grid grid-2" style="align-items:center">' +
      '<div><span class="eyebrow">Vì sao trẻ thích?</span><h2>Học mà như chơi, chơi mà vẫn học</h2>' +
      '<div class="grid" style="margin-top:18px">' +
      [['icon-feature-lesson', 'Bài học ngắn, dễ hiểu', 'Mỗi bài chỉ vài phút với ví dụ gần gũi và lời giải thích rõ ràng.'],
        ['icon-feature-games', '8 dạng bài tập tương tác', 'Trắc nghiệm, đúng/sai, điền số, điền từ, nối, sắp xếp, toán có lời văn, đọc hiểu.'],
        ['icon-feature-rewards', 'Xu thưởng &amp; thành tích', 'Bé nhận xu, mở khóa ảnh đại diện và sưu tầm huy hiệu sau mỗi bài.'],
        ['icon-feature-safe', 'An toàn cho trẻ nhỏ', 'Không quảng cáo, không trò chuyện công khai, phụ huynh quản lý toàn bộ hồ sơ.']]
        .map(f => '<div class="feature"><img class="feature-icon" src="assets/img/' + f[0] + '.png" alt="" width="46" height="46"><div><h4>' + f[1] + '</h4><p>' + f[2] + '</p></div></div>').join('') +
      '</div></div>' +
      '<div class="trust"><span class="eyebrow gold">Chủ đề nổi bật lớp 1</span>' +
      topicsSample.map(t => '<div class="lesson-row" style="margin-bottom:10px"><img class="topic-3d" src="' + ui.topicIconFile(t.icon) + '" alt="" width="34" height="34">' +
        '<div style="flex:1"><div class="row-title">' + ui.esc(t.title) + '</div><div class="row-sub">' + (t.subjectId === 'toan' ? 'Toán' : 'Tiếng Việt') + ' • Học kỳ ' + t.semester + '</div></div><span class="chip">' + db().lessons.filter(l => l.topicId === t.id).length + ' bài</span></div>').join('') +
      '<a class="btn btn-primary btn-block" href="#/khoa-hoc">Khám phá chương trình</a>' +
      '</div></div></section>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow gold">Học phí</span>' +
      '<h2>Một lần mua – học lâu dài</h2><p>Mỗi khóa 59.000 ₫, không phí gia hạn. Có 3 khóa: Tiền tiểu học, Lớp 1 + Lớp 2 và Lớp 3 + Lớp 4. Phụ huynh chuyển khoản VietQR, quản trị viên xác nhận và kích hoạt quyền học.</p></div></div>' +
      '<div class="grid grid-3">' + [g0, g12, g34].filter(Boolean).map(c => pricingCard(c, user)).join('') + '</div>' +
      '<p class="form-note" style="margin-top:12px">Bấm “Tôi đã chuyển khoản” chỉ gửi thông báo cho quản trị viên – quyền học chỉ được kích hoạt sau khi đối chiếu thanh toán.</p>' +
      '</section>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow">Trò chơi ôn tập</span>' +
      '<h2>Vừa học vừa chơi</h2><p>Đập chuột, rắn săn mồi, xếp hình, bắt trái cây, nổ bóng bay, phá gạch, chim bay, cờ caro, lật thẻ ghi nhớ, ai là triệu phú, toán nhanh, xếp chữ và chính tả vui.</p></div>' +
      '<a class="btn btn-ghost" href="#/khoa-hoc">Chơi sau khi đăng nhập</a></div>' +
      '<div class="grid grid-5">' +
      db().games.filter(g => g.enabled !== false).slice(0, 5).map(g =>
        '<div class="card" style="text-align:center;padding:18px 12px"><img class="game-3d" src="' + ui.gameIconFile(g.id) + '" alt="" width="64" height="64"><strong style="display:block;margin-top:8px">' + ui.esc(g.name) + '</strong></div>'
      ).join('') + '</div></section>' +

      '<section class="section"><div class="section-head"><div><span class="eyebrow">Câu hỏi thường gặp</span><h2>Phụ huynh cần biết</h2></div></div>' +
      '<div class="faq">' +
      [['Bé có cần tự đăng ký không?', 'Không. Phụ huynh tạo tài khoản, sau đó tạo một hoặc nhiều hồ sơ cho bé. Mỗi hồ sơ có tên, lớp và tiến độ học riêng.'],
        ['Học phí tính như thế nào?', 'Mỗi khóa 59.000 ₫: Tiền tiểu học, Lớp 1 + Lớp 2 hoặc Lớp 3 + Lớp 4. Mua một lần, quyền học không hết hạn. Mua thêm khóa nếu nhà có bé ở nhiều lớp.'],
        ['Thanh toán bằng cách nào?', 'Phụ huynh tạo đơn, quét mã VietQR và chuyển khoản đúng nội dung. Quản trị viên đối chiếu sao kê rồi xác nhận trong trang quản trị.'],
        ['Bấm “Tôi đã thanh toán” có được học ngay không?', 'Không. Nút đó chỉ ghi nhận thông báo để quản trị viên kiểm tra. Quyền học được cấp riêng trong bảng quyền truy cập sau khi xác nhận thanh toán.'],
        ['Dữ liệu của bé được lưu thế nào?', 'Bản demo này lưu dữ liệu ngay trên trình duyệt của bạn. Khi triển khai thật cần máy chủ riêng, phân quyền chặt chẽ, sao lưu định kỳ và tuân thủ quy định bảo vệ dữ liệu trẻ em.']]
        .map(f => '<details><summary>' + ui.esc(f[0]) + '</summary><p class="muted" style="margin:10px 0 0">' + f[1] + '</p></details>').join('') +
      '</div></section>' +

      '<section class="section-sm"><div class="cta-band">' +
      '<div><span class="eyebrow gold">Sẵn sàng chưa?</span><h2>Bắt đầu buổi học đầu tiên cùng Mario</h2><p>Tạo tài khoản miễn phí, tạo hồ sơ cho bé và khám phá bài học ngay hôm nay.</p></div>' +
      '<a class="btn btn-gold btn-lg" href="#/dang-ky">Tạo tài khoản phụ huynh</a>' +
      '</div></section>' +
      '</div></div>';
  }

  function about() {
    const s = db().settings;
    return '<div class="page"><div class="container narrow">' +
      '<nav class="breadcrumb"><a href="#/">Trang chủ</a><span>›</span><span>Giới thiệu</span></nav>' +
      '<div class="page-head"><div><h1>Giới thiệu Học cùng Mario</h1><p>Ngôi nhà học tập nhỏ xinh cho bé từ tiền tiểu học đến hết lớp 4.</p></div></div>' +
      '<div class="card" style="margin-bottom:16px"><h2 style="margin-top:0">Sứ mệnh</h2>' +
      '<p>Học cùng Mario được tạo ra để mỗi buổi học của trẻ trở nên nhẹ nhàng, vui vẻ và có tiến bộ rõ rệt. Nội dung bám sát chương trình Toán và Tiếng Việt tiểu học, chia theo lớp, học kỳ, chủ đề và bài học. Sau mỗi bài, bé được luyện tập bằng nhiều dạng câu hỏi tương tác và chơi trò chơi để ôn lại kiến thức.</p>' +
      '<p>Phụ huynh là người quản lý tài khoản và hồ sơ của bé. Bé không tự đăng ký, không có mạng xã hội hay phòng chat công khai – mọi hoạt động diễn ra trong môi trường học tập do phụ huynh kiểm soát.</p></div>' +
      '<div class="grid grid-2" style="margin-bottom:16px">' +
      '<div class="card"><div class="card-icon">🧭</div><h3 style="margin-top:0">Cách học</h3><ul class="prose" style="padding-left:18px;margin:0"><li>Chọn lớp, chọn môn.</li><li>Chọn chủ đề theo học kỳ.</li><li>Đọc bài học ngắn gọn.</li><li>Làm bài tập và nhận điểm.</li><li>Chơi trò chơi ôn tập, nhận xu và thành tích.</li></ul></div>' +
      '<div class="card"><div class="card-icon green">🛡️</div><h3 style="margin-top:0">Cam kết an toàn</h3><ul class="prose" style="padding-left:18px;margin:0"><li>Không quảng cáo, không nội dung không phù hợp.</li><li>Chỉ phụ huynh tạo và quản lý hồ sơ bé.</li><li>Mật khẩu được băm an toàn, không lưu văn bản thuần.</li><li>Phân quyền rõ ràng giữa phụ huynh và quản trị viên.</li><li>Không cấp quyền học nếu chưa xác nhận thanh toán.</li></ul></div>' +
      '</div>' +
      '<div class="alert alert-info"><strong>Về bản miễn phí:</strong> đây là bản demo chạy hoàn toàn trên trình duyệt. Dữ liệu học tập được lưu cục bộ; khi triển khai cho 200–500 học viên thật cần máy chủ, cơ sở dữ liệu và quy trình thanh toán được thiết kế riêng.</div>' +
      '<p class="muted">Cần hỗ trợ? Gửi email đến <a href="mailto:' + ui.esc(s.supportEmail) + '">' + ui.esc(s.supportEmail) + '</a>.</p>' +
      '</div></div>';
  }

  function courses() {
    const d = db();
    const user = HCM.auth.currentUser();
    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/">Trang chủ</a><span>›</span><span>Khóa học</span></nav>' +
      '<div class="page-head"><div><h1>Các khóa học</h1><p>Chọn gói phù hợp với lớp của bé. Mỗi gói gồm Toán và Tiếng Việt, đủ hai học kỳ.</p></div>' +
      '<a class="btn btn-ghost" href="#/bang-gia">Xem bảng giá</a></div>' +
      d.courses.map(course => {
        const owned = courseAccess(user, course.id);
        const grades = course.grades.map(g => ui.gradeInfo(g));
        const topics = d.topics.filter(t => course.grades.includes(t.grade));
        const lessonCount = d.lessons.filter(l => course.grades.includes(l.grade)).length;
        return '<div class="card" style="margin-bottom:18px">' +
          '<div class="flex justify-between flex-wrap gap1"><div>' +
          '<div class="badge ' + (owned ? 'badge-green' : 'badge-blue') + '">' + (owned ? 'Đã kích hoạt' : 'Chưa kích hoạt') + '</div>' +
          '<h2 style="margin:8px 0 4px"><img class="course-3d-sm" src="' + ui.courseIconFile(course.id) + '" alt="" width="30" height="30"> ' + ui.esc(course.name) + '</h2>' +
          '<p class="muted" style="margin:0">' + ui.esc(course.desc) + '</p></div>' +
          '<div class="price-value"><b>' + ui.money(course.price) + '</b></div></div>' +
          courseChips(grades, lessonCount) +
          '<div class="grid grid-2">' + ['toan', 'tiengviet'].map(sid => subjectPanel(topics, sid)).join('') + '</div>' +
          '<div class="mt2"><a class="btn ' + (owned ? 'btn-green' : 'btn-gold') + '" href="' + (owned ? (user && HCM.auth.defaultProfileId(user) ? '#/hoc/' + HCM.auth.defaultProfileId(user) : '#/app') : (user ? '#/thanh-toan' : '#/dang-ky')) + '">' +
          (owned ? 'Vào học ngay' : user ? 'Mua khóa ' + ui.money(course.price) : 'Đăng ký & mua khóa') + '</a></div>' +
          '</div>';
      }).join('') +
      '</div></div>';
  }

  function pricing() {
    const d = db();
    const user = HCM.auth.currentUser();
    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/">Trang chủ</a><span>›</span><span>Bảng giá</span></nav>' +
      '<div class="page-head"><div><h1>Bảng giá</h1><p>Mua một lần, học lâu dài. Không phí gia hạn, không quảng cáo.</p></div></div>' +
      '<div class="grid grid-3">' + d.courses.map(c => pricingCard(c, user)).join('') + '</div>' +
      '<div class="trust" style="margin-top:22px"><div class="grid grid-3">' +
      [['1', 'Tạo đơn hàng', 'Đăng nhập bằng tài khoản phụ huynh, chọn khóa học cần mua.'],
        ['2', 'Chuyển khoản VietQR', 'Quét mã bằng ứng dụng ngân hàng, giữ đúng nội dung chuyển khoản.'],
        ['3', 'Nhận kích hoạt', 'Quản trị viên đối chiếu và xác nhận. Quyền học được cấp một lần, vĩnh viễn.']]
        .map((s, i) => '<div class="feature"><div class="emoji">' + (i + 1) + '</div><div><h4>' + s[1] + '</h4><p>' + s[2] + '</p></div></div>').join('') +
      '</div></div>' +
      '<div class="alert alert-warn" style="margin-top:18px"><strong>Lưu ý quan trọng:</strong> nút “Tôi đã chuyển khoản” chỉ ghi nhận thông báo, <b>không</b> tự kích hoạt khóa học. Mỗi đơn hàng chỉ được kích hoạt quyền học một lần kể cả khi hệ thống nhận thông báo trùng lặp.</div>' +
      '<div class="faq" style="margin-top:18px">' +
      [['Giá đã bao gồm những gì?', 'Mỗi khóa 59.000 ₫ gồm toàn bộ chủ đề, bài học và bài tập của khóa đó, cả Toán và Tiếng Việt, học kỳ 1 và 2. Khóa Tiền tiểu học dành cho bé 4–6 tuổi chuẩn bị vào lớp 1.'],
        ['Một tài khoản dùng cho mấy bé?', 'Một tài khoản phụ huynh tạo được tối đa 5 hồ sơ bé. Mỗi bé có tiến độ, xu và thành tích riêng; quyền học tính theo tài khoản phụ huynh.'],
        ['Có học thử trước khi mua không?', 'Bạn có thể đăng ký tài khoản miễn phí, tạo hồ sơ bé và xem chương trình. Bài học đầy đủ cần quyền học đã kích hoạt.'],
        ['Thanh toán bao lâu thì được duyệt?', 'Trong giờ hỗ trợ, quản trị viên thường đối chiếu trong vòng 1–2 giờ. Bạn có thể theo dõi trạng thái đơn hàng trong mục Đơn hàng.']]
        .map(f => '<details><summary>' + ui.esc(f[0]) + '</summary><p class="muted" style="margin:10px 0 0">' + ui.esc(f[1]) + '</p></details>').join('') +
      '</div></div></div>';
  }

  function terms() {
    return '<div class="page"><div class="container narrow">' +
      '<nav class="breadcrumb"><a href="#/">Trang chủ</a><span>›</span><span>Điều khoản sử dụng</span></nav>' +
      '<div class="page-head"><div><h1>Điều khoản sử dụng</h1><p>Cập nhật lần cuối: 04/12/2026</p></div></div>' +
      '<div class="prose card">' +
      '<h2>1. Phạm vi dịch vụ</h2><p>Học cùng Mario cung cấp nội dung học tập trực tuyến môn Toán và Tiếng Việt cho trẻ từ tiền tiểu học đến lớp 4, kèm bài tập tương tác, trò chơi ôn tập và công cụ theo dõi tiến độ.</p>' +
      '<h2>2. Tài khoản</h2><p>Tài khoản thuộc về phụ huynh hoặc người giám hộ hợp pháp. Phụ huynh chịu trách nhiệm bảo mật mật khẩu và mọi hoạt động dưới tài khoản của mình. Học sinh không tự đăng ký tài khoản; phụ huynh tạo hồ sơ cho bé.</p>' +
      '<h2>3. Học phí và quyền học</h2><p>Học phí được niêm yết theo từng gói. Quyền học chỉ được kích hoạt sau khi quản trị viên xác nhận đã nhận thanh toán. Việc bấm nút “Tôi đã chuyển khoản” không tạo ra quyền học. Mỗi đơn hàng chỉ kích hoạt quyền học một lần; giao dịch trùng lặp không tạo thêm quyền lợi.</p>' +
      '<h2>4. Sử dụng hợp lý</h2><p>Không sao chép, bán lại, chia sẻ tài khoản hoặc nội dung khóa học cho người khác. Không tìm cách can thiệp trái phép vào hệ thống, thay đổi trạng thái thanh toán hoặc vượt qua kiểm soát truy cập.</p>' +
      '<h2>5. Nội dung</h2><p>Nội dung bám sát chương trình giáo dục phổ thông hiện hành ở mức tham khảo. Phụ huynh nên đối chiếu với sách giáo khoa và hướng dẫn của nhà trường. Nếu phát hiện lỗi, vui lòng liên hệ hỗ trợ để được điều chỉnh.</p>' +
      '<h2>6. Tạm ngưng và chấm dứt</h2><p>Chúng tôi có thể tạm khóa tài khoản có dấu hiệu gian lận, chia sẻ trái phép hoặc vi phạm điều khoản. Quyền học đã mua hợp lệ vẫn được bảo lưu trừ trường hợp vi phạm nghiêm trọng theo quy định pháp luật.</p>' +
      '<h2>7. Liên hệ</h2><p>Mọi câu hỏi về điều khoản, vui lòng gửi đến email hỗ trợ trong phần chân trang.</p>' +
      '</div></div></div>';
  }

  function privacy() {
    return '<div class="page"><div class="container narrow">' +
      '<nav class="breadcrumb"><a href="#/">Trang chủ</a><span>›</span><span>Chính sách quyền riêng tư</span></nav>' +
      '<div class="page-head"><div><h1>Chính sách quyền riêng tư</h1><p>Ưu tiên bảo vệ dữ liệu của trẻ và quyền kiểm soát của phụ huynh.</p></div></div>' +
      '<div class="prose card">' +
      '<h2>1. Dữ liệu chúng tôi thu thập</h2><p>Với tài khoản phụ huynh: họ tên, số điện thoại, email (nếu cung cấp), mật khẩu đã băm, lịch sử đăng nhập và đơn hàng. Với hồ sơ bé: tên hiển thị, lớp, ảnh đại diện dạng biểu tượng và kết quả học tập. Chúng tôi không yêu cầu ngày sinh, địa chỉ nhà hay ảnh thật của trẻ.</p>' +
      '<h2>2. Mục đích sử dụng</h2><p>Dữ liệu chỉ dùng để vận hành tài khoản, cấp quyền học, lưu tiến độ, hiển thị kết quả cho phụ huynh và hỗ trợ kỹ thuật. Không bán, không chia sẻ dữ liệu cho bên thứ ba vì mục đích quảng cáo.</p>' +
      '<h2>3. Đồng ý của phụ huynh</h2><p>Khi tạo tài khoản và hồ sơ bé, phụ huynh xác nhận là người giám hộ hợp pháp và đồng ý cho việc xử lý dữ liệu tối thiểu nêu trên. Phụ huynh có thể xóa hồ sơ bé bất kỳ lúc nào; dữ liệu tiến độ và điểm trò chơi của bé sẽ bị xóa theo.</p>' +
      '<h2>4. Lưu trữ và bảo mật</h2><p>Mật khẩu được băm bằng PBKDF2-SHA256 với muối ngẫu nhiên riêng cho từng tài khoản, không lưu dạng văn bản thuần. Phiên đăng nhập có thời hạn. Các thao tác quản trị quan trọng được ghi nhật ký. Bản demo lưu dữ liệu trong trình duyệt của bạn; bản triển khai thật phải dùng máy chủ bảo mật, phân quyền và sao lưu định kỳ.</p>' +
      '<h2>5. Quyền của phụ huynh</h2><p>Phụ huynh được xem, sửa, xóa hồ sơ bé; đổi mật khẩu; yêu cầu hỗ trợ về dữ liệu. Trẻ không có tài khoản đăng nhập độc lập và không thể truy cập khu vực quản trị.</p>' +
      '<h2>6. Trẻ em và pháp luật Việt Nam</h2><p>Chúng tôi hạn chế tối đa dữ liệu cá nhân của trẻ và chỉ xử lý khi có đồng ý của phụ huynh. Trước khi triển khai chính thức, đơn vị vận hành cần rà soát nghĩa vụ theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân và các quy định liên quan đến trẻ em.</p>' +
      '<h2>7. Liên hệ</h2><p>Yêu cầu liên quan đến dữ liệu cá nhân, vui lòng gửi email đến địa chỉ hỗ trợ trong phần chân trang.</p>' +
      '</div></div></div>';
  }

  HCM.views = HCM.views || {};
  HCM.views.public = { home, about, courses, pricing, terms, privacy };
})();
