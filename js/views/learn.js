/* Luồng học: chọn lớp, môn, chủ đề, bài học, luyện tập, kết quả */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const cfg = HCM.config;
  const U = HCM.util;

  function db() { return HCM.db.get(); }
  function user() { return HCM.auth.currentUser(); }

  function profileOf(ctx) {
    const u = user();
    const p = HCM.auth.getOwnedProfile(u, ctx.params.profileId);
    HCM.auth.rememberProfile(u.id, p.id);
    return p;
  }

  function subjectName(id) { return ui.subjectInfo(id).name; }
  function subjectEmoji(id) { return ui.subjectInfo(id).emoji; }

  const SUBJECT_ICON = { toan: 'icon-topic-numbers.png', tiengviet: 'icon-topic-reading.png' };
  const CHIP_ICON = {
    calendar: '<svg class="chip-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.8" width="18" height="16" rx="3"/><path d="M8 3v3M16 3v3M3 9.6h18"/><path d="M7.6 13.2h2.8M7.6 16.4h5.6"/></svg>',
    lessons: '<svg class="chip-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 6.2h10M10 12h10M10 17.8h10"/><path d="m3.4 5.9 1.2 1.2L7 4.7"/><path d="m3.4 11.7 1.2 1.2L7 10.5"/><path d="m3.4 17.5 1.2 1.2L7 16.3"/></svg>',
    percent: '<svg class="chip-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6a8.4 8.4 0 1 0 8.4 8.4H12Z"/><path d="M14.8 3.1v6.1h6.1a8.4 8.4 0 0 0-6.1-6.1Z"/></svg>'
  };

  function profileBar(p) {
    const g = ui.gradeInfo(p.grade);
    return '<div class="flex items-center gap1 flex-wrap" style="margin-bottom:14px">' +
      ui.avatar(p, 'sm') +
      '<div><strong>' + ui.esc(p.name) + '</strong> <span class="muted tiny">• ' + g.emoji + ' ' + ui.esc(g.name) + '</span></div>' +
      ui.coin(p.coins || 0) +
      '<div class="ml-auto flex gap1"><a class="btn btn-ghost btn-sm" href="#/app/thanh-tich/' + p.id + '">🏆 Thành tích</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/app/tro-choi/' + p.id + '">🎮 Trò chơi</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/hoc/' + p.id + '/ket-qua">📈 Kết quả</a></div></div>';
  }

  function gradeStats(profileId, grade) {
    const d = db();
    const lessons = d.lessons.filter(l => l.grade === grade);
    const prog = HCM.auth.progressFor(profileId);
    const done = lessons.filter(l => prog.some(p => p.lessonId === l.id && p.completedAt)).length;
    return { total: lessons.length, done, pct: lessons.length ? Math.round(done / lessons.length * 100) : 0 };
  }

  function subjectStats(profileId, grade, subjectId) {
    const d = db();
    const lessons = d.lessons.filter(l => l.grade === grade && l.subjectId === subjectId);
    const prog = HCM.auth.progressFor(profileId);
    const done = lessons.filter(l => prog.some(p => p.lessonId === l.id && p.completedAt)).length;
    const scores = lessons.map(l => prog.find(p => p.lessonId === l.id)).filter(Boolean);
    const avg = scores.length ? Math.round(scores.reduce((s, p) => s + p.bestPercent, 0) / scores.length) : 0;
    return { total: lessons.length, done, pct: lessons.length ? Math.round(done / lessons.length * 100) : 0, avg };
  }

  /* ---------- trang chọn lớp / môn ---------- */
  function hubRender(ctx) {
    const u = user();
    const p = profileOf(ctx);
    const d = db();
    const gs = gradeStats(p.id, p.grade);
    const nextLesson = d.lessons
      .filter(l => l.grade === p.grade)
      .sort((a, b) => a.topicId.localeCompare(b.topicId) || a.order - b.order)
      .find(l => !HCM.auth.progressForLesson(p.id, l.id));
    const hasCurrent = HCM.auth.hasAccess(u.id, p.grade);

    return '<div class="page learn-page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><span>Học tập</span></nav>' +
      profileBar(p) +
      '<div class="dash-hero">' +
      '<div class="card">' +
      '<span class="eyebrow">Lớp đang học</span>' +
      '<h1 style="margin:4px 0 6px">Chào ' + ui.esc(p.name) + ', mình học tiếp nhé!</h1>' +
      '<p class="muted" style="margin:0">Hoàn thành ' + gs.done + '/' + gs.total + ' bài của ' + ui.gradeLabel(p.grade) + '. ' +
      (gs.done === gs.total && gs.total ? 'Tuyệt vời, bé đã học hết chương trình lớp này! 🎉' : 'Mỗi ngày một bài, bé sẽ tiến bộ thật nhanh.') + '</p>' +
      ui.progress(gs.pct, 'green') +
      (nextLesson && hasCurrent
        ? '<div class="lesson-row" style="margin-top:14px"><span class="lesson-index">▶</span>' +
        '<div style="flex:1"><div class="row-title">Tiếp theo: ' + ui.esc(nextLesson.title) + '</div>' +
        '<div class="row-sub">' + subjectEmoji(nextLesson.subjectId) + ' ' + subjectName(nextLesson.subjectId) + ' • Học kỳ ' + nextLesson.semester + '</div></div>' +
        '<a class="btn btn-gold btn-sm" href="#/hoc/' + p.id + '/bai/' + nextLesson.id + '">Học ngay</a></div>'
        : '') +
      (!hasCurrent ? '<div class="alert alert-warn" style="margin-top:14px">🔒 Khóa ' + ui.esc(ui.gradeLabel(p.grade)) + ' chưa được kích hoạt. ' +
        '<a href="#/thanh-toan"><b>Mua khóa học</b></a> để mở toàn bộ bài học.</div>' : '') +
      '</div>' +
      '<div class="card">' +
      '<h3 style="margin-top:0">Thành tích nhanh</h3>' +
      '<div class="grid grid-2">' +
      '<div class="stat-card"><div class="label">✅ Bài đã học</div><div class="value">' + HCM.auth.statsFor(p.id).completedLessons + '</div></div>' +
      '<div class="stat-card"><div class="label">💯 Điểm TB</div><div class="value">' + HCM.auth.statsFor(p.id).avgPercent + '%</div></div>' +
      '<div class="stat-card"><div class="label">🪙 Xu</div><div class="value">' + (p.coins || 0) + '</div></div>' +
      '<div class="stat-card"><div class="label">🎮 Lượt chơi</div><div class="value">' + HCM.auth.statsFor(p.id).gamePlays + '</div></div>' +
      '</div></div></div>' +

      '<div class="page-head"><div><h2 style="margin:0">Chọn lớp học</h2><p>Bé có thể ôn lại lớp dưới hoặc xem trước lớp trên nếu đã mua khóa.</p></div></div>' +
      '<div class="grid grid-5">' + d.grades.map(g => {
        const info = ui.gradeInfo(g.grade);
        const has = HCM.auth.hasAccess(u.id, g.grade);
        const st = gradeStats(p.id, g.grade);
        const active = g.grade === p.grade;
        return '<a class="card card-link grade-card' + (has ? '' : ' lock-card') + '" href="' + (has ? '#/hoc/' + p.id + '/' + g.grade : '#/thanh-toan') + '">' +
          '<div class="grade-top"><div><div class="grade-num" style="color:' + info.color + '">' + ui.esc(ui.gradeLabel(g.grade)) + '</div>' +
          '<div class="row-sub">' + ui.esc(info.desc) + '</div></div>' +
          '<img class="grade-emoji-img" src="assets/img/icon-grade-' + g.grade + '.png" alt="' + ui.esc(ui.gradeLabel(g.grade)) + '" width="58" height="58"></div>' +
          (active ? '<span class="badge badge-blue">Đang chọn</span> ' : '') +
          '<span class="badge ' + (has ? 'badge-green' : 'badge-gray') + '">' + (has ? 'Đã mở' : '🔒 Chưa mua') + '</span>' +
          '<div class="progress-line tiny muted" style="margin-top:12px">' + st.done + '/' + st.total + ' bài</div>' +
          ui.progress(st.pct) +
          '</a>';
      }).join('') + '</div>' +

      '<div class="page-head" style="margin-top:24px"><div><h2 style="margin:0">Môn học • ' + ui.esc(ui.gradeLabel(p.grade)) + '</h2><p>Toán và Tiếng Việt, đủ học kỳ 1 và học kỳ 2.</p></div>' +
      '<a class="btn btn-ghost btn-sm" href="#/hoc/' + p.id + '/ket-qua">Xem kết quả</a></div>' +
      '<div class="grid grid-2">' + cfg.subjects.map(s => {
        const st = subjectStats(p.id, p.grade, s.id);
        return '<a class="card card-link" href="' + (hasCurrent ? '#/hoc/' + p.id + '/' + p.grade + '/' + s.id : '#/thanh-toan') + '">' +
          '<div class="flex items-center gap1"><span class="card-icon" style="margin:0;background:' + s.soft + '">' + s.emoji + '</span>' +
          '<div><h3 style="margin:0">' + s.name + '</h3><p class="card-sub">' + st.total + ' bài học • ' + (st.done ? 'đã học ' + st.done + ' bài' : 'bắt đầu ngay') + '</p></div>' +
          '<span class="ml-auto chip">' + st.pct + '%</span></div>' +
          ui.progress(st.pct) +
          (hasCurrent ? '' : '<div class="lock-note" style="margin-top:10px">🔒 Cần kích hoạt khóa học</div>') +
          '</a>';
      }).join('') + '</div>' +
      '</div></div>';
  }

  function subjectsRender(ctx) {
    const p = profileOf(ctx);
    const grade = Number(ctx.params.grade);
    if (![0, 1, 2, 3, 4].includes(grade)) throw new HCM.auth.AuthError('Lớp học không hợp lệ.', 'NOT_FOUND');
    HCM.auth.requireAccess(user(), grade);
    const info = ui.gradeInfo(grade);
    const d = db();
    return '<div class="page learn-page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span><span>Lớp ' + grade + '</span></nav>' +
      profileBar(p) +
      '<div class="page-head"><div><span class="eyebrow">' + info.emoji + ' Lớp ' + grade + '</span><h1 style="margin:0">Chọn môn học</h1>' +
      '<p>' + ui.esc(info.desc) + ' • Học kỳ 1 và học kỳ 2</p></div>' +
      '<a class="btn btn-ghost" href="#/hoc/' + p.id + '">Đổi lớp</a></div>' +
      '<div class="grid grid-2">' + cfg.subjects.map(s => {
        const st = subjectStats(p.id, grade, s.id);
        const topics = d.topics.filter(t => t.grade === grade && t.subjectId === s.id);
        return '<a class="card card-link" href="#/hoc/' + p.id + '/' + grade + '/' + s.id + '">' +
          '<div class="flex items-center gap1"><img class="subject-tile" src="assets/img/' + (SUBJECT_ICON[s.id] || 'icon-topic-reading.png') + '" alt="" width="64" height="64">' +
          '<div><h2 style="margin:0;font-size:1.4rem">' + s.name + '</h2><p class="card-sub">' + topics.length + ' chủ đề • ' + st.total + ' bài học</p></div></div>' +
          '<div class="pill-row" style="margin-top:12px"><span class="chip">' + CHIP_ICON.calendar + 'HK1 + HK2</span><span class="chip">' + CHIP_ICON.lessons + st.done + '/' + st.total + ' bài</span><span class="chip">' + CHIP_ICON.percent + st.avg + '%</span></div>' +
          ui.progress(st.pct, 'green') +
          '<div class="mt2"><span class="btn btn-primary btn-sm">Vào học →</span></div></a>';
      }).join('') + '</div></div></div>';
  }

  function topicsRender(ctx) {
    const p = profileOf(ctx);
    const grade = Number(ctx.params.grade);
    const subjectId = ctx.params.subject;
    HCM.auth.requireAccess(user(), grade);
    const info = ui.gradeInfo(grade);
    const subj = ui.subjectInfo(subjectId);
    const d = db();
    const topics = d.topics.filter(t => t.grade === grade && t.subjectId === subjectId)
      .sort((a, b) => a.semester - b.semester || a.order - b.order);
    const prog = HCM.auth.progressFor(p.id);

    function topicCard(t) {
      const lessons = d.lessons.filter(l => l.topicId === t.id).sort((a, b) => a.order - b.order);
      const done = lessons.filter(l => prog.some(x => x.lessonId === l.id && x.completedAt)).length;
      const pct = lessons.length ? Math.round(done / lessons.length * 100) : 0;
      return '<a class="card card-link topic-card" href="#/hoc/' + p.id + '/' + grade + '/' + subjectId + '/' + t.id + '">' +
        '<div class="flex items-center gap1"><img class="topic-3d" src="' + ui.topicIconFile(t.icon) + '" alt="" width="34" height="34">' +
        '<h3 class="card-title" style="margin:0">' + ui.esc(t.title) + '</h3>' +
        '<span class="ml-auto chip">' + done + '/' + lessons.length + '</span></div>' +
        '<p class="card-sub" style="margin:8px 0 10px">' + ui.esc(t.description || 'Bài học theo chủ đề.') + '</p>' +
        '<div class="flex justify-between tiny muted"><span>Học kỳ ' + t.semester + ' • ' + lessons.length + ' bài • 20 câu/bài</span><span>' + pct + '%</span></div>' +
        ui.progress(pct, 'gold') +
        '</a>';
    }

    const sem1 = topics.filter(t => t.semester === 1);
    const sem2 = topics.filter(t => t.semester === 2);
    return '<div class="page learn-page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span>' +
      '<a href="#/hoc/' + p.id + '/' + grade + '">' + ui.esc(ui.gradeLabel(grade)) + '</a><span>›</span><span>' + subj.name + '</span></nav>' +
      profileBar(p) +
      '<div class="page-head"><div><span class="eyebrow">' + info.emoji + ' ' + ui.esc(ui.gradeLabel(grade)) + ' • ' + subj.emoji + ' ' + subj.name + '</span>' +
      '<h1 style="margin:0">Chủ đề học tập</h1><p>Chọn một chủ đề để xem các bài học bên trong.</p></div>' +
      '<a class="btn btn-ghost" href="#/hoc/' + p.id + '/' + grade + '">← Đổi môn</a></div>' +
      (topics.length === 0 ? ui.emptyState({ emoji: '📚', title: 'Chủ đề đang được cập nhật', text: 'Nội dung môn này sẽ sớm có mặt.' })
        : (sem1.length ? '<div class="semester-label">📗 Học kỳ 1</div><div class="grid grid-2" style="margin-bottom:22px">' + sem1.map(topicCard).join('') + '</div>' : '') +
        (sem2.length ? '<div class="semester-label">📘 Học kỳ 2</div><div class="grid grid-2">' + sem2.map(topicCard).join('') + '</div>' : '')) +
      '</div></div>';
  }

  function lessonsRender(ctx) {
    const p = profileOf(ctx);
    const grade = Number(ctx.params.grade);
    const subjectId = ctx.params.subject;
    const topicId = ctx.params.topicId;
    HCM.auth.requireAccess(user(), grade);
    const d = db();
    const topic = d.topics.find(t => t.id === topicId);
    if (!topic || topic.grade !== grade || topic.subjectId !== subjectId) throw new HCM.auth.AuthError('Không tìm thấy chủ đề.', 'NOT_FOUND');
    const lessons = d.lessons.filter(l => l.topicId === topic.id).sort((a, b) => a.order - b.order);

    return '<div class="page learn-page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span>' +
      '<a href="#/hoc/' + p.id + '/' + grade + '/' + subjectId + '">' + subjectName(subjectId) + ' • ' + ui.esc(ui.gradeLabel(grade)) + '</a><span>›</span><span>' + ui.esc(topic.title) + '</span></nav>' +
      profileBar(p) +
      '<div class="page-head"><div><span class="eyebrow">' + ui.esc(topic.icon) + ' Học kỳ ' + topic.semester + '</span>' +
      '<h1 style="margin:0">' + ui.esc(topic.title) + '</h1><p>' + ui.esc(topic.description || '') + ' • ' + lessons.length + ' bài • 20 câu mỗi bài</p></div>' +
      '<a class="btn btn-ghost" href="#/hoc/' + p.id + '/' + grade + '/' + subjectId + '">← Chủ đề khác</a></div>' +
      '<div class="grid">' + (lessons.length ? lessons.map((l, i) => {
        const pr = HCM.auth.progressForLesson(p.id, l.id);
        const qn = HCM.auth.publicQuestions(l.id).length;
        return '<a class="lesson-row" href="#/hoc/' + p.id + '/bai/' + l.id + '">' +
          '<span class="lesson-index' + (pr && pr.completedAt ? ' done' : '') + '">' + (pr && pr.completedAt ? '✓' : (i + 1)) + '</span>' +
          '<div style="flex:1"><div class="row-title">' + ui.esc(l.title) + '</div>' +
          '<div class="row-sub">' + ui.esc(l.summary || 'Bài học tương tác') + '</div></div>' +
          '<div class="lesson-side"><span class="chip">' + qn + ' câu hỏi</span>' +
          (pr ? '<span class="badge ' + (pr.bestPercent >= 80 ? 'badge-green' : 'badge-gold') + '">' + pr.bestPercent + '%</span>' : '') +
          '<span class="btn btn-sm ' + (pr ? 'btn-soft' : 'btn-primary') + '">' + (pr ? 'Học lại' : 'Vào học') + '</span></div></a>';
      }).join('') : ui.emptyState({ emoji: '📖', title: 'Chưa có bài học', text: 'Chủ đề này đang được biên soạn.' })) + '</div>' +
      '</div></div>';
  }

  function findLesson(id) {
    return db().lessons.find(l => l.id === id) || null;
  }

  function lessonRender(ctx) {
    const p = profileOf(ctx);
    const lesson = findLesson(ctx.params.lessonId);
    if (!lesson) throw new HCM.auth.AuthError('Không tìm thấy bài học.', 'NOT_FOUND');
    HCM.auth.requireAccess(user(), lesson.grade);
    const topic = db().topics.find(t => t.id === lesson.topicId);
    const questions = HCM.auth.publicQuestions(lesson.id);
    const pr = HCM.auth.progressForLesson(p.id, lesson.id);
    return '<div class="page learn-page"><div class="container lesson-shell">' +
      '<nav class="breadcrumb"><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span>' +
      '<a href="#/hoc/' + p.id + '/' + lesson.grade + '/' + lesson.subjectId + '">' + subjectName(lesson.subjectId) + ' lớp ' + lesson.grade + '</a><span>›</span>' +
      '<a href="#/hoc/' + p.id + '/' + lesson.grade + '/' + lesson.subjectId + '/' + lesson.topicId + '">' + ui.esc(topic ? topic.title : 'Chủ đề') + '</a><span>›</span><span>Bài học</span></nav>' +
      '<div class="lesson-card">' +
      '<div class="flex justify-between items-center flex-wrap gap1">' +
      '<div class="pill-row"><span class="chip">' + subjectEmoji(lesson.subjectId) + ' ' + subjectName(lesson.subjectId) + '</span>' +
      '<span class="chip">🏫 ' + ui.esc(ui.gradeLabel(lesson.grade)) + '</span><span class="chip">📅 Học kỳ ' + lesson.semester + '</span>' +
      '<span class="chip">❓ ' + questions.length + ' câu hỏi</span></div>' +
      (pr ? '<span class="badge badge-green">Đã học • tốt nhất ' + pr.bestPercent + '%</span>' : '<span class="badge badge-gold">Chưa làm bài</span>') +
      '</div>' +
      '<h1 style="margin:10px 0 6px">' + ui.esc(lesson.title) + '</h1>' +
      '<p class="muted" style="margin-bottom:18px">' + ui.esc(lesson.summary || '') + '</p>' +
      '<div class="lesson-content">' + ui.lessonContent(lesson.content) + '</div>' +
      '<div class="quiz-actions">' +
      '<a class="btn btn-ghost" href="#/hoc/' + p.id + '/' + lesson.grade + '/' + lesson.subjectId + '/' + lesson.topicId + '">← Danh sách bài</a>' +
      '<a class="btn btn-gold btn-lg" href="#/hoc/' + p.id + '/bai/' + lesson.id + '/luyen-tap">' + (pr ? 'Luyện tập lại' : 'Bắt đầu luyện tập') + ' →</a>' +
      '</div></div></div></div>';
  }

  /* ---------- luyện tập ---------- */
  function normalizeText(s) {
    return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ');
  }
  function sameAnswer(given, accepted) {
    const g = normalizeText(given);
    if (!g) return false;
    return accepted.some(a => {
      const x = normalizeText(a);
      if (g === x) return true;
      const ng = Number(g.replace(',', '.'));
      const nx = Number(x.replace(',', '.'));
      return !isNaN(ng) && !isNaN(nx) && ng === nx;
    });
  }

  function prepareQuestion(q) {
    const vm = { q, options: null, correctIdx: -1, rightOptions: null, pool: null };
    if (q.type === 'single') {
      const idx = U.shuffle(q.options.map((_, i) => i));
      vm.options = idx.map(i => q.options[i]);
      vm.correctIdx = idx.indexOf(q.correct);
    } else if (q.type === 'match') {
      vm.rightOptions = U.shuffle(q.pairs.map(p => p.right));
    } else if (q.type === 'order') {
      vm.pool = U.shuffle(q.items);
    }
    return vm;
  }

  const TYPE_LABEL = {
    single: 'Chọn đáp án đúng', truefalse: 'Đúng hay sai', fill: 'Điền vào chỗ trống',
    match: 'Nối hai vế', order: 'Sắp xếp thứ tự'
  };

  function questionBody(vm, idx, resp) {
    const q = vm.q;
    const checked = resp && resp.checked;
    const sel = resp ? resp.value : null;
    let html = '';
    if (q.passage) html += '<div class="content-passage" style="margin-bottom:14px">' + ui.nl2br(q.passage) + '</div>';
    html += '<div class="quiz-prompt">' + ui.nl2br(q.prompt) + '</div>';
    if (q.type === 'single') {
      html += '<div class="answers">' + vm.options.map((o, i) => {
        let cls = 'answer-btn';
        if (!checked && sel === i) cls += ' selected';
        if (checked) {
          if (i === vm.correctIdx) cls += ' correct';
          else if (sel === i) cls += ' wrong';
        }
        return '<button type="button" class="' + cls + '" data-opt="' + i + '"' + (checked ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + String.fromCharCode(65 + i) + '</span><span>' + ui.esc(o) + '</span></button>';
      }).join('') + '</div>';
    } else if (q.type === 'truefalse') {
      html += '<div class="answers two">' +
        [true, false].map(v => {
          let cls = 'answer-btn';
          if (!checked && sel === v) cls += ' selected';
          if (checked) {
            if (v === q.answer) cls += ' correct';
            else if (sel === v) cls += ' wrong';
          }
          return '<button type="button" class="' + cls + '" data-tf="' + v + '"' + (checked ? ' disabled' : '') + '>' +
            '<span style="font-size:1.3rem">' + (v ? '✅' : '❌') + '</span><span>' + (v ? 'Đúng' : 'Sai') + '</span></button>';
        }).join('') + '</div>';
    } else if (q.type === 'fill') {
      html += '<div class="fill-row"><input class="input fill-input" id="fill-input" type="text" ' +
        'placeholder="Nhập đáp án…" value="' + ui.esc(sel == null ? '' : sel) + '"' + (checked ? ' disabled' : '') +
        ' autocomplete="off" style="max-width:340px;font-size:1.15rem;font-weight:800">' +
        (!checked ? '<button type="button" class="btn btn-soft" id="fill-hint-btn">💡 Gợi ý</button>' : '') + '</div>' +
        (q.hint && !checked ? '<div class="tiny muted" id="fill-hint" style="margin-top:8px;display:none">💡 ' + ui.esc(q.hint) + '</div>' : '');
    } else if (q.type === 'match') {
      html += '<div class="grid" style="gap:9px">' + q.pairs.map((pair, i) => {
        const val = sel && sel[i] != null ? sel[i] : '';
        return '<div class="flex items-center gap1 flex-wrap" style="background:#f7fbff;border:2px solid var(--line);border-radius:14px;padding:10px 12px">' +
          '<span style="flex:1;min-width:120px;font-weight:800">' + ui.esc(pair.left) + '</span>' +
          '<span class="muted">↔</span>' +
          '<select class="input match-select" data-mi="' + i + '" style="max-width:230px"' + (checked ? ' disabled' : '') + '>' +
          '<option value="">— Chọn vế phải —</option>' +
          vm.rightOptions.map(r => '<option value="' + ui.esc(r) + '"' + (val === r ? ' selected' : '') + '>' + ui.esc(r) + '</option>').join('') +
          '</select></div>';
      }).join('') + '</div>';
    } else if (q.type === 'order') {
      const chosen = Array.isArray(sel) ? sel : [];
      html += '<p class="tiny muted" style="margin:0 0 8px">Chạm vào từng thẻ để xếp theo thứ tự đúng. Chạm lại thẻ đã chọn để bỏ ra.</p>' +
        '<div class="order-strip" style="min-height:56px;display:flex;gap:8px;flex-wrap:wrap;padding:10px;border:2px dashed var(--line-strong);border-radius:14px;background:#fbfdff">' +
        (chosen.length ? chosen.map((it, i) => '<button type="button" class="btn btn-soft btn-sm order-picked" data-unpick="' + i + '"' + (checked ? ' disabled' : '') + '>' +
          (i + 1) + '. ' + ui.esc(it) + ' ✕</button>').join('') : '<span class="muted tiny">Thứ tự bé chọn sẽ hiện ở đây…</span>') +
        '</div><div class="order-pool" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">' +
        vm.pool.map(it => {
          const used = chosen.includes(it);
          return '<button type="button" class="btn btn-ghost btn-sm" data-pick="' + ui.esc(it) + '"' + (used || checked ? ' disabled' : '') + '>' + ui.esc(it) + '</button>';
        }).join('') + '</div>';
    }
    return html;
  }

  function hasResponse(vm, resp) {
    if (!resp) return false;
    const v = resp.value;
    if (vm.q.type === 'match') return Array.isArray(v) && v.length === vm.q.pairs.length && v.every(x => x != null && x !== '');
    if (vm.q.type === 'order') return Array.isArray(v) && v.length === vm.q.items.length;
    return v !== null && v !== undefined && String(v).trim() !== '';
  }

  function evaluate(vm, resp) {
    const q = vm.q;
    const v = resp.value;
    if (q.type === 'single') return v === vm.correctIdx;
    if (q.type === 'truefalse') return v === q.answer;
    if (q.type === 'fill') return sameAnswer(v, q.answers);
    if (q.type === 'match') return q.pairs.every((pair, i) => normalizeText(v[i]) === normalizeText(pair.right));
    if (q.type === 'order') return Array.isArray(v) && v.length === q.items.length && v.every((it, i) => it === q.items[i]);
    return false;
  }

  function expectedText(vm) {
    const q = vm.q;
    if (q.type === 'single') return vm.options[vm.correctIdx];
    if (q.type === 'truefalse') return q.answer ? 'Đúng' : 'Sai';
    if (q.type === 'fill') return q.answers.join(' hoặc ');
    if (q.type === 'match') return q.pairs.map(p => p.left + ' ↔ ' + p.right).join('; ');
    if (q.type === 'order') return q.items.map((x, i) => (i + 1) + '. ' + x).join(' → ');
    return '';
  }

  function questionSpeech(vm) {
    const q = vm.q;
    return (q.passage ? q.passage + '. ' : '') + (q.prompt || '');
  }

  function quizRender(ctx) {
    const p = profileOf(ctx);
    const lesson = findLesson(ctx.params.lessonId);
    if (!lesson) throw new HCM.auth.AuthError('Không tìm thấy bài học.', 'NOT_FOUND');
    HCM.auth.requireAccess(user(), lesson.grade);
    const questions = HCM.auth.publicQuestions(lesson.id);
    const topic = db().topics.find(t => t.id === lesson.topicId);
    if (!questions.length) {
      return '<div class="page learn-page"><div class="container lesson-shell">' +
        ui.emptyState({
          emoji: '🧩', title: 'Bài này chưa có câu hỏi', text: 'Quản trị viên đang bổ sung bài tập cho bài học này.',
          action: '<a class="btn btn-primary" href="#/hoc/' + p.id + '/bai/' + lesson.id + '">← Về bài học</a>'
        }) + '</div></div>';
    }
    return '<div class="page learn-page"><div class="container quiz-shell">' +
      '<nav class="breadcrumb"><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span>' +
      '<a href="#/hoc/' + p.id + '/bai/' + lesson.id + '">' + ui.esc(lesson.title) + '</a><span>›</span><span>Luyện tập</span></nav>' +
      '<div class="flex items-center gap1 flex-wrap" style="margin-bottom:12px">' + ui.avatar(p, 'sm') +
      '<div><strong>' + ui.esc(p.name) + '</strong><div class="tiny muted">' + subjectName(lesson.subjectId) + ' • ' + ui.esc(ui.gradeLabel(lesson.grade)) + ' • ' + ui.esc(topic ? topic.title : '') + '</div></div>' +
      '<a class="btn btn-ghost btn-sm ml-auto" href="#/hoc/' + p.id + '/bai/' + lesson.id + '">Thoát</a></div>' +
      '<div id="quiz-root"></div></div></div>';
  }

  function quizMount(root, ctx) {
    const p = profileOf(ctx);
    const lesson = findLesson(ctx.params.lessonId);
    const questions = HCM.auth.publicQuestions(lesson.id);
    const vms = questions.map(prepareQuestion);
    const holder = root.querySelector('#quiz-root');
    let spokenIndex = -1;
    const state = {
      index: 0,
      responses: vms.map(() => ({ value: null, checked: false, ok: false })),
      score: 0,
      finished: false,
      commit: null,
      commitError: null
    };

    function current() { return vms[state.index]; }
    function currentResp() { return state.responses[state.index]; }

    function shell(inner) {
      const v = current();
      return '<div class="quiz-top"><div class="quiz-progress"><div class="flex justify-between tiny muted"><span>Câu ' + (state.index + 1) + ' / ' + vms.length + '</span>' +
        '<span>' + (TYPE_LABEL[v.q.type] || 'Câu hỏi') + '</span></div>' +
        '<div class="bar"><i style="width:' + Math.round((state.index / vms.length) * 100) + '%"></i></div></div>' +
        '<span class="chip">⭐ ' + state.score + ' đúng</span></div>' +
        '<div class="quiz-audio">' +
        '<button type="button" class="btn btn-soft btn-sm" id="quiz-speak">🔊 Đọc câu hỏi</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="quiz-sound" aria-pressed="' + HCM.voice.enabled + '">' +
        (HCM.voice.enabled ? '🔇 Tắt tiếng' : '🔈 Bật tiếng') + '</button></div>' +
        '<div class="quiz-card"><span class="quiz-type">' + (TYPE_LABEL[v.q.type] || 'Câu hỏi') + '</span>' +
        questionBody(v, state.index, currentResp()) +
        '<div id="quiz-feedback"></div>' +
        '<div class="quiz-actions"><div class="tiny muted">' + (currentResp().checked ? 'Xem giải thích rồi bấm tiếp tục nhé!' : 'Chọn đáp án rồi bấm “Kiểm tra”.') + '</div>' +
        '<div class="flex gap1">' +
        (currentResp().checked ? '' : '<button class="btn btn-gold" type="button" id="quiz-check" disabled>Kiểm tra</button>') +
        (currentResp().checked ? '<button class="btn btn-primary" type="button" id="quiz-next">' + (state.index === vms.length - 1 ? 'Xem kết quả →' : 'Câu tiếp theo →') + '</button>' : '') +
        '</div></div></div>';
    }

    function render() {
      if (state.finished) return;
      holder.innerHTML = shell();
      const checkBtn = holder.querySelector('#quiz-check');
      const updateCheck = () => { if (checkBtn) checkBtn.disabled = !hasResponse(current(), currentResp()); };
      // preserve fill value into state
      const fill = holder.querySelector('#fill-input');
      if (fill) {
        fill.addEventListener('input', () => { currentResp().value = fill.value; updateCheck(); });
        fill.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (!checkBtn.disabled) checkBtn.click(); } });
      }
      const hintBtn = holder.querySelector('#fill-hint-btn');
      if (hintBtn) hintBtn.addEventListener('click', () => {
        const hid = holder.querySelector('#fill-hint');
        if (hid) hid.style.display = 'block';
        hintBtn.disabled = true;
      });
      const speakBtn = holder.querySelector('#quiz-speak');
      if (speakBtn) speakBtn.addEventListener('click', () => {
        HCM.voice.speak(questionSpeech(current()));
      });
      const soundBtn = holder.querySelector('#quiz-sound');
      if (soundBtn) soundBtn.addEventListener('click', () => {
        const on = HCM.voice.toggle();
        soundBtn.textContent = on ? '🔇 Tắt tiếng' : '🔈 Bật tiếng';
        soundBtn.setAttribute('aria-pressed', String(on));
        if (on) HCM.voice.speak(questionSpeech(current()));
      });
      if (state.index !== spokenIndex) {
        spokenIndex = state.index;
        HCM.voice.stop();
        setTimeout(() => {
          if (!state.finished && state.index === spokenIndex) HCM.voice.speak(questionSpeech(current()));
        }, 420);
      }
      updateCheck();
    }

    function pickAnswer(target) {
      const resp = currentResp();
      if (resp.checked) return;
      const v = current();
      if (target.dataset.opt != null) resp.value = Number(target.dataset.opt);
      else if (target.dataset.tf != null) resp.value = target.dataset.tf === 'true';
      else if (target.dataset.pick != null) {
        const it = target.dataset.pick;
        const arr = Array.isArray(resp.value) ? resp.value : [];
        if (!arr.includes(it) && arr.length < v.q.items.length) arr.push(it);
        resp.value = arr;
      } else if (target.dataset.unpick != null) {
        const i = Number(target.dataset.unpick);
        const arr = Array.isArray(resp.value) ? resp.value.slice() : [];
        arr.splice(i, 1);
        resp.value = arr;
      }
      render();
    }

    function check() {
      const resp = currentResp();
      if (!hasResponse(current(), resp)) return;
      const ok = evaluate(current(), resp);
      resp.checked = true;
      resp.ok = ok;
      if (ok) state.score += 1;
      HCM.voice.stop();
      if (ok) HCM.sfx.applause();
      const fb = holder.querySelector('#quiz-feedback');
      if (fb) {
        fb.innerHTML = '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><strong>' + (ok ? '🎉 Chính xác!' : '🙂 Chưa đúng rồi!') + '</strong>' +
          '<p style="margin:6px 0 0">' + ui.nl2br(current().q.explanation || '') + '</p>' +
          (!ok ? '<p class="tiny" style="margin:6px 0 0">Đáp án đúng: <b>' + ui.esc(expectedText(current())) + '</b></p>' : '') + '</div>';
      }
      // re-render body with checked states but keep feedback
      const card = holder.querySelector('.quiz-card');
      if (card) {
        const fbHtml = fb ? fb.innerHTML : '';
        card.innerHTML = '<span class="quiz-type">' + (TYPE_LABEL[current().q.type] || 'Câu hỏi') + '</span>' +
          questionBody(current(), state.index, resp) +
          '<div id="quiz-feedback">' + fbHtml + '</div>' +
          '<div class="quiz-actions"><div class="tiny muted">' + (resp.ok ? 'Giỏi lắm! Bé bấm tiếp tục nhé.' : 'Đọc giải thích để nhớ bài hơn nhé.') + '</div>' +
          '<button class="btn btn-primary" type="button" id="quiz-next">' + (state.index === vms.length - 1 ? 'Xem kết quả →' : 'Câu tiếp theo →') + '</button></div>';
      }
      const top = holder.querySelector('.quiz-top .chip');
      if (top) top.textContent = '⭐ ' + state.score + ' đúng';
    }

    function next() {
      if (state.index === vms.length - 1) return finish();
      state.index += 1;
      render();
    }

    function finish() {
      state.finished = true;
      HCM.voice.stop();
      try {
        state.commit = HCM.auth.completeQuiz(user(), p.id, lesson.id, { score: state.score, max: vms.length });
      } catch (ex) {
        state.commitError = ex.message;
      }
      renderResult();
    }

    function renderResult() {
      const max = vms.length;
      const pct = Math.round((state.score / max) * 100);
      const stars = ui.starsForPercent(pct);
      const commit = state.commit;
      const wrong = vms.map((v, i) => ({ v, resp: state.responses[i] })).filter(x => !x.resp.ok);
      const nextLesson = (function () {
        const siblings = db().lessons.filter(l => l.topicId === lesson.topicId).sort((a, b) => a.order - b.order);
        const idx = siblings.findIndex(l => l.id === lesson.id);
        return idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
      })();
      holder.innerHTML = '<div class="result-card">' +
        '<div class="result-emoji">' + (pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '👍' : '💪') + '</div>' +
        '<h2 style="margin:4px 0">' + (pct >= 90 ? 'Xuất sắc lắm!' : pct >= 70 ? 'Làm tốt lắm!' : pct >= 50 ? 'Cố gắng thêm nhé!' : 'Mình luyện lại nhé!') + '</h2>' +
        '<p class="muted" style="margin:0">' + ui.esc(lesson.title) + '</p>' +
        '<div class="result-score">' + state.score + '<span style="font-size:1rem;color:var(--muted)">/' + max + ' câu</span></div>' +
        ui.stars(stars) +
        '<div class="result-meta"><span class="chip">💯 ' + pct + '%</span>' +
        (commit ? '<span class="chip">🪙 +' + commit.coins + ' xu</span>' : '') +
        (commit && commit.isFirst ? '<span class="chip">🌟 Lần đầu hoàn thành</span>' : '') +
        (commit && commit.bestPercent > commit.prevBest ? '<span class="chip">📈 Kỷ lục mới</span>' : '') +
        '</div>' +
        (commit && commit.missionAwards && commit.missionAwards.length
          ? '<div class="alert alert-success" style="text-align:left">🎁 Hoàn thành nhiệm vụ: ' + commit.missionAwards.map(m => m.name + ' (+' + m.coins + ' xu)').join(', ') + '</div>' : '') +
        (state.commitError ? '<div class="alert alert-warn" style="text-align:left">Kết quả hiển thị nhưng chưa lưu: ' + ui.esc(state.commitError) + '</div>' : '') +
        (wrong.length ? '<div style="text-align:left;margin:16px 0"><h4>Cần ôn lại ' + wrong.length + ' câu:</h4>' +
          wrong.map(x => '<div class="card-soft" style="padding:12px;margin-bottom:8px"><div style="font-weight:800">' + ui.nl2br(x.v.q.prompt) + '</div>' +
            '<div class="tiny" style="margin-top:4px">Đáp án đúng: <b>' + ui.esc(expectedText(x.v)) + '</b></div>' +
            (x.v.q.explanation ? '<div class="tiny muted" style="margin-top:2px">' + ui.esc(x.v.q.explanation) + '</div>' : '') + '</div>').join('') + '</div>' : '') +
        '<div class="result-actions" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
        '<button class="btn btn-soft" type="button" data-retry>🔄 Làm lại</button>' +
        '<a class="btn btn-ghost" href="#/hoc/' + p.id + '/' + lesson.grade + '/' + lesson.subjectId + '/' + lesson.topicId + '">📚 Về chủ đề</a>' +
        (nextLesson ? '<a class="btn btn-gold" href="#/hoc/' + p.id + '/bai/' + nextLesson.id + '">Bài tiếp theo →</a>' : '<a class="btn btn-gold" href="#/hoc/' + p.id + '/ket-qua">Xem kết quả học tập</a>') +
        '</div></div>';
    }

    holder.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (!t || !holder.contains(t)) return;
      if (t.id === 'quiz-check') return check();
      if (t.id === 'quiz-next') return next();
      if (t.dataset.retry != null) {
        state.index = 0;
        state.score = 0;
        state.finished = false;
        state.commit = null;
        state.commitError = null;
        state.responses = vms.map(() => ({ value: null, checked: false, ok: false }));
        return render();
      }
      if (t.dataset.opt != null || t.dataset.tf != null || t.dataset.pick != null || t.dataset.unpick != null) pickAnswer(t);
    });

    holder.addEventListener('change', e => {
      const sel = e.target.closest('.match-select');
      if (!sel) return;
      const resp = currentResp();
      if (resp.checked) return;
      const arr = Array.isArray(resp.value) ? resp.value.slice() : new Array(current().q.pairs.length).fill('');
      arr[Number(sel.dataset.mi)] = sel.value;
      resp.value = arr;
      const btn = holder.querySelector('#quiz-check');
      if (btn) btn.disabled = !hasResponse(current(), resp);
    });

    render();
  }

  /* ---------- kết quả ---------- */
  function resultsRender(ctx) {
    const u = user();
    const p = profileOf(ctx);
    const d = db();
    const stats = HCM.auth.statsFor(p.id);
    const prog = HCM.auth.progressFor(p.id).slice().sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    const rows = prog.map(pr => {
      const l = d.lessons.find(x => x.id === pr.lessonId);
      return l ? { pr, l } : null;
    }).filter(Boolean);

    return '<div class="page learn-page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span><span>Kết quả</span></nav>' +
      profileBar(p) +
      '<div class="page-head"><div><h1 style="margin:0">Kết quả học tập</h1><p>Tiến độ chi tiết của ' + ui.esc(p.name) + '.</p></div>' +
      '<a class="btn btn-ghost" href="#/app/thanh-tich/' + p.id + '">🏆 Xem thành tích</a></div>' +
      '<div class="grid grid-4" style="margin-bottom:20px">' +
      '<div class="stat-card"><div class="label">✅ Bài hoàn thành</div><div class="value">' + stats.completedLessons + '</div><div class="sub">trên ' + stats.totalLessons + ' bài</div></div>' +
      '<div class="stat-card"><div class="label">💯 Điểm trung bình</div><div class="value">' + stats.avgPercent + '%</div><div class="sub">tính theo điểm tốt nhất</div></div>' +
      '<div class="stat-card"><div class="label">🔁 Lượt luyện tập</div><div class="value">' + stats.attempts + '</div><div class="sub">tất cả bài</div></div>' +
      '<div class="stat-card"><div class="label">🪙 Xu hiện có</div><div class="value">' + (p.coins || 0) + '</div><div class="sub">tổng kiếm ' + (p.coinsEarned || 0) + '</div></div>' +
      '</div>' +
      '<div class="grid grid-2" style="margin-bottom:20px">' + d.grades.filter(g => HCM.auth.hasAccess(u.id, g.grade)).map(g => {
        const info = ui.gradeInfo(g.grade);
        return '<div class="card"><div class="flex justify-between"><h3 style="margin:0">' + g.emoji + ' ' + ui.esc(ui.gradeLabel(g.grade)) + '</h3><span class="chip">' + ui.esc(info.desc) + '</span></div>' +
          cfg.subjects.map(s => {
            const st = subjectStats(p.id, g.grade, s.id);
            return '<div style="margin-top:12px"><div class="flex justify-between tiny"><span><b>' + s.emoji + ' ' + s.name + '</b></span><span class="muted">' + st.done + '/' + st.total + ' bài • TB ' + st.avg + '%</span></div>' +
              ui.progress(st.pct, s.id === 'toan' ? '' : 'gold') + '</div>';
          }).join('') + '</div>';
      }).join('') + '</div>' +
      '<div class="card"><div class="section-head" style="margin-bottom:12px"><h3 style="margin:0">Lịch sử luyện tập</h3>' +
      '<a class="btn btn-link btn-sm" href="#/hoc/' + p.id + '">Học tiếp →</a></div>' +
      (rows.length ? '<div class="table-wrap"><table class="table"><thead><tr><th>Bài học</th><th>Điểm tốt nhất</th><th>Số lần</th><th>Cập nhật</th><th></th></tr></thead><tbody>' +
        rows.map(r => '<tr><td><b>' + ui.esc(r.l.title) + '</b><div class="tiny muted">' + subjectName(r.l.subjectId) + ' • ' + ui.esc(ui.gradeLabel(r.l.grade)) + '</div></td>' +
          '<td><span class="badge ' + (r.pr.bestPercent >= 80 ? 'badge-green' : 'badge-gold') + '">' + r.pr.bestPercent + '%</span></td>' +
          '<td>' + r.pr.attempts + '</td><td class="nowrap">' + ui.date(r.pr.updatedAt, true) + '</td>' +
          '<td><a class="btn btn-xs btn-soft" href="#/hoc/' + p.id + '/bai/' + r.l.id + '/luyen-tap">Luyện lại</a></td></tr>').join('') +
        '</tbody></table></div>' : '<p class="muted" style="margin:0">Bé chưa hoàn thành bài luyện tập nào. Hãy bắt đầu bài học đầu tiên nhé!</p>') +
      '</div></div></div>';
  }

  HCM.views = HCM.views || {};
  HCM.views.learn = {
    hub: { render: hubRender },
    subjects: { render: subjectsRender },
    topics: { render: topicsRender },
    lessons: { render: lessonsRender },
    lesson: { render: lessonRender },
    quiz: { render: quizRender, mount: quizMount },
    results: { render: resultsRender }
  };
})();
