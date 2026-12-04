/* Tài khoản, phiên đăng nhập, phân quyền, đơn hàng, tiến độ, thưởng */
(function () {
  'use strict';
  const HCM = window.HCM;
  const cfg = HCM.config;
  const sec = HCM.security;
  const U = HCM.util;

  class AuthError extends Error {
    constructor(message, code) {
      super(message);
      this.name = 'AuthError';
      this.code = code || 'AUTH';
    }
  }

  function db() { return HCM.db.get(); }
  function nowIso() { return new Date().toISOString(); }

  function audit(actor, action, detail) {
    if (!actor) return;
    const d = db();
    d.audit_logs.unshift({
      id: U.uid('aud'),
      actorId: actor.id || null,
      actorEmail: actor.email || 'system',
      action,
      detail: detail || '',
      createdAt: nowIso()
    });
    if (d.audit_logs.length > cfg.maxAuditLogs) d.audit_logs.length = cfg.maxAuditLogs;
  }

  function sanitize(user) {
    if (!user) return null;
    const copy = Object.assign({}, user);
    delete copy.password;
    return copy;
  }

  function mustUser(user) {
    if (!user) throw new AuthError('Vui lòng đăng nhập để tiếp tục.', 'AUTH');
    return user;
  }

  function requireAdmin(user) {
    mustUser(user);
    if (user.role !== 'ADMIN') throw new AuthError('Bạn không có quyền truy cập khu vực quản trị.', 'FORBIDDEN');
    return user;
  }

  /* ---------------- phiên đăng nhập ---------------- */
  function saveSession(user) {
    if (HCM.db && HCM.db.isSandboxed && HCM.db.isSandboxed()) return;
    const exp = Date.now() + cfg.sessionHours * 3600 * 1000;
    localStorage.setItem(cfg.sessionKey, JSON.stringify({ userId: user.id, role: user.role, exp }));
  }

  function currentUser() {
    let s;
    try { s = JSON.parse(localStorage.getItem(cfg.sessionKey) || 'null'); } catch (e) { s = null; }
    if (!s || !s.userId) return null;
    if (!s.exp || s.exp < Date.now()) { localStorage.removeItem(cfg.sessionKey); return null; }
    let d;
    try { d = HCM.db.get(); } catch (e) { return null; }
    const user = d.users.find(u => u.id === s.userId);
    if (!user || user.status !== 'active') { localStorage.removeItem(cfg.sessionKey); return null; }
    return sanitize(user);
  }

  function requireUser() {
    const u = currentUser();
    if (!u) throw new AuthError('Vui lòng đăng nhập để tiếp tục.', 'AUTH');
    return u;
  }

  function logout() {
    const u = currentUser();
    if (u) audit({ id: u.id, email: u.email }, 'LOGOUT', 'Đăng xuất khỏi hệ thống');
    localStorage.removeItem(cfg.sessionKey);
    HCM.db.save();
  }

  function throttleKey(email) { return 'login:' + sec.normalizeEmail(email); }

  function checkLocked(email) {
    const d = db();
    const rec = d.throttle[throttleKey(email)];
    if (rec && rec.lockedUntil && rec.lockedUntil > Date.now()) {
      const mins = Math.max(1, Math.ceil((rec.lockedUntil - Date.now()) / 60000));
      throw new AuthError('Bạn đã thử đăng nhập quá nhiều lần. Vui lòng thử lại sau ' + mins + ' phút.', 'LOCKED');
    }
  }

  function registerFailure(email) {
    const d = db();
    const key = throttleKey(email);
    const now = Date.now();
    let rec = d.throttle[key];
    if (!rec || now - rec.firstAt > 15 * 60 * 1000) rec = { count: 0, firstAt: now, lockedUntil: 0 };
    rec.count += 1;
    if (rec.count >= cfg.maxLoginAttempts) {
      rec.lockedUntil = now + cfg.lockMinutes * 60 * 1000;
      rec.count = 0;
      rec.firstAt = now;
    }
    d.throttle[key] = rec;
    HCM.db.save();
  }

  function clearFailure(email) {
    const d = db();
    delete d.throttle[throttleKey(email)];
    HCM.db.save();
  }

  async function login(identifier, password) {
    const d = db();
    const raw = String(identifier || '').trim();
    const isEmail = raw.indexOf('@') >= 0;
    const key = isEmail ? sec.normalizeEmail(raw) : sec.normalizePhone(raw);
    if (!key || !password) throw new AuthError('Vui lòng nhập email/số điện thoại và mật khẩu.', 'VALIDATION');
    checkLocked(key);
    const user = d.users.find(u => isEmail ? u.email === key : u.phone === key);
    if (!user) {
      registerFailure(key);
      throw new AuthError('Email/số điện thoại hoặc mật khẩu chưa đúng.', 'CREDENTIALS');
    }
    if (user.status !== 'active') throw new AuthError('Tài khoản này đang bị tạm khóa. Vui lòng liên hệ hỗ trợ.', 'DISABLED');
    const ok = await sec.verifyPassword(password, user.password);
    if (!ok) {
      registerFailure(key);
      throw new AuthError('Email/số điện thoại hoặc mật khẩu chưa đúng.', 'CREDENTIALS');
    }
    clearFailure(key);
    user.lastLoginAt = nowIso();
    audit(user, 'LOGIN', 'Đăng nhập thành công');
    HCM.db.save();
    saveSession(user);
    return sanitize(user);
  }

  async function register(payload) {
    const d = db();
    const name = String(payload.name || '').trim();
    const email = sec.normalizeEmail(payload.email);
    const phone = sec.normalizePhone(payload.phone);
    const password = String(payload.password || '');

    const errs = [];
    const e1 = sec.validators.name(name); if (e1) errs.push(e1);
    if (email) { const e2 = sec.validators.email(email); if (e2) errs.push(e2); }
    const e3 = sec.validators.phone(phone); if (e3) errs.push(e3);
    const e4 = sec.validators.password(password); if (e4) errs.push(e4);
    if (!payload.consent) errs.push('Vui lòng đồng ý điều khoản sử dụng và chính sách quyền riêng tư.');
    if (errs.length) throw new AuthError(errs[0], 'VALIDATION');
    if (email && d.users.some(u => u.email === email)) throw new AuthError('Email này đã được đăng ký. Hãy đăng nhập hoặc dùng email khác.', 'DUPLICATE');
    if (d.users.some(u => u.phone === phone)) throw new AuthError('Số điện thoại này đã được đăng ký. Hãy đăng nhập hoặc dùng số khác.', 'DUPLICATE');

    const hashed = await sec.hashPassword(password);
    const now = nowIso();
    const user = {
      id: U.uid('usr'),
      email, name, phone,
      role: 'PARENT',
      status: 'active',
      password: hashed,
      contactVerified: true,
      termsAcceptedAt: now,
      privacyAcceptedAt: now,
      parentalConsentAt: now,
      createdAt: now,
      lastLoginAt: now
    };
    d.users.push(user);
    audit(user, 'REGISTER', 'Tạo tài khoản phụ huynh: ' + (email || phone));
    HCM.db.save();
    saveSession(user);
    return sanitize(user);
  }

  async function changePassword(user, currentPw, nextPw) {
    mustUser(user);
    const d = db();
    const found = d.users.find(u => u.id === user.id);
    if (!found) throw new AuthError('Không tìm thấy tài khoản.', 'NOT_FOUND');
    const ok = await sec.verifyPassword(currentPw, found.password);
    if (!ok) throw new AuthError('Mật khẩu hiện tại chưa đúng.', 'CREDENTIALS');
    const err = sec.validators.password(nextPw);
    if (err) throw new AuthError(err, 'VALIDATION');
    if (currentPw === nextPw) throw new AuthError('Mật khẩu mới cần khác mật khẩu hiện tại.', 'VALIDATION');
    found.password = await sec.hashPassword(nextPw);
    audit(found, 'PASSWORD_CHANGE', 'Người dùng tự đổi mật khẩu');
    HCM.db.save();
    return true;
  }

  function requestPasswordReset(identifier, note) {
    const d = db();
    const raw = String(identifier || '').trim();
    const isEmail = raw.indexOf('@') >= 0;
    const value = isEmail ? sec.normalizeEmail(raw) : sec.normalizePhone(raw);
    const err = isEmail ? sec.validators.email(value) : sec.validators.phone(value);
    if (err) throw new AuthError(err, 'VALIDATION');
    const exists = d.users.some(u => isEmail ? u.email === value : u.phone === value);
    d.password_reset_requests.unshift({
      id: U.uid('rst'),
      email: value,
      note: String(note || '').slice(0, 300),
      exists,
      status: 'open',
      createdAt: nowIso()
    });
    HCM.db.save();
    return exists;
  }

  /* ---------------- hồ sơ bé ---------------- */
  function profilesFor(userId) {
    return db().student_profiles.filter(p => p.parentId === userId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  function findProfile(profileId) {
    return db().student_profiles.find(p => p.id === profileId) || null;
  }

  function getOwnedProfile(user, profileId) {
    mustUser(user);
    const p = findProfile(profileId);
    if (!p) throw new AuthError('Không tìm thấy hồ sơ của bé.', 'NOT_FOUND');
    if (p.parentId !== user.id && user.role !== 'ADMIN') throw new AuthError('Bạn không có quyền truy cập hồ sơ này.', 'FORBIDDEN');
    return p;
  }

  function defaultProfileId(user) {
    const list = profilesFor(user.id);
    if (!list.length) return null;
    let saved = null;
    try { saved = localStorage.getItem('hcm.lastProfile.' + user.id); } catch (e) { saved = null; }
    if (saved && list.some(p => p.id === saved)) return saved;
    return list[0].id;
  }

  function rememberProfile(userId, profileId) {
    try { localStorage.setItem('hcm.lastProfile.' + userId, profileId); } catch (e) { /* ignore */ }
  }

  function avatarEmoji(id) {
    const found = cfg.shopAvatars.find(a => a.id === id);
    return found ? found.emoji : '🐰';
  }

  function createProfile(user, payload) {
    mustUser(user);
    const d = db();
    const name = String(payload.name || '').trim();
    const grade = Number(payload.grade);
    const avatarId = String(payload.avatarId || 'rabbit');
    const e = sec.validators.childName(name);
    if (e) throw new AuthError(e, 'VALIDATION');
    if (![0, 1, 2, 3, 4].includes(grade)) throw new AuthError('Vui lòng chọn lớp học cho bé.', 'VALIDATION');
    if (profilesFor(user.id).length >= cfg.maxProfilesPerParent) {
      throw new AuthError('Mỗi tài khoản chỉ tạo tối đa ' + cfg.maxProfilesPerParent + ' hồ sơ bé.', 'LIMIT');
    }
    const avatarItem = cfg.shopAvatars.find(a => a.id === avatarId);
    if (!avatarItem || avatarItem.cost > 0) throw new AuthError('Ảnh đại diện không hợp lệ hoặc chưa mở khóa.', 'VALIDATION');
    const profile = {
      id: U.uid('prf'),
      parentId: user.id,
      name,
      grade,
      avatarId,
      avatar: avatarEmoji(avatarId),
      coins: 0,
      coinsEarned: 0,
      unlockedAvatars: ['rabbit', 'fox', avatarId].filter((v, i, a) => a.indexOf(v) === i),
      missions: { date: U.todayKey(), lessons: 0, games: 0, coins: 0, claimed: [] },
      createdAt: nowIso()
    };
    d.student_profiles.push(profile);
    audit({ id: user.id, email: user.email }, 'PROFILE_CREATE', 'Tạo hồ sơ bé ' + name + ' – lớp ' + grade);
    HCM.db.save();
    rememberProfile(user.id, profile.id);
    return profile;
  }

  function updateProfile(user, profileId, payload) {
    const p = getOwnedProfile(user, profileId);
    if (payload.name != null) {
      const e = sec.validators.childName(payload.name);
      if (e) throw new AuthError(e, 'VALIDATION');
      p.name = String(payload.name).trim();
    }
    if (payload.grade != null) {
      const g = Number(payload.grade);
      if (![0, 1, 2, 3, 4].includes(g)) throw new AuthError('Lớp học không hợp lệ.', 'VALIDATION');
      p.grade = g;
    }
    if (payload.avatarId != null) {
      if (!p.unlockedAvatars.includes(payload.avatarId)) throw new AuthError('Bé chưa mở khóa ảnh đại diện này.', 'FORBIDDEN');
      p.avatarId = payload.avatarId;
      p.avatar = avatarEmoji(payload.avatarId);
    }
    if (payload.avatar != null && payload.avatarId == null) {
      p.avatar = String(payload.avatar).slice(0, 8);
    }
    audit({ id: user.id, email: user.email }, 'PROFILE_UPDATE', 'Cập nhật hồ sơ bé ' + p.name);
    HCM.db.save();
    return p;
  }

  function deleteProfile(user, profileId) {
    const p = getOwnedProfile(user, profileId);
    const d = db();
    d.student_profiles = d.student_profiles.filter(x => x.id !== profileId);
    d.learning_progress = d.learning_progress.filter(x => x.profileId !== profileId);
    d.game_scores = d.game_scores.filter(x => x.profileId !== profileId);
    audit({ id: user.id, email: user.email }, 'PROFILE_DELETE', 'Xóa hồ sơ bé ' + p.name);
    HCM.db.save();
    return true;
  }

  /* ---------------- khóa học & quyền học ---------------- */
  function courseForGrade(grade) {
    return db().courses.find(c => c.grades.includes(Number(grade))) || null;
  }

  function courseById(id) {
    return db().courses.find(c => c.id === id) || null;
  }

  function enrollmentsFor(userId) {
    return db().enrollments.filter(e => e.userId === userId && (!e.expiresAt || new Date(e.expiresAt) > new Date()));
  }

  function hasAccess(userId, grade) {
    if (!userId) return false;
    const user = db().users.find(u => u.id === userId);
    if (user && user.role === 'ADMIN') return true;
    const course = courseForGrade(grade);
    if (!course) return false;
    return enrollmentsFor(userId).some(e => e.courseId === course.id && e.status === 'active');
  }

  function accessSummary(userId) {
    const map = {};
    db().courses.forEach(c => { map[c.id] = false; });
    enrollmentsFor(userId).forEach(e => { map[e.courseId] = true; });
    return map;
  }

  function requireAccess(user, grade) {
    if (!hasAccess(user.id, grade)) {
      const course = courseForGrade(grade);
      throw new AuthError('Khóa học này chưa được kích hoạt cho tài khoản của bạn.', 'ENROLL');
    }
    return true;
  }

  /* ---------------- đơn hàng, thanh toán ---------------- */
  function newOrderCode() {
    const d = db();
    const p = n => String(n).padStart(2, '0');
    let code;
    do {
      const now = new Date();
      code = 'HCM-' + String(now.getFullYear()).slice(2) + p(now.getMonth() + 1) + p(now.getDate()) + '-' + String(U.randomInt(1000, 9999));
    } while (d.orders.some(o => o.code === code));
    return code;
  }

  function createOrder(user, courseId) {
    mustUser(user);
    const d = db();
    if (user.role !== 'PARENT') throw new AuthError('Chỉ tài khoản phụ huynh mới có thể mua khóa học.', 'FORBIDDEN');
    const course = courseById(courseId);
    if (!course) throw new AuthError('Khóa học không tồn tại.', 'NOT_FOUND');
    const enrolled = enrollmentsFor(user.id).some(e => e.courseId === courseId);
    if (enrolled) throw new AuthError('Bạn đã sở hữu khóa học này.', 'ENROLLED');
    const existing = d.orders.find(o => o.userId === user.id && o.courseId === courseId && o.status === 'PENDING');
    if (existing) return existing;
    const order = {
      id: U.uid('ord'),
      code: newOrderCode(),
      userId: user.id,
      courseId,
      amount: Number(course.price),
      status: 'PENDING',
      note: '',
      claimedPaidAt: null,
      claimCount: 0,
      paidAt: null,
      confirmedBy: null,
      enrollmentId: null,
      createdAt: nowIso(),
      updatedAt: nowIso()
    };
    d.orders.push(order);
    audit({ id: user.id, email: user.email }, 'ORDER_CREATE', 'Tạo đơn ' + order.code + ' – ' + course.name + ' – ' + order.amount + 'đ');
    HCM.db.save();
    return order;
  }

  function orderById(id) {
    return db().orders.find(o => o.id === id) || null;
  }

  function ordersFor(userId) {
    return db().orders.filter(o => o.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  function claimPaid(user, orderId) {
    mustUser(user);
    const o = orderById(orderId);
    if (!o) throw new AuthError('Không tìm thấy đơn hàng.', 'NOT_FOUND');
    if (o.userId !== user.id) throw new AuthError('Bạn không có quyền với đơn hàng này.', 'FORBIDDEN');
    if (o.status === 'PAID') throw new AuthError('Đơn hàng đã được xác nhận thanh toán.', 'PAID');
    if (o.status === 'CANCELLED') throw new AuthError('Đơn hàng đã bị hủy.', 'CANCELLED');
    if (o.claimedPaidAt) throw new AuthError('Bạn đã gửi thông báo thanh toán. Vui lòng chờ quản trị viên đối chiếu.', 'CLAIMED');
    o.claimedPaidAt = nowIso();
    o.claimCount = (o.claimCount || 0) + 1;
    o.note = 'Phụ huynh báo đã chuyển khoản – chờ đối chiếu';
    o.updatedAt = nowIso();
    audit({ id: user.id, email: user.email }, 'PAYMENT_CLAIM', 'Phụ huynh báo đã chuyển khoản cho đơn ' + o.code + ' (chưa kích hoạt)');
    HCM.db.save();
    return o;
  }

  function confirmPayment(admin, orderId, note) {
    requireAdmin(admin);
    const d = db();
    const o = orderById(orderId);
    if (!o) throw new AuthError('Không tìm thấy đơn hàng.', 'NOT_FOUND');
    if (o.status === 'CANCELLED') throw new AuthError('Đơn hàng đã bị hủy, không thể xác nhận.', 'CANCELLED');
    if (o.status === 'PAID') {
      const enr = d.enrollments.find(e => e.userId === o.userId && e.courseId === o.courseId);
      return { already: true, order: o, enrollment: enr || null };
    }
    const course = courseById(o.courseId);
    let enrollment = d.enrollments.find(e => e.userId === o.userId && e.courseId === o.courseId);
    if (!enrollment) {
      enrollment = {
        id: U.uid('enr'),
        userId: o.userId,
        courseId: o.courseId,
        orderId: o.id,
        grantedAt: nowIso(),
        expiresAt: null,
        status: 'active'
      };
      d.enrollments.push(enrollment);
    }
    if (!d.payments.some(p => p.orderId === o.id)) {
      d.payments.push({
        id: U.uid('pay'),
        orderId: o.id,
        amount: o.amount,
        method: 'VIETQR',
        bankRef: o.code,
        note: String(note || '').slice(0, 300) || 'Đã đối chiếu sao kê',
        confirmedBy: admin.id,
        createdAt: nowIso()
      });
    }
    o.status = 'PAID';
    o.paidAt = nowIso();
    o.confirmedBy = admin.id;
    o.enrollmentId = enrollment.id;
    o.note = String(note || '').slice(0, 300) || 'Quản trị viên xác nhận thanh toán';
    o.updatedAt = nowIso();
    audit(admin, 'PAYMENT_CONFIRM', 'Xác nhận đơn ' + o.code + ' – cấp quyền ' + (course ? course.name : o.courseId));
    HCM.db.save();
    return { already: false, order: o, enrollment };
  }

  function cancelOrder(admin, orderId, reason) {
    requireAdmin(admin);
    const o = orderById(orderId);
    if (!o) throw new AuthError('Không tìm thấy đơn hàng.', 'NOT_FOUND');
    if (o.status === 'PAID') throw new AuthError('Không thể hủy đơn đã thanh toán.', 'PAID');
    o.status = 'CANCELLED';
    o.note = 'Hủy đơn: ' + (reason || 'Quản trị viên hủy');
    o.updatedAt = nowIso();
    audit(admin, 'ORDER_CANCEL', 'Hủy đơn ' + o.code);
    HCM.db.save();
    return o;
  }

  /* ---------------- tiến độ học ---------------- */
  function progressFor(profileId) {
    return db().learning_progress.filter(p => p.profileId === profileId);
  }

  function progressForLesson(profileId, lessonId) {
    return db().learning_progress.find(p => p.profileId === profileId && p.lessonId === lessonId) || null;
  }

  function ensureMissions(profile) {
    const today = U.todayKey();
    if (!profile.missions || profile.missions.date !== today) {
      profile.missions = { date: today, lessons: 0, games: 0, coins: 0, claimed: [] };
    }
    return profile.missions;
  }

  function grantCoins(profile, amount, reason, countForMission) {
    if (!amount) return 0;
    profile.coins = (profile.coins || 0) + amount;
    profile.coinsEarned = (profile.coinsEarned || 0) + amount;
    const m = ensureMissions(profile);
    if (countForMission !== false) m.coins += amount;
    return amount;
  }

  function checkMissions(profile) {
    const m = ensureMissions(profile);
    const awarded = [];
    const tryAward = (id, condition, coins, name) => {
      if (condition && !m.claimed.includes(id)) {
        m.claimed.push(id);
        profile.coins = (profile.coins || 0) + coins;
        profile.coinsEarned = (profile.coinsEarned || 0) + coins;
        awarded.push({ id, name, coins });
      }
    };
    tryAward('m_lesson', m.lessons >= 1, 5, 'Học xong 1 bài');
    tryAward('m_games', m.games >= 2, 5, 'Chơi 2 trò chơi');
    tryAward('m_coins', m.coins >= 20, 10, 'Kiếm 20 xu hôm nay');
    return awarded;
  }

  function completeQuiz(user, profileId, lessonId, result) {
    mustUser(user);
    const d = db();
    const profile = getOwnedProfile(user, profileId);
    const lesson = d.lessons.find(l => l.id === lessonId);
    if (!lesson) throw new AuthError('Không tìm thấy bài học.', 'NOT_FOUND');
    requireAccess(user, lesson.grade);
    const score = Number(result.score);
    const max = Number(result.max);
    if (!(max > 0) || score < 0 || score > max) throw new AuthError('Kết quả bài làm không hợp lệ.', 'VALIDATION');
    const pct = Math.round((score / max) * 100);
    let rec = progressForLesson(profileId, lessonId);
    const isFirst = !rec;
    const prevBest = rec ? rec.bestPercent : 0;
    if (!rec) {
      rec = {
        id: U.uid('prg'),
        profileId,
        lessonId,
        attempts: 0,
        bestScore: 0,
        maxScore: max,
        bestPercent: 0,
        lastScore: 0,
        lastMax: max,
        completedAt: null,
        updatedAt: null,
        history: []
      };
      d.learning_progress.push(rec);
    }
    rec.attempts += 1;
    rec.lastScore = score;
    rec.lastMax = max;
    rec.maxScore = max;
    if (pct >= rec.bestPercent) {
      rec.bestPercent = pct;
      rec.bestScore = score;
    }
    rec.completedAt = rec.completedAt || nowIso();
    rec.updatedAt = nowIso();
    rec.history.unshift({ score, max, at: nowIso() });
    if (rec.history.length > 30) rec.history.length = 30;

    let coins = isFirst ? 10 : 3;
    let bonus = 0;
    if (pct >= 80 && prevBest < 80) bonus = 5;
    grantCoins(profile, coins + bonus, 'quiz');
    ensureMissions(profile).lessons += 1;
    const missionAwards = checkMissions(profile);
    if (isFirst) {
      audit({ id: user.id, email: user.email }, 'QUIZ_COMPLETE', 'Bé ' + profile.name + ' hoàn thành bài ' + lesson.title + ' (' + pct + '%)');
    }
    HCM.db.save();
    return {
      isFirst, coins: coins + bonus, bonus, bestPercent: rec.bestPercent,
      prevBest, missionAwards, progress: rec
    };
  }

  /* ---------------- trò chơi ---------------- */
  function recordGameScore(user, profileId, gameId, result) {
    mustUser(user);
    const d = db();
    const profile = getOwnedProfile(user, profileId);
    const game = d.games.find(g => g.id === gameId);
    if (!game) throw new AuthError('Trò chơi không tồn tại.', 'NOT_FOUND');
    if (game.enabled === false) throw new AuthError('Trò chơi đang tạm ẩn.', 'DISABLED');
    const score = Math.max(0, Math.min(100000, Math.round(Number(result.score) || 0)));
    const level = ['easy', 'normal', 'hard'].includes(result.level) ? result.level : 'normal';
    const priorBest = Math.max(0, ...d.game_scores.filter(s => s.profileId === profileId && s.gameId === gameId).map(s => s.score));
    d.game_scores.push({
      id: U.uid('gs'),
      profileId,
      gameId,
      score,
      level,
      createdAt: nowIso()
    });
    if (d.game_scores.length > 500) d.game_scores.splice(0, d.game_scores.length - 500);
    const coins = Math.min(10, Math.floor(score / 20));
    grantCoins(profile, coins, 'game');
    ensureMissions(profile).games += 1;
    const missionAwards = checkMissions(profile);
    HCM.db.save();
    return { coins, best: Math.max(priorBest, score), isBest: score > priorBest, missionAwards };
  }

  function gameBest(profileId, gameId) {
    const list = db().game_scores.filter(s => s.profileId === profileId && s.gameId === gameId);
    return list.length ? Math.max(...list.map(s => s.score)) : 0;
  }

  function gameStatsFor(profileId) {
    const map = {};
    db().game_scores.filter(s => s.profileId === profileId).forEach(s => {
      if (!map[s.gameId]) map[s.gameId] = { best: 0, plays: 0 };
      map[s.gameId].plays += 1;
      map[s.gameId].best = Math.max(map[s.gameId].best, s.score);
    });
    return map;
  }

  /* ---------------- phần thưởng ---------------- */
  function buyAvatar(user, profileId, avatarId) {
    mustUser(user);
    const profile = getOwnedProfile(user, profileId);
    const item = cfg.shopAvatars.find(a => a.id === avatarId);
    if (!item) throw new AuthError('Vật phẩm không tồn tại.', 'NOT_FOUND');
    if (profile.unlockedAvatars.includes(avatarId)) throw new AuthError('Bé đã sở hữu ảnh đại diện này.', 'OWNED');
    if ((profile.coins || 0) < item.cost) throw new AuthError('Bé chưa đủ xu để đổi ảnh đại diện này.', 'COINS');
    profile.coins -= item.cost;
    profile.unlockedAvatars.push(avatarId);
    profile.avatarId = avatarId;
    profile.avatar = item.emoji;
    audit({ id: user.id, email: user.email }, 'REWARD_BUY', 'Bé ' + profile.name + ' đổi ảnh đại diện ' + item.name);
    HCM.db.save();
    return profile;
  }

  function equipAvatar(user, profileId, avatarId) {
    return updateProfile(user, profileId, { avatarId });
  }

  function achievements(profileId) {
    const d = db();
    const prog = progressFor(profileId);
    const completed = prog.filter(p => p.completedAt).length;
    const bestQuiz = prog.length ? Math.max(...prog.map(p => p.bestPercent)) : 0;
    const games = d.game_scores.filter(s => s.profileId === profileId);
    const bestGame = games.length ? Math.max(...games.map(s => s.score)) : 0;
    const profile = d.student_profiles.find(p => p.id === profileId);
    const coinsEarned = profile ? profile.coinsEarned : 0;
    const avatars = profile ? profile.unlockedAvatars.length : 0;

    return [
      { id: 'first', icon: '🌟', name: 'Bước đầu tiên', desc: 'Hoàn thành bài học đầu tiên', got: completed >= 1, progress: Math.min(completed, 1) + '/1' },
      { id: 'five', icon: '📚', name: 'Chăm chỉ', desc: 'Hoàn thành 5 bài học', got: completed >= 5, progress: Math.min(completed, 5) + '/5' },
      { id: 'fifteen', icon: '🎓', name: 'Học giả nhí', desc: 'Hoàn thành 15 bài học', got: completed >= 15, progress: Math.min(completed, 15) + '/15' },
      { id: 'high', icon: '💯', name: 'Điểm cao', desc: 'Đạt 90% trở lên ở một bài luyện tập', got: bestQuiz >= 90, progress: bestQuiz + '%' },
      { id: 'gamer', icon: '🏆', name: 'Nhà vô địch', desc: 'Đạt 50 điểm ở một trò chơi', got: bestGame >= 50, progress: bestGame + ' điểm' },
      { id: 'collector', icon: '🎁', name: 'Nhà sưu tầm', desc: 'Mở khóa 4 ảnh đại diện', got: avatars >= 4, progress: Math.min(avatars, 4) + '/4' },
      { id: 'rich', icon: '🪙', name: 'Triệu phú nhí', desc: 'Kiếm được 200 xu', got: coinsEarned >= 200, progress: Math.min(coinsEarned, 200) + '/200' },
      { id: 'explorer', icon: '🚀', name: 'Nhà thám hiểm', desc: 'Chơi đủ 5 trò chơi khác nhau', got: new Set(games.map(g => g.gameId)).size >= 5, progress: Math.min(new Set(games.map(g => g.gameId)).size, 5) + '/5' }
    ];
  }

  function statsFor(profileId) {
    const d = db();
    const prog = progressFor(profileId);
    const completed = prog.filter(p => p.completedAt);
    const lessonsForGrade = d.lessons;
    const avg = prog.length ? Math.round(prog.reduce((s, p) => s + p.bestPercent, 0) / prog.length) : 0;
    return {
      completedLessons: completed.length,
      attempts: prog.reduce((s, p) => s + p.attempts, 0),
      avgPercent: avg,
      gamePlays: d.game_scores.filter(s => s.profileId === profileId).length,
      totalLessons: lessonsForGrade.length
    };
  }

  /* ---------------- quản trị người dùng ---------------- */
  async function adminResetPassword(admin, userId, newPassword) {
    requireAdmin(admin);
    const d = db();
    const target = d.users.find(u => u.id === userId);
    if (!target) throw new AuthError('Không tìm thấy người dùng.', 'NOT_FOUND');
    const err = sec.validators.password(newPassword);
    if (err) throw new AuthError(err, 'VALIDATION');
    target.password = await sec.hashPassword(newPassword);
    audit(admin, 'ADMIN_RESET_PASSWORD', 'Đặt lại mật khẩu cho ' + (target.email || target.phone));
    HCM.db.save();
    return true;
  }

  function adminResolveResetRequest(admin, requestId) {
    requireAdmin(admin);
    const d = db();
    const req = d.password_reset_requests.find(r => r.id === requestId);
    if (!req) throw new AuthError('Không tìm thấy yêu cầu đặt lại mật khẩu.', 'NOT_FOUND');
    req.status = 'done';
    req.resolvedAt = nowIso();
    req.resolvedBy = admin.id;
    audit(admin, 'RESET_REQUEST_DONE', 'Đã xử lý yêu cầu đặt lại mật khẩu của ' + req.email);
    HCM.db.save();
    return req;
  }

  function adminSetUserStatus(admin, userId, status) {
    requireAdmin(admin);
    if (!['active', 'locked'].includes(status)) throw new AuthError('Trạng thái không hợp lệ.', 'VALIDATION');
    const d = db();
    const target = d.users.find(u => u.id === userId);
    if (!target) throw new AuthError('Không tìm thấy người dùng.', 'NOT_FOUND');
    if (target.role === 'ADMIN') throw new AuthError('Không thể khóa tài khoản quản trị.', 'FORBIDDEN');
    target.status = status;
    audit(admin, status === 'locked' ? 'USER_LOCK' : 'USER_UNLOCK', (status === 'locked' ? 'Khóa' : 'Mở khóa') + ' tài khoản ' + target.email);
    HCM.db.save();
    return target;
  }

  function adminUpdateSettings(admin, patch) {
    requireAdmin(admin);
    const d = db();
    const s = d.settings;
    if (patch.bankId != null) {
      if (!/^\d{6}$/.test(String(patch.bankId))) throw new AuthError('Mã ngân hàng (BIN) cần 6 chữ số.', 'VALIDATION');
      s.bankId = String(patch.bankId);
    }
    if (patch.bankName != null) s.bankName = String(patch.bankName).trim().slice(0, 60);
    if (patch.accountNo != null) {
      const acc = String(patch.accountNo).replace(/\s/g, '');
      if (!/^\d{6,20}$/.test(acc)) throw new AuthError('Số tài khoản chỉ gồm 6–20 chữ số.', 'VALIDATION');
      s.accountNo = acc;
    }
    if (patch.accountName != null) {
      const an = String(patch.accountName).trim().toUpperCase();
      if (an.length < 3) throw new AuthError('Tên chủ tài khoản quá ngắn.', 'VALIDATION');
      s.accountName = an.slice(0, 80);
    }
    if (patch.supportEmail != null) {
      const err = sec.validators.email(patch.supportEmail);
      if (err) throw new AuthError(err, 'VALIDATION');
      s.supportEmail = sec.normalizeEmail(patch.supportEmail);
    }
    if (patch.supportPhone != null) {
      s.supportPhone = String(patch.supportPhone).trim().slice(0, 30);
    }
    if (patch.demoBank != null) s.demoBank = !!patch.demoBank;
    if (Array.isArray(patch.prices)) {
      patch.prices.forEach(p => {
        const course = d.courses.find(c => c.id === p.id);
        if (!course) return;
        const price = Math.round(Number(p.price));
        if (!(price >= 1000 && price <= 5000000)) throw new AuthError('Giá khóa học cần từ 1.000đ đến 5.000.000đ.', 'VALIDATION');
        course.price = price;
      });
    }
    audit(admin, 'SETTINGS_UPDATE', 'Cập nhật cấu hình thanh toán / giá khóa học');
    HCM.db.save();
    return s;
  }

  function adminSaveGame(admin, gameId, patch) {
    requireAdmin(admin);
    const d = db();
    const g = d.games.find(x => x.id === gameId);
    if (!g) throw new AuthError('Không tìm thấy trò chơi.', 'NOT_FOUND');
    if (patch.name != null) g.name = String(patch.name).trim().slice(0, 50) || g.name;
    if (patch.desc != null) g.desc = String(patch.desc).trim().slice(0, 200);
    if (patch.how != null) g.how = String(patch.how).trim().slice(0, 300);
    if (patch.emoji != null) g.emoji = String(patch.emoji).slice(0, 4);
    if (patch.enabled != null) g.enabled = !!patch.enabled;
    audit(admin, 'GAME_UPDATE', 'Cập nhật trò chơi ' + g.name + (patch.enabled != null ? (patch.enabled ? ' – bật' : ' – tắt') : ''));
    HCM.db.save();
    return g;
  }

  /* ---------------- quản trị nội dung ---------------- */
  function adminUpsertTopic(admin, data) {
    requireAdmin(admin);
    const d = db();
    const grade = Number(data.grade);
    const semester = Number(data.semester);
    const subjectId = String(data.subjectId);
    const title = String(data.title || '').trim();
    if (![0, 1, 2, 3, 4].includes(grade)) throw new AuthError('Lớp không hợp lệ.', 'VALIDATION');
    if (![1, 2].includes(semester)) throw new AuthError('Học kỳ không hợp lệ.', 'VALIDATION');
    if (!['toan', 'tiengviet'].includes(subjectId)) throw new AuthError('Môn học không hợp lệ.', 'VALIDATION');
    if (title.length < 2) throw new AuthError('Tên chủ đề quá ngắn.', 'VALIDATION');
    let topic;
    if (data.id) {
      topic = d.topics.find(t => t.id === data.id);
      if (!topic) throw new AuthError('Không tìm thấy chủ đề.', 'NOT_FOUND');
      Object.assign(topic, { grade, semester, subjectId, title, icon: String(data.icon || topic.icon || '📘').slice(0, 4), description: String(data.description || '').slice(0, 300) });
      d.lessons.forEach(l => { if (l.topicId === topic.id) { l.grade = grade; l.subjectId = subjectId; l.semester = semester; } });
      d.questions.forEach(q => { if (q.topicId === topic.id) { q.grade = grade; q.subjectId = subjectId; q.semester = semester; } });
      audit(admin, 'TOPIC_UPDATE', 'Cập nhật chủ đề ' + title);
    } else {
      const id = 'topic_' + grade + '_' + subjectId + '_' + semester + '_' + U.uid('t');
      topic = {
        id, grade, subjectId, semester, title,
        icon: String(data.icon || '📘').slice(0, 4),
        description: String(data.description || '').slice(0, 300),
        order: d.topics.filter(t => t.grade === grade && t.subjectId === subjectId && t.semester === semester).length + 1,
        status: 'published',
        createdAt: nowIso()
      };
      d.topics.push(topic);
      audit(admin, 'TOPIC_CREATE', 'Tạo chủ đề ' + title);
    }
    HCM.db.save();
    return topic;
  }

  function adminDeleteTopic(admin, topicId) {
    requireAdmin(admin);
    const d = db();
    const topic = d.topics.find(t => t.id === topicId);
    if (!topic) throw new AuthError('Không tìm thấy chủ đề.', 'NOT_FOUND');
    const lessonIds = d.lessons.filter(l => l.topicId === topicId).map(l => l.id);
    d.topics = d.topics.filter(t => t.id !== topicId);
    d.lessons = d.lessons.filter(l => l.topicId !== topicId);
    d.questions = d.questions.filter(q => q.topicId !== topicId);
    d.learning_progress = d.learning_progress.filter(p => !lessonIds.includes(p.lessonId));
    audit(admin, 'TOPIC_DELETE', 'Xóa chủ đề ' + topic.title + ' và ' + lessonIds.length + ' bài học');
    HCM.db.save();
    return true;
  }

  function adminUpsertLesson(admin, data) {
    requireAdmin(admin);
    const d = db();
    const topic = d.topics.find(t => t.id === data.topicId);
    if (!topic) throw new AuthError('Chủ đề không tồn tại.', 'NOT_FOUND');
    const title = String(data.title || '').trim();
    if (title.length < 2) throw new AuthError('Tên bài học quá ngắn.', 'VALIDATION');
    let lesson;
    const content = String(data.content || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).map(text => ({ type: 'text', text }));
    if (data.id) {
      lesson = d.lessons.find(l => l.id === data.id);
      if (!lesson) throw new AuthError('Không tìm thấy bài học.', 'NOT_FOUND');
      lesson.title = title;
      lesson.summary = String(data.summary || '').slice(0, 300);
      if (data.content != null) lesson.content = content;
      lesson.updatedAt = nowIso();
      audit(admin, 'LESSON_UPDATE', 'Cập nhật bài ' + title);
    } else {
      lesson = {
        id: 'lesson_' + U.uid('l'),
        topicId: topic.id,
        grade: topic.grade,
        subjectId: topic.subjectId,
        semester: topic.semester,
        title,
        summary: String(data.summary || '').slice(0, 300),
        content,
        order: d.lessons.filter(l => l.topicId === topic.id).length + 1,
        createdAt: nowIso()
      };
      d.lessons.push(lesson);
      audit(admin, 'LESSON_CREATE', 'Tạo bài học ' + title);
    }
    HCM.db.save();
    return lesson;
  }

  function adminDeleteLesson(admin, lessonId) {
    requireAdmin(admin);
    const d = db();
    const lesson = d.lessons.find(l => l.id === lessonId);
    if (!lesson) throw new AuthError('Không tìm thấy bài học.', 'NOT_FOUND');
    d.lessons = d.lessons.filter(l => l.id !== lessonId);
    d.questions = d.questions.filter(q => q.lessonId !== lessonId);
    d.learning_progress = d.learning_progress.filter(p => p.lessonId !== lessonId);
    audit(admin, 'LESSON_DELETE', 'Xóa bài học ' + lesson.title);
    HCM.db.save();
    return true;
  }

  function validateQuestion(q) {
    if (!q || !String(q.prompt || '').trim()) return 'Câu hỏi cần có nội dung.';
    if (!String(q.explanation || '').trim()) return 'Cần có lời giải thích đáp án.';
    if (q.type === 'single') {
      if (!Array.isArray(q.options) || q.options.length < 2) return 'Câu trắc nghiệm cần ít nhất 2 lựa chọn.';
      if (q.options.some(o => !String(o || '').trim())) return 'Các lựa chọn không được để trống.';
      if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.options.length) return 'Cần chọn đúng một đáp án đúng.';
    } else if (q.type === 'truefalse') {
      if (typeof q.answer !== 'boolean') return 'Câu đúng/sai cần đáp án rõ ràng.';
    } else if (q.type === 'fill') {
      if (!Array.isArray(q.answers) || !q.answers.length) return 'Câu điền đáp án cần ít nhất một đáp án.';
      if (q.answers.some(a => !String(a || '').trim())) return 'Đáp án điền không được để trống.';
    } else if (q.type === 'match') {
      if (!Array.isArray(q.pairs) || q.pairs.length < 2) return 'Câu nối cần ít nhất 2 cặp.';
      const lefts = q.pairs.map(p => String(p.left || '').trim());
      const rights = q.pairs.map(p => String(p.right || '').trim());
      if (lefts.some(x => !x) || rights.some(x => !x)) return 'Các vế nối không được để trống.';
      if (new Set(rights).size !== rights.length) return 'Các vế phải cần khác nhau để tránh nhiều đáp án đúng.';
      if (new Set(lefts).size !== lefts.length) return 'Các vế trái cần khác nhau.';
    } else if (q.type === 'order') {
      if (!Array.isArray(q.items) || q.items.length < 3) return 'Câu sắp xếp cần ít nhất 3 mục.';
      if (q.items.some(x => !String(x || '').trim())) return 'Các mục sắp xếp không được để trống.';
      if (new Set(q.items).size !== q.items.length) return 'Các mục sắp xếp không được trùng nhau.';
    } else {
      return 'Loại câu hỏi không hợp lệ.';
    }
    return '';
  }

  function adminUpsertQuestion(admin, data) {
    requireAdmin(admin);
    const d = db();
    const lesson = d.lessons.find(l => l.id === data.lessonId);
    if (!lesson) throw new AuthError('Bài học không tồn tại.', 'NOT_FOUND');
    const q = {
      type: data.type,
      prompt: String(data.prompt || '').trim(),
      explanation: String(data.explanation || '').trim(),
      hint: String(data.hint || '').trim(),
      status: data.status === 'approved' ? 'approved' : 'draft'
    };
    if (data.type === 'single') {
      q.options = (data.options || []).map(o => String(o).trim()).filter(Boolean);
      q.correct = Number(data.correct);
    } else if (data.type === 'truefalse') {
      q.answer = !!data.answer;
    } else if (data.type === 'fill') {
      q.answers = String(data.answers || '').split('|').map(s => s.trim()).filter(Boolean);
    } else if (data.type === 'match') {
      q.pairs = String(data.pairs || '').split('\n').map(line => {
        const parts = line.split('|');
        return { left: (parts[0] || '').trim(), right: (parts[1] || '').trim() };
      }).filter(p => p.left || p.right);
    } else if (data.type === 'order') {
      q.items = String(data.items || '').split('\n').map(s => s.trim()).filter(Boolean);
    }
    const err = validateQuestion(q);
    if (err) throw new AuthError(err, 'VALIDATION');
    let question;
    if (data.id) {
      question = d.questions.find(x => x.id === data.id);
      if (!question) throw new AuthError('Không tìm thấy câu hỏi.', 'NOT_FOUND');
      question.version = (question.version || 1) + 1;
      Object.assign(question, q, {
        lessonId: lesson.id, topicId: lesson.topicId, grade: lesson.grade,
        subjectId: lesson.subjectId, semester: lesson.semester,
        updatedAt: nowIso(), approvedBy: q.status === 'approved' ? admin.id : null,
        approvedAt: q.status === 'approved' ? nowIso() : null
      });
      audit(admin, 'QUESTION_UPDATE', 'Sửa câu hỏi bài ' + lesson.title);
    } else {
      question = Object.assign({
        id: 'q_' + U.uid('q'),
        lessonId: lesson.id,
        topicId: lesson.topicId,
        grade: lesson.grade,
        subjectId: lesson.subjectId,
        semester: lesson.semester,
        version: 1,
        model: 'manual-admin',
        createdAt: nowIso()
      }, q, {
        approvedBy: q.status === 'approved' ? admin.id : null,
        approvedAt: q.status === 'approved' ? nowIso() : null
      });
      d.questions.push(question);
      audit(admin, 'QUESTION_CREATE', 'Tạo câu hỏi cho bài ' + lesson.title);
    }
    HCM.db.save();
    return question;
  }

  function adminSetQuestionStatus(admin, questionId, status) {
    requireAdmin(admin);
    const d = db();
    const q = d.questions.find(x => x.id === questionId);
    if (!q) throw new AuthError('Không tìm thấy câu hỏi.', 'NOT_FOUND');
    if (!['approved', 'rejected', 'draft'].includes(status)) throw new AuthError('Trạng thái không hợp lệ.', 'VALIDATION');
    if (status === 'approved') {
      const err = validateQuestion(q);
      if (err) throw new AuthError(err, 'VALIDATION');
    }
    q.status = status;
    q.approvedBy = status === 'approved' ? admin.id : null;
    q.approvedAt = status === 'approved' ? nowIso() : null;
    q.updatedAt = nowIso();
    audit(admin, 'QUESTION_' + status.toUpperCase(), 'Câu hỏi ' + q.id + ' – bài ' + q.lessonId);
    HCM.db.save();
    return q;
  }

  function adminDeleteQuestion(admin, questionId) {
    requireAdmin(admin);
    const d = db();
    if (!d.questions.some(q => q.id === questionId)) throw new AuthError('Không tìm thấy câu hỏi.', 'NOT_FOUND');
    d.questions = d.questions.filter(q => q.id !== questionId);
    audit(admin, 'QUESTION_DELETE', 'Xóa câu hỏi ' + questionId);
    HCM.db.save();
    return true;
  }

  function generateQuestions(admin, lessonId, count) {
    requireAdmin(admin);
    const d = db();
    const lesson = d.lessons.find(l => l.id === lessonId);
    if (!lesson) throw new AuthError('Không tìm thấy bài học.', 'NOT_FOUND');
    if (lesson.subjectId !== 'toan') throw new AuthError('Trình tạo nhanh hiện chỉ hỗ trợ môn Toán.', 'VALIDATION');
    const n = Math.max(1, Math.min(10, Number(count) || 3));
    const existingPrompts = new Set(d.questions.filter(q => q.lessonId === lessonId).map(q => q.prompt));
    const created = [];
    let guard = 0;
    while (created.length < n && guard < 200) {
      guard++;
      let a, b, op, answer;
      const g = lesson.grade;
      const kind = U.randomInt(0, 2);
      if (g === 0) {
        if (kind === 0) { a = U.randomInt(1, 5); b = U.randomInt(1, 5); op = '+'; answer = a + b; }
        else if (kind === 1) { a = U.randomInt(2, 9); b = U.randomInt(1, a); op = '-'; answer = a - b; }
        else { a = U.randomInt(1, 4); b = U.randomInt(1, 4); op = '+'; answer = a + b; }
      } else if (g === 1) {
        if (kind === 0) { a = U.randomInt(1, 5); b = U.randomInt(1, 5); op = '+'; answer = a + b; }
        else if (kind === 1) { a = U.randomInt(3, 9); b = U.randomInt(1, a); op = '-'; answer = a - b; }
        else { a = U.randomInt(1, 9); b = U.randomInt(1, 9); op = '+'; answer = a + b; }
      } else if (g === 2) {
        if (kind === 0) { a = U.randomInt(15, 80); b = U.randomInt(10, 60); op = '+'; answer = a + b; }
        else if (kind === 1) { a = U.randomInt(30, 95); b = U.randomInt(5, a - 1); op = '-'; answer = a - b; }
        else { a = U.randomInt(2, 5); b = U.randomInt(2, 9); op = '×'; answer = a * b; }
      } else if (g === 3) {
        if (kind === 0) { a = U.randomInt(100, 900); b = U.randomInt(50, 99); op = '+'; answer = a + b; }
        else if (kind === 1) { a = U.randomInt(200, 950); b = U.randomInt(20, 150); op = '-'; answer = a - b; }
        else { a = U.randomInt(11, 99); b = U.randomInt(2, 9); op = '×'; answer = a * b; }
      } else {
        if (kind === 0) { a = U.randomInt(1000, 9000); b = U.randomInt(500, 5000); op = '+'; answer = a + b; }
        else if (kind === 1) { a = U.randomInt(5000, 9000); b = U.randomInt(1000, 4000); op = '-'; answer = a - b; }
        else { a = U.randomInt(100, 999); b = U.randomInt(2, 9); op = '×'; answer = a * b; }
      }
      const prompt = 'Tính: ' + a + ' ' + op + ' ' + b + ' = ?';
      if (existingPrompts.has(prompt)) continue;
      existingPrompts.add(prompt);
      const q = {
        id: 'q_' + U.uid('q'),
        lessonId,
        topicId: lesson.topicId,
        grade: lesson.grade,
        subjectId: lesson.subjectId,
        semester: lesson.semester,
        type: 'fill',
        prompt,
        answers: [String(answer)],
        explanation: a + ' ' + op + ' ' + b + ' = ' + answer + '.',
        hint: '',
        status: 'draft',
        version: 1,
        model: 'rule-engine-v1',
        createdAt: nowIso(),
        approvedBy: null,
        approvedAt: null
      };
      d.questions.push(q);
      created.push(q);
    }
    audit(admin, 'QUESTION_GENERATE', 'Tạo ' + created.length + ' câu hỏi nháp cho bài ' + lesson.title);
    HCM.db.save();
    return created;
  }

  function stableHash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function publicQuestions(lessonId) {
    const d = db();
    const lesson = d.lessons.find(l => l.id === lessonId);
    const own = d.questions.filter(q => q.lessonId === lessonId && q.status === 'approved');
    if (!lesson || own.length >= 20) return own;
    const seen = new Set(own.map(q => q.id));
    const out = own.slice();
    const addFrom = list => {
      if (!list.length) return;
      const start = stableHash(lesson.id) % list.length;
      const ordered = list.slice(start).concat(list.slice(0, start));
      for (const q of ordered) {
        if (out.length >= 20) return;
        if (seen.has(q.id)) continue;
        seen.add(q.id);
        out.push(q);
      }
    };
    addFrom(d.questions.filter(q => q.topicId === lesson.topicId && q.status === 'approved' && q.lessonId !== lesson.id));
    if (out.length < 20) {
      addFrom(d.questions.filter(q => q.grade === lesson.grade && q.subjectId === lesson.subjectId && q.status === 'approved'));
    }
    return out;
  }

  HCM.auth = {
    AuthError,
    currentUser, requireUser, requireAdmin, login, register, logout,
    changePassword, requestPasswordReset,
    sanitize, profilesFor, getOwnedProfile, defaultProfileId, rememberProfile,
    createProfile, updateProfile, deleteProfile, findProfile, avatarEmoji,
    courseForGrade, courseById, enrollmentsFor, hasAccess, accessSummary, requireAccess,
    createOrder, orderById, ordersFor, claimPaid, confirmPayment, cancelOrder,
    progressFor, progressForLesson, completeQuiz,
    recordGameScore, gameBest, gameStatsFor,
    buyAvatar, equipAvatar, achievements, statsFor,
    adminResetPassword, adminResolveResetRequest, adminSetUserStatus, adminUpdateSettings, adminSaveGame,
    adminUpsertTopic, adminDeleteTopic, adminUpsertLesson, adminDeleteLesson,
    validateQuestion, adminUpsertQuestion, adminSetQuestionStatus, adminDeleteQuestion,
    generateQuestions, publicQuestions,
    audit
  };
})();
