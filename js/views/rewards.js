/* Thành tích, nhiệm vụ ngày và cửa hàng ảnh đại diện */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;
  const cfg = HCM.config;

  function user() { return HCM.auth.currentUser(); }

  function render(ctx) {
    const u = user();
    const p = HCM.auth.getOwnedProfile(u, ctx.params.profileId);
    HCM.auth.rememberProfile(u.id, p.id);
    const stats = HCM.auth.statsFor(p.id);
    const badges = HCM.auth.achievements(p.id);
    const got = badges.filter(b => b.got).length;
    const today = HCM.util.todayKey();
    const m = p.missions && p.missions.date === today ? p.missions : { date: today, lessons: 0, games: 0, coins: 0, claimed: [] };
    const missions = [
      { id: 'm_lesson', icon: '📚', name: 'Học xong 1 bài', desc: 'Hoàn thành một bài luyện tập hôm nay', cur: m.lessons, goal: 1, coins: 5 },
      { id: 'm_games', icon: '🎮', name: 'Chơi 2 trò chơi', desc: 'Chơi hai lượt bất kỳ', cur: m.games, goal: 2, coins: 5 },
      { id: 'm_coins', icon: '🪙', name: 'Kiếm 20 xu hôm nay', desc: 'Học và chơi để nhận xu', cur: m.coins, goal: 20, coins: 10 }
    ];
    const currentAvatarId = p.avatarId || (p.unlockedAvatars && p.unlockedAvatars[0]);
    const g = ui.gradeInfo(p.grade);

    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span><span>Thành tích</span></nav>' +
      '<div class="flex items-center gap1 flex-wrap" style="margin-bottom:14px">' + ui.avatar(p, 'lg') +
      '<div><h1 style="margin:0;font-size:1.5rem">Thành tích của ' + ui.esc(p.name) + '</h1>' +
      '<div class="tiny muted">' + g.emoji + ' ' + ui.esc(g.name) + ' • ' + got + '/' + badges.length + ' huy hiệu</div></div>' +
      '<div class="ml-auto flex gap1">' + ui.coin(p.coins || 0) +
      '<a class="btn btn-ghost btn-sm" href="#/app/tro-choi/' + p.id + '">🎮 Chơi game</a>' +
      '<a class="btn btn-primary btn-sm" href="#/hoc/' + p.id + '">📚 Vào học</a></div></div>' +

      '<div class="grid grid-4" style="margin-bottom:20px">' +
      '<div class="stat-card"><div class="label">📚 Bài hoàn thành</div><div class="value">' + stats.completedLessons + '</div><div class="sub">trên ' + stats.totalLessons + ' bài</div></div>' +
      '<div class="stat-card"><div class="label">💯 Điểm trung bình</div><div class="value">' + stats.avgPercent + '%</div></div>' +
      '<div class="stat-card"><div class="label">🎮 Lượt chơi</div><div class="value">' + stats.gamePlays + '</div></div>' +
      '<div class="stat-card"><div class="label">🪙 Tổng xu đã kiếm</div><div class="value">' + (p.coinsEarned || 0) + '</div></div>' +
      '</div>' +

      '<div class="grid grid-2" style="align-items:start;margin-bottom:20px">' +
      '<div class="card"><div class="flex justify-between items-center"><h3 style="margin:0">🎯 Nhiệm vụ hôm nay</h3><span class="chip">' + ui.date(new Date().toISOString()) + '</span></div>' +
      '<p class="card-sub" style="margin:4px 0 12px">Nhiệm vụ làm mới mỗi ngày. Xu thưởng được cộng tự động khi hoàn thành.</p>' +
      missions.map(mi => {
        const done = m.claimed.includes(mi.id);
        const reached = mi.cur >= mi.goal;
        return '<div class="mission' + (done ? ' done' : '') + '"><div class="micon">' + mi.icon + '</div>' +
          '<div class="mbody"><h5>' + mi.name + '</h5><p>' + mi.desc + ' • +' + mi.coins + ' xu</p>' +
          ui.progress(Math.min(100, Math.round(mi.cur / mi.goal * 100)), 'gold') + '</div>' +
          '<span class="badge ' + (done ? 'badge-green' : reached ? 'badge-gold' : 'badge-gray') + '">' + (done ? 'Đã nhận' : mi.cur + '/' + mi.goal) + '</span></div>';
      }).join('') +
      '</div>' +
      '<div class="card"><div class="flex justify-between items-center"><h3 style="margin:0">🛍️ Đổi ảnh đại diện</h3>' + ui.coin(p.coins || 0) + '</div>' +
      '<p class="card-sub" style="margin:4px 0 12px">Bé dùng xu để mở khóa và chọn ảnh đại diện yêu thích.</p>' +
      '<div class="shop-grid">' + cfg.shopAvatars.map(a => {
        const owned = (p.unlockedAvatars || []).includes(a.id);
        const equipped = currentAvatarId === a.id;
        let action;
        if (equipped) action = '<span class="badge badge-green">Đang dùng</span>';
        else if (owned) action = '<button class="btn btn-xs btn-soft" data-equip="' + a.id + '">Dùng</button>';
        else action = '<button class="btn btn-xs btn-gold" data-buy="' + a.id + '">' + (a.cost ? a.cost + ' xu' : 'Miễn phí') + '</button>';
        return '<div class="shop-item"><span class="avatar" style="font-size:2rem">' + a.emoji + '</span>' +
          '<div class="tiny" style="font-weight:800">' + ui.esc(a.name) + '</div>' +
          '<div class="price">' + (owned ? '✅ Đã mở' : '🪙 ' + a.cost) + '</div>' +
          '<div>' + action + '</div></div>';
      }).join('') + '</div></div>' +
      '</div>' +

      '<div class="card"><div class="flex justify-between items-center" style="margin-bottom:12px"><h3 style="margin:0">🏆 Bộ huy hiệu</h3><span class="chip">' + got + '/' + badges.length + '</span></div>' +
      '<div class="badge-grid">' + badges.map(b => '<div class="badge-card' + (b.got ? '' : ' locked') + '">' +
        '<div class="icon">' + b.icon + '</div><h5>' + ui.esc(b.name) + '</h5><p>' + ui.esc(b.desc) + '</p>' +
        '<div class="tiny" style="margin-top:5px;font-weight:800;color:' + (b.got ? 'var(--grass-dark)' : 'var(--muted)') + '">' + (b.got ? '✅ Đã đạt' : b.progress) + '</div></div>').join('') + '</div>' +
      '<p class="form-note" style="margin-top:12px">Huy hiệu được tính từ tiến độ học, điểm luyện tập, trò chơi và bộ sưu tập ảnh đại diện.</p>' +
      '</div></div></div>';
  }

  function mount(root, ctx) {
    const u = user();
    const p = HCM.auth.getOwnedProfile(u, ctx.params.profileId);
    root.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => {
      try {
        HCM.auth.buyAvatar(u, p.id, b.dataset.buy);
        ui.toast('Đã mở khóa ảnh đại diện mới!', 'ok');
        HCM.router.handle();
      } catch (ex) { ui.toast(ex.message, 'err'); }
    }));
    root.querySelectorAll('[data-equip]').forEach(b => b.addEventListener('click', () => {
      try {
        HCM.auth.equipAvatar(u, p.id, b.dataset.equip);
        ui.toast('Đã đổi ảnh đại diện.', 'ok');
        HCM.router.handle();
      } catch (ex) { ui.toast(ex.message, 'err'); }
    }));
  }

  HCM.views = HCM.views || {};
  HCM.views.rewards = { render, mount };
})();
