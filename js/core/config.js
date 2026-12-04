/* Học cùng Mario – cấu hình chung */
(function () {
  'use strict';
  const HCM = window.HCM = window.HCM || {};

  HCM.config = {
    brand: 'Học cùng Mario',
    tagline: 'Học Toán & Tiếng Việt từ tiền tiểu học đến lớp 4 thật vui',
    version: '1.0.0',
    dbVersion: 1,
    dbKey: 'hcm.db.v1',
    sessionKey: 'hcm.session.v1',
    sessionHours: 12,
    priceDefault: 59000,
    maxProfilesPerParent: 5,
    maxLoginAttempts: 5,
    lockMinutes: 5,
    passwordIterations: 150000,
    maxAuditLogs: 1200,
    otpTtlMinutes: 10,
    demo: {
      adminEmail: 'admin@hocungmario.vn',
      adminPassword: 'Mario@2026',
      parentEmail: 'phuhuynh@demo.vn',
      parentPassword: 'Demo@1234'
    },
    defaultSettings: {
      bankId: '970415',
      bankName: 'VietinBank',
      accountNo: '108872280265',
      accountName: 'HOC CUNG MARIO',
      qrImage: 'assets/img/vietqr-vietinbank.jpg',
      supportEmail: 'hotro@hocungmario.vn',
      supportPhone: '0900 000 000',
      demoBank: false
    },
    subjects: [
      { id: 'toan', name: 'Toán', emoji: '🔢', color: '#2168d9', soft: '#e7f1ff' },
      { id: 'tiengviet', name: 'Tiếng Việt', emoji: '📖', color: '#d9741c', soft: '#fff0e1' }
    ],
    grades: [
      { grade: 0, name: 'Tiền tiểu học', emoji: '🧸', color: '#e0679a', soft: '#fde8f1', desc: 'Làm quen chữ cái, số đếm và tư duy' },
      { grade: 1, name: 'Lớp 1', emoji: '🐣', color: '#2fbf71', soft: '#e1f8ec', desc: 'Toán & Tiếng Việt lớp 1' },
      { grade: 2, name: 'Lớp 2', emoji: '🐰', color: '#2168d9', soft: '#e7f1ff', desc: 'Toán & Tiếng Việt lớp 2' },
      { grade: 3, name: 'Lớp 3', emoji: '🦊', color: '#7c5cff', soft: '#efeaff', desc: 'Toán & Tiếng Việt lớp 3' },
      { grade: 4, name: 'Lớp 4', emoji: '🦉', color: '#e0831f', soft: '#fff1de', desc: 'Toán & Tiếng Việt lớp 4' }
    ],
    shopAvatars: [
      { id: 'rabbit', emoji: '🐰', name: 'Thỏ con', cost: 0 },
      { id: 'fox', emoji: '🦊', name: 'Cáo con', cost: 0 },
      { id: 'panda', emoji: '🐼', name: 'Gấu trúc', cost: 30 },
      { id: 'tiger', emoji: '🐯', name: 'Hổ con', cost: 45 },
      { id: 'frog', emoji: '🐸', name: 'Ếch xanh', cost: 60 },
      { id: 'lion', emoji: '🦁', name: 'Sư tử', cost: 80 },
      { id: 'unicorn', emoji: '🦄', name: 'Kỳ lân', cost: 120 },
      { id: 'rocket', emoji: '🚀', name: 'Tên lửa', cost: 150 }
    ],
    games: [
      {
        id: 'whack', name: 'Đập chuột', emoji: '🔨', color: '#f5b73b',
        desc: 'Đập thật nhanh những chú chuột tinh nghịch trong 40 giây.',
        how: 'Chạm hoặc bấm vào chuột khi nó thò lên khỏi hang. Chuột vàng được nhiều điểm hơn.'
      },
      {
        id: 'snake', name: 'Rắn săn mồi', emoji: '🐍', color: '#3fbf7f',
        desc: 'Điều khiển chú rắn ăn trái cây và lớn dần lên.',
        how: 'Dùng nút mũi tên hoặc vuốt màn hình để đổi hướng. Tránh đụng tường và đuôi của mình.'
      },
      {
        id: 'puzzle', name: 'Xếp hình', emoji: '🧩', color: '#7c8cff',
        desc: 'Trượt các ô số về đúng thứ tự thật nhanh.',
        how: 'Chạm vào ô cạnh ô trống để trượt. Sắp xếp các số từ nhỏ đến lớn.'
      },
      {
        id: 'fruit', name: 'Bắt trái cây', emoji: '🍎', color: '#ff8a5c',
        desc: 'Hứng trái cây rơi bằng chiếc giỏ xinh xắn.',
        how: 'Kéo chuột hoặc vuốt màn hình để di chuyển giỏ. Nhặt trái cây và tránh bom.'
      },
      {
        id: 'balloon', name: 'Nổ bóng bay', emoji: '🎈', color: '#ff6fa5',
        desc: 'Chạm vào bóng bay để làm chúng nổ trong 45 giây.',
        how: 'Chạm vào bóng bay để ghi điểm. Bóng vàng được nhiều điểm, bóng đen thì mất điểm.'
      },
      {
        id: 'brick', name: 'Phá gạch', emoji: '🧱', color: '#ef7a4f',
        desc: 'Điều khiển thanh đỡ và phá hết những viên gạch nhiều màu.',
        how: 'Di chuyển thanh đỡ bằng chuột hoặc phím trái/phải để giữ bóng. Phá hết gạch để thắng.'
      },
      {
        id: 'flappy', name: 'Chim bay', emoji: '🐤', color: '#4fb3e8',
        desc: 'Giúp chú chim nhỏ bay qua những ống nước.',
        how: 'Chạm màn hình hoặc bấm phím cách để chim bay lên. Đừng để chim chạm ống hay mặt đất.'
      },
      {
        id: 'caro', name: 'Cờ caro', emoji: '⭕', color: '#b0885a',
        desc: 'Thi đấu cờ caro cùng bạn Mario trên bàn cờ 9 × 9.',
        how: 'Bạn là ❌. Chạm vào ô trống để đánh. Ai có 5 quân liên tiếp trước sẽ thắng.'
      },
      {
        id: 'memory', name: 'Lật thẻ ghi nhớ', emoji: '🃏', color: '#9a7bf0',
        desc: 'Lật các thẻ để tìm những cặp hình giống nhau.',
        how: 'Lật hai thẻ mỗi lượt. Nếu hai hình giống nhau, cặp thẻ sẽ ở lại. Tìm hết các cặp càng ít lượt càng tốt.'
      },
      {
        id: 'millionaire', name: 'Ai là triệu phú', emoji: '💰', color: '#7b61ff',
        desc: 'Trả lời 10 câu hỏi về xã hội, cuộc sống và thế giới quanh bé để chinh phục điểm thưởng.',
        how: 'Chọn một trong bốn đáp án A, B, C, D. Trả lời đúng để đi tiếp, dùng quyền trợ giúp 50:50 khi cần. Hết thời gian hoặc chọn sai là kết thúc lượt chơi.'
      },
      {
        id: 'math', name: 'Toán nhanh', emoji: '🧮', color: '#2f9e6f',
        desc: 'Tính nhẩm thật nhanh các phép cộng, trừ, nhân, chia trong thời gian ngắn.',
        how: 'Chọn đáp án đúng cho phép tính hiện ra. Trả lời đúng liên tiếp để nhận thêm điểm thưởng trước khi hết giờ.'
      },
      {
        id: 'scramble', name: 'Xếp chữ', emoji: '🔤', color: '#e1872d',
        desc: 'Ghép các chữ cái xáo trộn thành từ đúng theo gợi ý hình ảnh.',
        how: 'Chạm vào từng chữ cái để xếp thành từ. Chạm lại vào chữ đã xếp để bỏ ra. Xếp đúng càng nhiều từ càng tốt trước khi hết giờ.'
      },
      {
        id: 'spelling', name: 'Chính tả vui', emoji: '✍️', color: '#d15b9b',
        desc: 'Nhìn hình gợi ý và chọn cách viết đúng của từ.',
        how: 'Mỗi lượt có một hình gợi ý và bốn cách viết. Chạm vào cách viết đúng để ghi điểm và chuyển sang từ tiếp theo.'
      }
    ]
  };

  HCM.util = {
    uid(prefix) {
      const rnd = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
        : Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      return (prefix || 'id') + '_' + rnd;
    },
    todayKey(d) {
      const x = d ? new Date(d) : new Date();
      const p = n => String(n).padStart(2, '0');
      return x.getFullYear() + '-' + p(x.getMonth() + 1) + '-' + p(x.getDate());
    },
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    clamp(n, min, max) { return Math.max(min, Math.min(max, n)); },
    randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },
    sleep(ms) { return new Promise(r => setTimeout(r, ms)); },
    clone(obj) {
      if (window.structuredClone) return structuredClone(obj);
      return JSON.parse(JSON.stringify(obj));
    },
    escape(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
  };
})();
