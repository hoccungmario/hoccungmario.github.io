/* Lớp lưu trữ dữ liệu của bản demo miễn phí (localStorage) */
(function () {
  'use strict';
  const HCM = window.HCM;
  const cfg = HCM.config;

  let state = null;
  let sandboxed = false;

  const DAILY_KEY = 'hcm.dailyBackup.v1';
  const CORRUPT_KEY = 'hcm.corruptBackup.v1';

  function nowIso() { return new Date().toISOString(); }

  function lsAvailable() {
    try {
      const k = '__hcm_test__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }

  function clone(obj) {
    return typeof structuredClone === 'function' ? structuredClone(obj) : JSON.parse(JSON.stringify(obj));
  }

  function buildCourses() {
    return [
      {
        id: 'g0', name: 'Khóa Tiền tiểu học', short: 'Tiền tiểu học',
        grades: [0], price: cfg.priceDefault,
        desc: 'Làm quen chữ cái, số đếm, hình khối và tư duy – hành trang vững vàng vào lớp 1.',
        emoji: '🧸', badge: 'Dành cho bé 4–6 tuổi', featured: false
      },
      {
        id: 'g12', name: 'Khóa Lớp 1 + Lớp 2', short: 'Lớp 1 & 2',
        grades: [1, 2], price: cfg.priceDefault,
        desc: 'Trọn bộ Toán và Tiếng Việt lớp 1, lớp 2 – cả học kỳ 1 và học kỳ 2.',
        emoji: '🐣', badge: 'Dành cho bé mới bắt đầu', featured: true
      },
      {
        id: 'g34', name: 'Khóa Lớp 3 + Lớp 4', short: 'Lớp 3 & 4',
        grades: [3, 4], price: cfg.priceDefault,
        desc: 'Trọn bộ Toán và Tiếng Việt lớp 3, lớp 4 – cả học kỳ 1 và học kỳ 2.',
        emoji: '🦊', badge: 'Nâng cao tư duy', featured: false
      }
    ];
  }

  function buildGrades() {
    return [
      { grade: 0, name: 'Tiền tiểu học', emoji: '🧸', courseId: 'g0' },
      { grade: 1, name: 'Lớp 1', emoji: '🐣', courseId: 'g12' },
      { grade: 2, name: 'Lớp 2', emoji: '🐰', courseId: 'g12' },
      { grade: 3, name: 'Lớp 3', emoji: '🦊', courseId: 'g34' },
      { grade: 4, name: 'Lớp 4', emoji: '🦉', courseId: 'g34' }
    ];
  }

  function buildBase() {
    const curriculum = HCM.curriculum.build();
    return {
      meta: {
        version: cfg.dbVersion,
        createdAt: nowIso(),
        updatedAt: nowIso(),
        lastAutoBackup: null,
        lastExport: null
      },
      settings: clone(cfg.defaultSettings),
      courses: buildCourses(),
      subjects: [
        { id: 'toan', name: 'Toán', emoji: '🔢', color: '#2168d9' },
        { id: 'tiengviet', name: 'Tiếng Việt', emoji: '📖', color: '#d9741c' }
      ],
      grades: buildGrades(),
      users: [],
      student_profiles: [],
      topics: curriculum.topics,
      lessons: curriculum.lessons,
      questions: curriculum.questions,
      orders: [],
      payments: [],
      enrollments: [],
      learning_progress: [],
      game_scores: [],
      audit_logs: [],
      password_reset_requests: [],
      games: clone(cfg.games).map(g => Object.assign({ enabled: true, createdAt: nowIso() }, g)),
      throttle: {}
    };
  }

  async function seed() {
    const db = buildBase();
    const adminPass = await HCM.security.hashPassword(cfg.demo.adminPassword);
    const parentPass = await HCM.security.hashPassword(cfg.demo.parentPassword);
    const now = nowIso();

    const admin = {
      id: 'usr_admin_demo',
      email: cfg.demo.adminEmail,
      name: 'Quản trị viên Mario',
      phone: '0900000000',
      role: 'ADMIN',
      status: 'active',
      password: adminPass,
      contactVerified: true,
      termsAcceptedAt: now,
      privacyAcceptedAt: now,
      parentalConsentAt: now,
      createdAt: now,
      lastLoginAt: null
    };
    const parent = {
      id: 'usr_parent_demo',
      email: cfg.demo.parentEmail,
      name: 'Phụ huynh Demo',
      phone: '0912345678',
      role: 'PARENT',
      status: 'active',
      password: parentPass,
      contactVerified: true,
      termsAcceptedAt: now,
      privacyAcceptedAt: now,
      parentalConsentAt: now,
      createdAt: now,
      lastLoginAt: null
    };
    db.users.push(admin, parent);

    const defaultAvatar = id => ({ rabbit: '🐰', fox: '🦊' }[id] || '🐰');
    db.student_profiles.push(
      {
        id: 'prf_na_demo', parentId: parent.id, name: 'Bé Na', grade: 1,
        avatarId: 'rabbit', avatar: defaultAvatar('rabbit'),
        coins: 40, coinsEarned: 40, unlockedAvatars: ['rabbit', 'fox'],
        missions: { date: HCM.util.todayKey(), lessons: 0, games: 0, coins: 0, claimed: [] },
        createdAt: now
      },
      {
        id: 'prf_bin_demo', parentId: parent.id, name: 'Bé Bin', grade: 3,
        avatarId: 'fox', avatar: defaultAvatar('fox'),
        coins: 25, coinsEarned: 25, unlockedAvatars: ['rabbit', 'fox'],
        missions: { date: HCM.util.todayKey(), lessons: 0, games: 0, coins: 0, claimed: [] },
        createdAt: now
      }
    );

    const course12 = db.courses.find(c => c.id === 'g12');
    const course34 = db.courses.find(c => c.id === 'g34');
    [
      { course: course12, code: 'HCM-DEMO-0001', suffix: '01' },
      { course: course34, code: 'HCM-DEMO-0002', suffix: '02' }
    ].forEach(item => {
      const orderId = 'ord_demo_' + item.suffix;
      db.orders.push({
        id: orderId,
        code: item.code,
        userId: parent.id,
        courseId: item.course.id,
        amount: item.course.price,
        status: 'PAID',
        note: 'Đơn mẫu đã xác nhận',
        claimedPaidAt: now,
        claimCount: 1,
        paidAt: now,
        confirmedBy: admin.id,
        enrollmentId: 'enr_demo_' + item.suffix,
        createdAt: now,
        updatedAt: now
      });
      db.payments.push({
        id: 'pay_demo_' + item.suffix,
        orderId,
        amount: item.course.price,
        method: 'VIETQR',
        bankRef: 'DEMO-' + item.suffix,
        note: 'Xác nhận thanh toán mẫu',
        confirmedBy: admin.id,
        createdAt: now
      });
      db.enrollments.push({
        id: 'enr_demo_' + item.suffix,
        userId: parent.id,
        courseId: item.course.id,
        orderId,
        grantedAt: now,
        expiresAt: null,
        status: 'active'
      });
    });

    const lessons = db.lessons;
    const lesson1 = lessons.find(l => l.id === 'g1-toan-hk1-t1-l1');
    const lesson2 = lessons.find(l => l.id === 'g1-toan-hk1-t1-l2');
    const lesson3 = lessons.find(l => l.id === 'g3-tiengviet-hk1-t1-l1');
    [
      { profileId: 'prf_na_demo', lesson: lesson1, score: 3, max: 4 },
      { profileId: 'prf_na_demo', lesson: lesson2, score: 4, max: 4 },
      { profileId: 'prf_bin_demo', lesson: lesson3, score: 3, max: 4 }
    ].forEach((p, i) => {
      if (!p.lesson) return;
      db.learning_progress.push({
        id: 'prg_demo_' + i,
        profileId: p.profileId,
        lessonId: p.lesson.id,
        attempts: 1,
        bestScore: p.score,
        maxScore: p.max,
        bestPercent: Math.round((p.score / p.max) * 100),
        lastScore: p.score,
        lastMax: p.max,
        completedAt: now,
        updatedAt: now,
        history: [{ score: p.score, max: p.max, at: now }]
      });
    });

    db.game_scores.push(
      { id: 'gs_demo_1', profileId: 'prf_na_demo', gameId: 'whack', score: 18, level: 'normal', createdAt: now },
      { id: 'gs_demo_2', profileId: 'prf_na_demo', gameId: 'memory', score: 120, level: 'easy', createdAt: now },
      { id: 'gs_demo_3', profileId: 'prf_bin_demo', gameId: 'snake', score: 70, level: 'normal', createdAt: now }
    );

    db.audit_logs.push(
      { id: 'aud_demo_1', actorId: admin.id, actorEmail: admin.email, action: 'SEED_DATA', detail: 'Khởi tạo dữ liệu mẫu', createdAt: now },
      { id: 'aud_demo_2', actorId: admin.id, actorEmail: admin.email, action: 'PAYMENT_CONFIRM', detail: 'Xác nhận đơn ' + 'HCM-DEMO-0001' + ' – cấp quyền khóa Lớp 1 + Lớp 2', createdAt: now },
      { id: 'aud_demo_3', actorId: admin.id, actorEmail: admin.email, action: 'PAYMENT_CONFIRM', detail: 'Xác nhận đơn ' + 'HCM-DEMO-0002' + ' – cấp quyền khóa Lớp 3 + Lớp 4', createdAt: now }
    );

    return db;
  }

  function save() {
    if (sandboxed) return;
    if (!state) return;
    state.meta.updatedAt = nowIso();
    try {
      localStorage.setItem(cfg.dbKey, JSON.stringify(state));
    } catch (e) {
      console.error('Không lưu được dữ liệu', e);
      if (HCM.ui && HCM.ui.toast) HCM.ui.toast('Bộ nhớ trình duyệt đã đầy, không lưu được dữ liệu mới.', 'err');
    }
  }

  function invalidQuestion(q) {
    if (!q) return true;
    if (q.type === 'single') return !Array.isArray(q.options) || q.options.length < 2 || new Set(q.options).size !== q.options.length;
    if (q.type === 'match') {
      if (!Array.isArray(q.pairs) || q.pairs.some(p => !p || !p.left || !p.right)) return true;
      return new Set(q.pairs.map(p => p.right)).size !== q.pairs.length;
    }
    if (q.type === 'order') return !Array.isArray(q.items) || new Set(q.items).size !== q.items.length;
    if (q.type === 'fill') return !Array.isArray(q.answers) || !q.answers.length;
    return false;
  }

  function mergeCourses(state) {
    if (!Array.isArray(state.courses)) state.courses = [];
    if (!Array.isArray(state.grades)) state.grades = buildGrades();
    let added = false;
    buildCourses().forEach(c => {
      if (!state.courses.some(x => x.id === c.id)) {
        state.courses.push(clone(c));
        added = true;
      }
    });
    buildGrades().forEach(g => {
      if (!state.grades.some(x => x.grade === g.grade)) {
        state.grades.push(g);
        added = true;
      }
    });
    state.courses.sort((a, b) => ((a.grades && a.grades[0]) || 0) - ((b.grades && b.grades[0]) || 0));
    state.grades.sort((a, b) => a.grade - b.grade);
    if (added) save();
  }

  function mergeCurriculum(state) {
    if (!state.topics || !state.lessons || !state.questions) return;
    const fresh = HCM.curriculum.build();
    let added = 0;
    const topicIds = new Set(state.topics.map(t => t.id));
    fresh.topics.forEach(t => {
      if (!topicIds.has(t.id)) { state.topics.push(t); topicIds.add(t.id); added++; }
    });
    const lessonIds = new Set(state.lessons.map(l => l.id));
    fresh.lessons.forEach(l => {
      if (!lessonIds.has(l.id)) { state.lessons.push(l); lessonIds.add(l.id); added++; }
    });
    const questionMap = new Map(state.questions.map(q => [q.id, q]));
    fresh.questions.forEach(q => {
      const existing = questionMap.get(q.id);
      if (!existing) {
        state.questions.push(q);
        questionMap.set(q.id, q);
        added++;
      } else if (invalidQuestion(existing)) {
        Object.assign(existing, q);
        added++;
      }
    });
    if (added) save();
  }

  function mergeGames(state) {
    if (!Array.isArray(state.games)) state.games = [];
    let added = false;
    cfg.games.forEach(g => {
      if (!state.games.some(x => x.id === g.id)) {
        state.games.push(Object.assign({ enabled: true, createdAt: nowIso() }, clone(g)));
        added = true;
      }
    });
    if (added) save();
  }

  async function ensureReady() {
    if (!lsAvailable()) {
      throw new Error('Trình duyệt đang chặn localStorage. Hãy tắt chế độ ẩn danh hoặc mở bằng http/https.');
    }
    const raw = localStorage.getItem(cfg.dbKey);
    if (!raw) {
      state = await seed();
      save();
      makeDailyBackup();
      return state;
    }
    try {
      state = JSON.parse(raw);
      if (!state || !state.users || !state.meta) throw new Error('bad shape');
      if (state.meta.version !== cfg.dbVersion) state.meta.version = cfg.dbVersion;
      if (!state.settings) state.settings = clone(cfg.defaultSettings);
      if (!state.settings.qrImage) {
        state.settings.qrImage = cfg.defaultSettings.qrImage;
        if (state.settings.bankId === '970436' && state.settings.accountNo === '0000000000') {
          state.settings.bankId = cfg.defaultSettings.bankId;
          state.settings.bankName = cfg.defaultSettings.bankName;
          state.settings.accountNo = cfg.defaultSettings.accountNo;
          state.settings.accountName = cfg.defaultSettings.accountName;
          state.settings.demoBank = false;
        }
        save();
      }
      if (!state.password_reset_requests) state.password_reset_requests = [];
      if (!state.throttle) state.throttle = {};
      if (!state.games || !state.games.length) state.games = clone(cfg.games);
      // Bổ sung tài khoản admin demo nếu dữ liệu cũ thiếu
      if (!state.users.some(u => u.role === 'ADMIN')) {
        const pass = await HCM.security.hashPassword(cfg.demo.adminPassword);
        state.users.push({
          id: 'usr_admin_demo', email: cfg.demo.adminEmail, name: 'Quản trị viên Mario',
          phone: '0900000000', role: 'ADMIN', status: 'active', password: pass,
          contactVerified: true, createdAt: nowIso(), lastLoginAt: null
        });
        save();
      }
      mergeCourses(state);
      mergeCurriculum(state);
      mergeGames(state);
      makeDailyBackup();
      return state;
    } catch (e) {
      console.error(e);
      try {
        localStorage.setItem(CORRUPT_KEY, JSON.stringify({ at: nowIso(), raw }));
      } catch (_) { /* ignore */ }
      state = await seed();
      save();
      makeDailyBackup();
      return state;
    }
  }

  function makeDailyBackup() {
    if (sandboxed || !state) return;
    try {
      const today = HCM.util.todayKey();
      if (state.meta.lastAutoBackup === today) return;
      const payload = { at: nowIso(), day: today, version: state.meta.version, data: state };
      localStorage.setItem(DAILY_KEY, JSON.stringify(payload));
      state.meta.lastAutoBackup = today;
      save();
    } catch (e) {
      console.warn('Không tạo được bản sao lưu tự động', e);
    }
  }

  function get() {
    if (!state) throw new Error('Cơ sở dữ liệu chưa sẵn sàng.');
    return state;
  }

  function snapshot() {
    const d = get();
    return {
      meta: clone(d.meta),
      settings: clone(d.settings),
      courses: clone(d.courses),
      subjects: clone(d.subjects),
      grades: clone(d.grades),
      users: clone(d.users),
      student_profiles: clone(d.student_profiles),
      topics: clone(d.topics),
      lessons: clone(d.lessons),
      questions: clone(d.questions),
      orders: clone(d.orders),
      payments: clone(d.payments),
      enrollments: clone(d.enrollments),
      learning_progress: clone(d.learning_progress),
      game_scores: clone(d.game_scores),
      audit_logs: clone(d.audit_logs),
      password_reset_requests: clone(d.password_reset_requests),
      games: clone(d.games)
    };
  }

  async function sandbox(fn) {
    const original = state;
    const originalSandbox = sandboxed;
    state = clone(original);
    sandboxed = true;
    try {
      return await fn(state);
    } finally {
      state = original;
      sandboxed = originalSandbox;
    }
  }

  function exportFile() {
    const d = get();
    const payload = {
      app: cfg.brand,
      version: cfg.version,
      dbVersion: cfg.dbVersion,
      exportedAt: nowIso(),
      data: snapshot()
    };
    d.meta.lastExport = payload.exportedAt;
    save();
    return payload;
  }

  async function importFile(obj) {
    if (!obj || typeof obj !== 'object') throw new Error('Tệp sao lưu không hợp lệ.');
    const data = obj.data || obj;
    if (!data.meta || !Array.isArray(data.users) || !Array.isArray(data.topics)) {
      throw new Error('Tệp sao lưu thiếu dữ liệu bắt buộc.');
    }
    if (!data.users.some(u => u.role === 'ADMIN')) throw new Error('Tệp sao lưu không có tài khoản quản trị.');
    state = data;
    state.meta.version = cfg.dbVersion;
    mergeCourses(state);
    mergeCurriculum(state);
    mergeGames(state);
    save();
    return state;
  }

  function dailyBackup() {
    const raw = localStorage.getItem(DAILY_KEY);
    if (!raw) return null;
    try {
      const obj = JSON.parse(raw);
      return { at: obj.at, day: obj.day, version: obj.version, users: obj.data && obj.data.users ? obj.data.users.length : 0 };
    } catch (e) { return null; }
  }

  function restoreDailyBackup() {
    const raw = localStorage.getItem(DAILY_KEY);
    if (!raw) throw new Error('Chưa có bản sao lưu tự động.');
    const obj = JSON.parse(raw);
    if (!obj.data || !obj.data.users) throw new Error('Bản sao lưu không hợp lệ.');
    state = obj.data;
    save();
    return state;
  }

  HCM.db = {
    ensureReady, get, save, seed, snapshot, sandbox, exportFile, importFile,
    dailyBackup, restoreDailyBackup, makeDailyBackup, nowIso, clone,
    isSandboxed: () => sandboxed
  };
})();
