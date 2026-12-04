/* Xếp chữ – ghép chữ cái xáo trộn thành từ đúng */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  const WORDS = [
    { w: 'MÈO', e: '🐱', h: 'Con vật kêu meo meo' },
    { w: 'CHÓ', e: '🐶', h: 'Con vật trung thành canh nhà' },
    { w: 'CÁ', e: '🐟', h: 'Sống dưới nước, bơi bằng vây' },
    { w: 'GÀ', e: '🐔', h: 'Gáy ò ó o mỗi sáng' },
    { w: 'VỊT', e: '🦆', h: 'Bơi giỏi, kêu cạp cạp' },
    { w: 'HEO', e: '🐷', h: 'Con vật kêu ụt ịt' },
    { w: 'BÒ', e: '🐄', h: 'Được nuôi để lấy sữa' },
    { w: 'KHỈ', e: '🐵', h: 'Leo trèo rất giỏi' },
    { w: 'HỔ', e: '🐯', h: 'Chúa sơn lâm' },
    { w: 'VOI', e: '🐘', h: 'Con vật to lớn có vòi dài' },
    { w: 'THỎ', e: '🐰', h: 'Tai dài, thích ăn cà rốt' },
    { w: 'RÙA', e: '🐢', h: 'Chậm chạp, mang mai trên lưng' },
    { w: 'NGỰA', e: '🐴', h: 'Chạy nhanh, được con người cưỡi' },
    { w: 'GẤU', e: '🐻', h: 'To lớn, thích ăn mật ong' },
    { w: 'SÓC', e: '🐿️', h: 'Nhỏ nhắn, thích ăn hạt' },
    { w: 'CHIM', e: '🐦', h: 'Bay lượn trên trời' },
    { w: 'CÔNG', e: '🦚', h: 'Xòe đuôi lộng lẫy' },
    { w: 'HƯƠU', e: '🦌', h: 'Có sừng, sống trong rừng' },
    { w: 'CUA', e: '🦀', h: 'Bò ngang, có càng' },
    { w: 'TÔM', e: '🦐', h: 'Sống dưới nước, mình cong' },
    { w: 'ONG', e: '🐝', h: 'Hút mật hoa' },
    { w: 'KIẾN', e: '🐜', h: 'Chăm chỉ tha mồi' },
    { w: 'BƯỚM', e: '🦋', h: 'Có cánh sặc sỡ' },
    { w: 'CAM', e: '🍊', h: 'Quả tròn, nhiều nước' },
    { w: 'TÁO', e: '🍎', h: 'Quả đỏ, giòn ngọt' },
    { w: 'XOÀI', e: '🥭', h: 'Quả chín vàng, thơm' },
    { w: 'MÍT', e: '🍈', h: 'Quả to, nhiều múi vàng' },
    { w: 'NHO', e: '🍇', h: 'Quả mọng thành chùm' },
    { w: 'CHUỐI', e: '🍌', h: 'Quả cong, màu vàng' },
    { w: 'DƯA', e: '🍉', h: 'Quả mùa hè, ruột đỏ' },
    { w: 'CHANH', e: '🍋', h: 'Quả chua, vỏ xanh' },
    { w: 'QUÝT', e: '🍊', h: 'Quả nhỏ, vỏ vàng cam' },
    { w: 'SÁCH', e: '📚', h: 'Chứa nhiều kiến thức' },
    { w: 'BÚT', e: '✏️', h: 'Dùng để viết' },
    { w: 'THƯỚC', e: '📏', h: 'Dùng để đo và kẻ' },
    { w: 'BẢNG', e: '🟩', h: 'Thầy cô viết bài lên đây' },
    { w: 'CẶP', e: '🎒', h: 'Đựng sách vở đến trường' },
    { w: 'GHẾ', e: '🪑', h: 'Dùng để ngồi' },
    { w: 'LỚP', e: '🧑‍🏫', h: 'Có nhiều bạn và thầy cô' },
    { w: 'TRƯỜNG', e: '🏫', h: 'Ngôi nhà thứ hai của bé' },
    { w: 'MƯA', e: '🌧️', h: 'Nước rơi từ trên trời' },
    { w: 'NẮNG', e: '☀️', h: 'Ánh sáng ấm áp ban ngày' },
    { w: 'GIÓ', e: '🌬️', h: 'Thổi mát, làm diều bay' },
    { w: 'MÂY', e: '☁️', h: 'Trắng xốp, trôi trên trời' },
    { w: 'SÔNG', e: '🏞️', h: 'Dòng nước chảy ra biển' },
    { w: 'NÚI', e: '⛰️', h: 'Cao, có đỉnh' },
    { w: 'BIỂN', e: '🌊', h: 'Mênh mông nước mặn' },
    { w: 'RỪNG', e: '🌳', h: 'Nhiều cây cối và muông thú' },
    { w: 'SUỐI', e: '💧', h: 'Nước chảy trong khe đá' }
  ];

  function shuffleLetters(word) {
    const letters = Array.from(word);
    for (let i = 0; i < 6; i++) {
      const next = HCM.util.shuffle(letters);
      if (next.join('') !== word) return next;
    }
    return letters.reverse();
  }

  G.scramble = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { time: 80, filter: w => w.w.length <= 4 },
        normal: { time: 65, filter: () => true },
        hard: { time: 50, filter: w => w.w.length >= 4 }
      });
      let left = cfg.time;
      let pool = [];
      let last = '';
      let chosen = [];
      let tiles = [];
      let word = null;
      let lock = false;

      api.setScore(0);
      api.setTime(left);
      api.setExtra('Xếp đúng +5 điểm');
      api.stage.innerHTML = '<div class="stage-inner"><div class="scr-game">' +
        '<div class="scr-clue"><span class="scr-emoji" id="scr-emoji"></span>' +
        '<span class="scr-hint" id="scr-hint"></span></div>' +
        '<div class="scr-answer" id="scr-answer"></div>' +
        '<div class="scr-tiles" id="scr-tiles"></div>' +
        '<div class="scr-status" id="scr-status">Chạm vào chữ cái để xếp thành từ nhé!</div>' +
        '</div></div>';

      const emojiEl = api.stage.querySelector('#scr-emoji');
      const hintEl = api.stage.querySelector('#scr-hint');
      const answerEl = api.stage.querySelector('#scr-answer');
      const tilesEl = api.stage.querySelector('#scr-tiles');
      const statusEl = api.stage.querySelector('#scr-status');

      function refill() {
        pool = HCM.util.shuffle(WORDS.filter(cfg.filter)).filter(x => x.w !== last);
        if (!pool.length) pool = HCM.util.shuffle(WORDS.filter(cfg.filter));
      }

      function update() {
        const answer = chosen.map(i => tiles[i].ch).join('');
        answerEl.innerHTML = Array.from(word.w).map((ch, i) => {
          const placed = chosen[i] != null;
          return '<button type="button" class="scr-slot' + (placed ? ' filled' : '') + '" data-slot="' + i + '">' +
            (placed ? HCM.util.escape(tiles[chosen[i]].ch) : '') + '</button>';
        }).join('');
        Array.from(tilesEl.querySelectorAll('.scr-tile')).forEach((b, i) => {
          b.classList.toggle('used', chosen.indexOf(i) >= 0);
        });
        if (answer.length === word.w.length) {
          lock = true;
          api.after(180, () => check(answer));
        }
      }

      function check(answer) {
        if (answer === word.w) {
          answerEl.classList.add('ok');
          api.addScore(5);
          statusEl.textContent = '🎉 Chính xác! +5 điểm';
          api.after(750, next);
        } else {
          answerEl.classList.add('bad');
          statusEl.textContent = 'Chưa đúng rồi, thử lại nhé!';
          api.after(750, () => {
            answerEl.classList.remove('bad');
            chosen = [];
            lock = false;
            update();
            statusEl.textContent = 'Chạm lại vào chữ đã xếp để bỏ ra nhé!';
          });
        }
      }

      function next() {
        if (api.isEnded()) return;
        if (!pool.length) refill();
        word = pool.pop();
        last = word.w;
        chosen = [];
        lock = false;
        emojiEl.textContent = word.e;
        hintEl.textContent = word.h;
        answerEl.classList.remove('ok', 'bad');
        statusEl.textContent = 'Chạm vào chữ cái để xếp thành từ nhé!';
        tiles = shuffleLetters(word.w).map((ch, i) => ({ ch, id: i }));
        tilesEl.innerHTML = tiles.map((t, i) =>
          '<button type="button" class="scr-tile" data-tile="' + i + '">' + HCM.util.escape(t.ch) + '</button>').join('');
        update();
      }

      api.listen(tilesEl, 'click', e => {
        const btn = e.target.closest('.scr-tile');
        if (!btn || lock || api.isEnded()) return;
        const i = Number(btn.dataset.tile);
        if (chosen.indexOf(i) >= 0) return;
        chosen.push(i);
        update();
      });

      api.listen(answerEl, 'click', e => {
        const slot = e.target.closest('.scr-slot');
        if (!slot || lock || api.isEnded()) return;
        const pos = Number(slot.dataset.slot);
        if (chosen[pos] == null) return;
        chosen.splice(pos, 1);
        update();
      });

      api.every(1000, () => {
        left -= 1;
        api.setTime(Math.max(0, left));
        if (left <= 0) api.end();
      });

      refill();
      next();
    }
  };
})();
