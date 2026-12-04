/* Chính tả vui – chọn cách viết đúng theo hình gợi ý */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  const WORDS = [
    { e: '🏫', h: 'Nơi bé học mỗi ngày', w: 'TRƯỜNG', d: ['CHƯỜNG', 'TRƯỜN', 'TRƯỜG'] },
    { e: '📚', h: 'Dùng để đọc và học', w: 'SÁCH', d: ['XÁCH', 'SÁT', 'XÁT'] },
    { e: '✏️', h: 'Dùng để viết', w: 'BÚT', d: ['BÚC', 'BÚP', 'VÚT'] },
    { e: '📏', h: 'Dùng để đo và kẻ', w: 'THƯỚC', d: ['THƯỚT', 'THƯƠC', 'THƯỚP'] },
    { e: '🟩', h: 'Thầy cô viết bài lên đây', w: 'BẢNG', d: ['BẢN', 'BÃNG', 'BẲNG'] },
    { e: '🎒', h: 'Đựng sách vở đến trường', w: 'CẶP', d: ['CẶT', 'CẬP', 'CẮP'] },
    { e: '🪑', h: 'Dùng để ngồi', w: 'GHẾ', d: ['GHỄ', 'GẾ', 'GHẾT'] },
    { e: '🧑‍🏫', h: 'Có nhiều bạn và thầy cô', w: 'LỚP', d: ['LỚT', 'LƠP', 'LỚB'] },
    { e: '🐱', h: 'Con vật kêu meo meo', w: 'MÈO', d: ['MÈU', 'MẸO', 'MÈP'] },
    { e: '🐶', h: 'Con vật trung thành canh nhà', w: 'CHÓ', d: ['CHỐ', 'CHO', 'CHÓT'] },
    { e: '🐟', h: 'Sống dưới nước, bơi bằng vây', w: 'CÁ', d: ['CÁT', 'CẢ', 'CÁC'] },
    { e: '🐔', h: 'Gáy ò ó o mỗi sáng', w: 'GÀ', d: ['GÀN', 'GẢ', 'CÀ'] },
    { e: '🦆', h: 'Bơi giỏi, kêu cạp cạp', w: 'VỊT', d: ['VỊC', 'VỊP', 'DỊT'] },
    { e: '🐷', h: 'Con vật kêu ụt ịt', w: 'HEO', d: ['HÈO', 'HẺO', 'KEO'] },
    { e: '🐵', h: 'Leo trèo rất giỏi', w: 'KHỈ', d: ['KHĨ', 'KHÍ', 'KHI'] },
    { e: '🐯', h: 'Chúa sơn lâm', w: 'HỔ', d: ['HỖ', 'HỒ', 'HỠ'] },
    { e: '🐘', h: 'Con vật to lớn có vòi dài', w: 'VOI', d: ['VÒI', 'VỐI', 'VOĨ'] },
    { e: '🐰', h: 'Tai dài, thích ăn cà rốt', w: 'THỎ', d: ['THÕ', 'THÓ', 'THỢ'] },
    { e: '🐢', h: 'Chậm chạp, mang mai trên lưng', w: 'RÙA', d: ['RŨA', 'RỦA', 'RƯA'] },
    { e: '🐴', h: 'Chạy rất nhanh', w: 'NGỰA', d: ['NGỮA', 'NGỰC', 'NGƯA'] },
    { e: '🐻', h: 'Thích ăn mật ong', w: 'GẤU', d: ['GẨU', 'GẤC', 'CẤU'] },
    { e: '🐿️', h: 'Nhỏ nhắn, thích ăn hạt', w: 'SÓC', d: ['XÓC', 'SỐC', 'SÓT'] },
    { e: '🐦', h: 'Bay lượn trên trời', w: 'CHIM', d: ['TRIM', 'CHIÊM', 'CHIN'] },
    { e: '🦚', h: 'Xòe đuôi lộng lẫy', w: 'CÔNG', d: ['CONG', 'CỒNG', 'CÔN'] },
    { e: '🍊', h: 'Quả tròn, nhiều nước', w: 'CAM', d: ['CAN', 'CÀM', 'CĂM'] },
    { e: '🍎', h: 'Quả đỏ, giòn ngọt', w: 'TÁO', d: ['TÁU', 'TẢO', 'TÁC'] },
    { e: '🥭', h: 'Quả chín vàng, thơm', w: 'XOÀI', d: ['SOÀI', 'XOẠI', 'XOÀN'] },
    { e: '🍌', h: 'Quả cong, màu vàng', w: 'CHUỐI', d: ['TRUỐI', 'CHUỐN', 'CHUÔI'] },
    { e: '🍇', h: 'Quả mọng thành chùm', w: 'NHO', d: ['NGO', 'NHÔ', 'NHỎ'] },
    { e: '🍋', h: 'Quả chua, vỏ xanh', w: 'CHANH', d: ['TRANH', 'CHAN', 'CHĂNH'] },
    { e: '🥥', h: 'Quả có nước ngọt bên trong', w: 'DỪA', d: ['GIỪA', 'DỨA', 'DƯA'] },
    { e: '🍐', h: 'Quả thịt giòn, nhiều hạt', w: 'ỔI', d: ['ỎI', 'ÔI', 'ỔN'] },
    { e: '🌧️', h: 'Nước rơi từ trên trời', w: 'MƯA', d: ['MỨA', 'MỮA', 'MƯƠ'] },
    { e: '☀️', h: 'Ánh sáng ấm áp ban ngày', w: 'NẮNG', d: ['NẮN', 'NẴNG', 'LẮNG'] },
    { e: '🌬️', h: 'Thổi mát, làm diều bay', w: 'GIÓ', d: ['DÓ', 'GIỐ', 'GIỎ'] },
    { e: '🏞️', h: 'Dòng nước chảy ra biển', w: 'SÔNG', d: ['XÔNG', 'SÔN', 'SỒNG'] },
    { e: '⛰️', h: 'Cao, có đỉnh', w: 'NÚI', d: ['NÚT', 'NỦI', 'MÚI'] },
    { e: '🌊', h: 'Mênh mông nước mặn', w: 'BIỂN', d: ['BIỄN', 'BỂN', 'BIỀN'] },
    { e: '🌳', h: 'Nhiều cây cối và muông thú', w: 'RỪNG', d: ['DỪNG', 'RỪN', 'RỪG'] },
    { e: '💧', h: 'Nước chảy trong khe đá', w: 'SUỐI', d: ['XUỐI', 'SUỐN', 'SUÔI'] },
    { e: '🛏️', h: 'Nơi bé ngủ', w: 'GIƯỜNG', d: ['DƯỜNG', 'GIƯỜN', 'GIƯƠNG'] },
    { e: '🪞', h: 'Dùng để soi', w: 'GƯƠNG', d: ['GƯƠN', 'DƯƠNG', 'GƯƠG'] },
    { e: '🍊', h: 'Quả nhỏ, vỏ vàng cam', w: 'QUÝT', d: ['QUÝC', 'QUÍT', 'QUYẾT'] },
    { e: '🌼', h: 'Hoa nở vào ngày Tết', w: 'ĐÀO', d: ['ĐẢO', 'DÀO', 'ĐÀU'] },
    { e: '🥮', h: 'Món ăn làm từ bột', w: 'BÁNH', d: ['BÁN', 'BẮNH', 'BÁCH'] },
    { e: '🧺', h: 'Dùng để đựng quần áo', w: 'RỔ', d: ['DỔ', 'RỖ', 'RỜ'] },
    { e: '🚲', h: 'Xe hai bánh, bé tự đạp', w: 'XE ĐẠP', d: ['XE ĐẠT', 'SE ĐẠP', 'XE ĐẶP'] }
  ];

  G.spelling = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { time: 65 },
        normal: { time: 52 },
        hard: { time: 40 }
      });
      let left = cfg.time;
      let pool = HCM.util.shuffle(WORDS);
      let lock = false;

      api.setScore(0);
      api.setTime(left);
      api.setExtra('Đúng +3 điểm');
      api.stage.innerHTML = '<div class="stage-inner"><div class="spell-game">' +
        '<div class="spell-clue"><span class="spell-emoji" id="spell-emoji"></span>' +
        '<span class="spell-hint" id="spell-hint"></span>' +
        '<span class="spell-prompt">Cách viết nào đúng?</span></div>' +
        '<div class="spell-options" id="spell-opts"></div>' +
        '<div class="spell-status" id="spell-status">Chọn cách viết đúng nhé!</div>' +
        '</div></div>';

      const emojiEl = api.stage.querySelector('#spell-emoji');
      const hintEl = api.stage.querySelector('#spell-hint');
      const optsEl = api.stage.querySelector('#spell-opts');
      const statusEl = api.stage.querySelector('#spell-status');

      function next() {
        if (api.isEnded()) return;
        if (!pool.length) pool = HCM.util.shuffle(WORDS);
        const item = pool.pop();
        lock = false;
        emojiEl.textContent = item.e;
        hintEl.textContent = item.h;
        statusEl.textContent = 'Chọn cách viết đúng nhé!';
        const options = HCM.util.shuffle([item.w].concat(item.d));
        optsEl.innerHTML = options.map(o =>
          '<button type="button" class="spell-opt" data-w="' + HCM.util.escape(o) + '">' + HCM.util.escape(o) + '</button>').join('');
        optsEl.dataset.correct = item.w;
      }

      api.listen(optsEl, 'click', e => {
        const btn = e.target.closest('.spell-opt');
        if (!btn || lock || api.isEnded()) return;
        lock = true;
        const correct = optsEl.dataset.correct;
        Array.from(optsEl.querySelectorAll('.spell-opt')).forEach(b => {
          b.disabled = true;
          if (b.dataset.w === correct) b.classList.add('right');
        });
        if (btn.dataset.w === correct) {
          api.addScore(3);
          statusEl.textContent = '🎉 Chính xác! +3 điểm';
          api.after(700, next);
        } else {
          btn.classList.add('wrong');
          statusEl.textContent = 'Chưa đúng rồi. Cách viết đúng là: ' + correct;
          api.after(1200, next);
        }
      });

      api.every(1000, () => {
        left -= 1;
        api.setTime(Math.max(0, left));
        if (left <= 0) api.end();
      });

      next();
    }
  };
})();
