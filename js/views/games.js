/* Danh sách trò chơi và màn hình chơi */
(function () {
  'use strict';
  const HCM = window.HCM;
  const ui = HCM.ui;

  function db() { return HCM.db.get(); }
  function user() { return HCM.auth.currentUser(); }

  const ADMIN_PREVIEW_ID = 'admin-preview';

  function profileOf(ctx) {
    const u = user();
    if (u.role === 'ADMIN' && ctx.params.profileId === ADMIN_PREVIEW_ID) {
      return { id: ADMIN_PREVIEW_ID, name: 'Quản trị viên', avatar: '🕹️', grade: 1, coins: 0 };
    }
    const p = HCM.auth.getOwnedProfile(u, ctx.params.profileId);
    HCM.auth.rememberProfile(u.id, p.id);
    return p;
  }

  function listRender(ctx) {
    const p = profileOf(ctx);
    const stats = HCM.auth.gameStatsFor(p.id);
    const games = db().games.filter(g => g.enabled !== false);
    return '<div class="page"><div class="container">' +
      '<nav class="breadcrumb"><a href="#/app">Khu vực phụ huynh</a><span>›</span><a href="#/hoc/' + p.id + '">Học tập</a><span>›</span><span>Trò chơi</span></nav>' +
      '<div class="flex items-center gap1 flex-wrap" style="margin-bottom:14px">' + ui.avatar(p, 'sm') +
      '<div><strong>' + ui.esc(p.name) + '</strong><div class="tiny muted">Trò chơi ôn tập • ' + ui.coin(p.coins || 0) + '</div></div>' +
      '<div class="ml-auto flex gap1"><a class="btn btn-ghost btn-sm" href="#/app/thanh-tich/' + p.id + '">🏆 Thành tích</a>' +
      '<a class="btn btn-ghost btn-sm" href="#/hoc/' + p.id + '">📚 Vào học</a></div></div>' +
      '<div class="page-head"><div><h1 style="margin:0">Trò chơi ôn tập</h1><p>Chơi để thư giãn và nhận xu thưởng. Điểm cao sẽ được lưu riêng cho từng bé.</p></div></div>' +
      (games.length ? '<div class="grid grid-3">' + games.map(g => {
        const st = stats[g.id] || { best: 0, plays: 0 };
        return '<a class="card game-card game-link" href="#/choi/' + p.id + '/' + g.id + '" aria-label="Chơi ' + ui.esc(g.name) + '">' +
          '<div class="game-thumb" style="background:linear-gradient(150deg,' + ui.esc(g.color || '#2168d9') + '33,#eaf6ff)"><img class="game-thumb-img" src="' + ui.gameIconFile(g.id) + '" alt="" width="92" height="92"></div>' +
          '<div class="game-body"><h3>' + ui.esc(g.name) + '</h3><p>' + ui.esc(g.desc) + '</p>' +
          '<div class="game-foot"><div class="best-score">🏅 Cao nhất: <b>' + st.best + '</b><div class="tiny muted">' + st.plays + ' lượt chơi</div></div>' +
          '<span class="btn btn-primary btn-sm">Chơi ngay</span></div></div></a>';
      }).join('') + '</div>'
        : ui.emptyState({ emoji: '🎮', title: 'Chưa có trò chơi', text: 'Quản trị viên đang bật trò chơi trở lại.' })) +
      '</div></div>';
  }

  const LEVELS = [
    { id: 'easy', name: 'Dễ', tag: 'Làm quen' },
    { id: 'normal', name: 'Vừa', tag: 'Cân bằng' },
    { id: 'hard', name: 'Khó', tag: 'Thử thách' }
  ];

  function playRender(ctx) {
    const p = profileOf(ctx);
    const preview = p.id === ADMIN_PREVIEW_ID;
    const backHref = preview ? '#/quan-tri/tro-choi' : '#/app/tro-choi/' + p.id;
    const game = db().games.find(g => g.id === ctx.params.gameId);
    if (!game) throw new HCM.auth.AuthError('Không tìm thấy trò chơi.', 'NOT_FOUND');
    if (game.enabled === false && !preview) {
      return '<div class="page"><div class="container game-wrap">' +
        ui.emptyState({ emoji: '🛠️', title: 'Trò chơi đang tạm ẩn', text: 'Quản trị viên đang bảo trì trò chơi này.', action: '<a class="btn btn-primary" href="#/app/tro-choi/' + p.id + '">← Danh sách trò chơi</a>' }) +
        '</div></div>';
    }
    return '<div class="page"><div class="container game-wrap">' +
      '<nav class="breadcrumb"><a href="' + (preview ? '#/quan-tri' : '#/app') + '">' + (preview ? 'Quản trị' : 'Khu vực phụ huynh') + '</a><span>›</span><a href="' + backHref + '">Trò chơi</a><span>›</span><span>' + ui.esc(game.name) + '</span></nav>' +
      '<div class="game-bar">' +
      '<a class="btn btn-ghost btn-sm" href="' + backHref + '">← Thoát</a>' +
      '<span class="title"><img class="game-inline" src="' + ui.gameIconFile(game.id) + '" alt="" width="28" height="28"> ' + ui.esc(game.name) + '</span>' +
      '<div class="game-meta">' +
      '<span class="hud-chip">⭐ <b id="hud-score">0</b></span>' +
      '<span class="hud-chip" id="hud-time-wrap">⏱ <b id="hud-time">—</b></span>' +
      '<span class="hud-chip" id="hud-extra">Chúc bé chơi vui!</span></div></div>' +
      '<div class="game-stage" id="game-stage"></div>' +
      '<p class="form-note" style="margin-top:12px">' + (preview ? 'Chế độ chơi thử từ trang quản trị — điểm và xu không lưu vào hồ sơ bé.' : 'Điểm cao được lưu vào hồ sơ của ' + ui.esc(p.name) + '. Mỗi lượt chơi có thể nhận tối đa 10 xu.') + '</p>' +
      '</div></div>';
  }

  function playMount(root, ctx) {
    const u = user();
    const p = profileOf(ctx);
    const preview = p.id === ADMIN_PREVIEW_ID;
    const backHref = preview ? '#/quan-tri/tro-choi' : '#/app/tro-choi/' + p.id;
    const game = db().games.find(g => g.id === ctx.params.gameId);
    const stage = root.querySelector('#game-stage');
    const hudScore = root.querySelector('#hud-score');
    const hudTimeWrap = root.querySelector('#hud-time-wrap');
    const hudTime = root.querySelector('#hud-time');
    const hudExtra = root.querySelector('#hud-extra');
    let session = null;
    let currentLevel = 'normal';
    try { currentLevel = localStorage.getItem('hcm.level.' + game.id) || 'normal'; } catch (e) { currentLevel = 'normal'; }

    function levelButtons(selected) {
      return LEVELS.map(l => '<button type="button" class="level-btn" data-level="' + l.id + '">' +
        '<span>' + (l.id === selected ? '🔘 ' : '') + l.name + '</span><span class="tag">' + l.tag + '</span></button>').join('');
    }

    function showIntro() {
      const best = HCM.auth.gameBest(p.id, game.id);
      stage.innerHTML = '<div class="game-intro"><div class="game-panel">' +
        '<img class="game-intro-icon" src="' + ui.gameIconFile(game.id) + '" alt="" width="72" height="72">' +
        '<h3>' + ui.esc(game.name) + '</h3>' +
        '<p>' + ui.esc(game.desc) + '</p>' +
        '<div class="alert alert-info tiny" style="text-align:left">📌 ' + ui.esc(game.how) + '</div>' +
        '<div class="levels">' + levelButtons(currentLevel) + '</div>' +
        '<p class="tiny muted">Kỷ lục hiện tại: <b>' + best + '</b> điểm</p>' +
        '<button class="btn btn-gold btn-block btn-lg" type="button" data-start>🚀 Bắt đầu chơi</button>' +
        '</div></div>';
      stage.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
        currentLevel = b.dataset.level;
        try { localStorage.setItem('hcm.level.' + game.id, currentLevel); } catch (e) { /* ignore */ }
        stage.querySelectorAll('[data-level]').forEach(x => {
          const isSel = x.dataset.level === currentLevel;
          x.querySelector('span').textContent = (isSel ? '🔘 ' : '') + LEVELS.find(l => l.id === x.dataset.level).name;
        });
      }));
      stage.querySelector('[data-start]').addEventListener('click', () => startGame(currentLevel));
    }

    function startGame(level) {
      if (session) { session.dispose(); session = null; }
      stage.innerHTML = '<div id="stage-body" style="flex:1;display:flex;flex-direction:column"></div>';
      hudScore.textContent = '0';
      hudTime.textContent = '—';
      hudTimeWrap.style.display = '';
      hudExtra.textContent = 'Chúc bé chơi vui!';
      const module = HCM.games[game.id];
      if (!module || typeof module.start !== 'function') {
        stage.innerHTML = '<div class="game-intro"><div class="game-panel"><h3>Trò chơi chưa sẵn sàng</h3><p>Mô-đun trò chơi chưa được nạp.</p><button class="btn btn-primary" data-back>← Quay lại</button></div></div>';
        stage.querySelector('[data-back]').addEventListener('click', () => HCM.router.go(backHref));
        return;
      }
      session = HCM.games.engine.create({
        stage,
        level,
        game,
        profile: p,
        onScore(n) { hudScore.textContent = n; },
        onExtra(text) { hudExtra.textContent = text; },
        onTime(sec) { hudTime.textContent = sec + 's'; },
        onEnd(score) { session = null; finish(score, level); }
      });
      HCM.router.setCleanup(() => { if (session) { session.dispose(); session = null; } });
      module.start(session);
    }

    function finish(score, level) {
      HCM.router.setCleanup(null);
      let saved = null;
      let err = null;
      if (!preview) {
        try {
          saved = HCM.auth.recordGameScore(u, p.id, game.id, { score, level });
        } catch (ex) { err = ex.message; }
      }
      const best = saved ? saved.best : HCM.auth.gameBest(p.id, game.id);
      stage.innerHTML = '<div class="game-over"><div class="game-panel">' +
        '<div style="font-size:3rem">🏁</div>' +
        '<h3>Kết thúc lượt chơi</h3>' +
        '<div class="score-big">' + score + '</div>' +
        '<p class="tiny muted">điểm • Kỷ lục: <b>' + best + '</b></p>' +
        (saved ? '<span class="coin-earn coin-chip">🪙 +' + saved.coins + ' xu</span>' : '') +
        (saved && saved.isBest ? '<p class="tiny" style="color:var(--grass-dark);font-weight:800">🎉 Kỷ lục mới!</p>' : '') +
        (saved && saved.missionAwards && saved.missionAwards.length
          ? '<div class="alert alert-success tiny" style="text-align:left;margin-top:10px">🎁 ' + saved.missionAwards.map(m => m.name + ' (+' + m.coins + ' xu)').join(', ') + '</div>' : '') +
        (preview ? '<p class="tiny muted" style="margin-top:6px">Chế độ chơi thử: điểm không được lưu vào hồ sơ bé.</p>' : '') +
        (err ? '<div class="alert alert-warn tiny" style="text-align:left">Chưa lưu được điểm: ' + ui.esc(err) + '</div>' : '') +
        '<div class="levels" style="margin-top:14px">' +
        '<button class="btn btn-gold btn-block" type="button" data-replay>🔄 Chơi lại</button>' +
        '<a class="btn btn-soft btn-block" href="' + backHref + '">' + (preview ? '⚙️ Về quản trị trò chơi' : '🎮 Trò chơi khác') + '</a>' +
        (preview ? '' : '<a class="btn btn-ghost btn-block" href="#/hoc/' + p.id + '">📚 Vào học</a>') +
        '</div></div></div>';
      stage.querySelector('[data-replay]').addEventListener('click', () => startGame(level));
    }

    showIntro();
  }

  HCM.views = HCM.views || {};
  HCM.views.games = {
    list: { render: listRender },
    play: { render: playRender, mount: playMount }
  };
})();
