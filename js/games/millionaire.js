/* Ai là triệu phú – câu hỏi xã hội cho bé lớp 1 đến lớp 4 */
(function () {
  'use strict';
  const HCM = window.HCM;
  const G = HCM.games;

  // [câu hỏi, 4 đáp án, chỉ số đáp án đúng] – đáp án được xáo trộn khi chơi
  const BANK = [
    ['Ngày Quốc khánh Việt Nam là ngày nào?', ['2/9', '1/6', '20/11', '8/3'], 0],
    ['Thủ đô của Việt Nam là thành phố nào?', ['Hà Nội', 'Huế', 'Đà Nẵng', 'TP. Hồ Chí Minh'], 0],
    ['Quốc kỳ Việt Nam có nền màu gì?', ['Màu đỏ', 'Màu xanh', 'Màu vàng', 'Màu trắng'], 0],
    ['Ai đọc Tuyên ngôn Độc lập ngày 2/9/1945?', ['Chủ tịch Hồ Chí Minh', 'Đại tướng Võ Nguyên Giáp', 'Phạm Văn Đồng', 'Tôn Đức Thắng'], 0],
    ['Trường học là nơi dành cho việc gì?', ['Học tập và vui chơi', 'Bán hàng', 'Chữa bệnh', 'Sửa xe'], 0],
    ['Ai là người dạy học ở trường?', ['Thầy cô giáo', 'Bác sĩ', 'Kỹ sư', 'Đầu bếp'], 0],
    ['Ai chữa bệnh cho mọi người?', ['Bác sĩ', 'Giáo viên', 'Nông dân', 'Thợ may'], 0],
    ['Ai trồng lúa và rau trên đồng ruộng?', ['Nông dân', 'Phi công', 'Thợ may', 'Bác sĩ'], 0],
    ['Người điều khiển ô tô được gọi là gì?', ['Tài xế', 'Phi công', 'Thủy thủ', 'Họa sĩ'], 0],
    ['Người lái máy bay được gọi là gì?', ['Phi công', 'Tài xế', 'Thợ lặn', 'Đầu bếp'], 0],
    ['Biển báo màu đỏ thường báo điều gì?', ['Cấm hoặc nguy hiểm', 'Được đi tự do', 'Đường đang trống', 'Nơi vui chơi'], 0],
    ['Bé nên đi qua đường ở đâu?', ['Trên vạch kẻ dành cho người đi bộ', 'Giữa lòng đường', 'Bất kỳ chỗ nào', 'Sau xe tải'], 0],
    ['Ở thành phố, bé nên đi bộ ở đâu?', ['Trên vỉa hè', 'Giữa lòng đường', 'Sát lan can cầu', 'Trên nóc xe'], 0],
    ['Đèn giao thông màu xanh nghĩa là gì?', ['Được đi', 'Dừng lại', 'Chuẩn bị dừng', 'Cấm rẽ'], 0],
    ['Đèn giao thông màu đỏ nghĩa là gì?', ['Dừng lại', 'Đi tiếp', 'Tăng tốc', 'Được rẽ'], 0],
    ['Khi ngồi sau xe máy, bé cần làm gì?', ['Đội mũ bảo hiểm', 'Đứng lên ghế', 'Thả cả hai tay', 'Che ô'], 0],
    ['Khi đi ô tô, bé nên làm gì?', ['Thắt dây an toàn', 'Mở cửa xe', 'Đứng lên', 'Thò tay ra ngoài'], 0],
    ['Hành vi nào an toàn khi ở nhà?', ['Không tự ý chạm vào ổ điện', 'Chơi với diêm', 'Mở cửa cho người lạ', 'Tự uống thuốc'], 0],
    ['Người lạ rủ bé đi chơi, bé nên làm gì?', ['Từ chối và báo người lớn', 'Đi ngay theo họ', 'Nhận quà rồi đi', 'Giấu chuyện với bố mẹ'], 0],
    ['Khi bị lạc, bé nên làm gì?', ['Tìm chú công an hoặc người lớn gần đó', 'Đi theo người lạ', 'Chạy thật xa', 'Trốn một mình'], 0],
    ['Số điện thoại gọi cứu hỏa là số nào?', ['114', '115', '113', '112'], 0],
    ['Số điện thoại gọi cấp cứu là số nào?', ['115', '114', '113', '112'], 0],
    ['Số điện thoại gọi công an là số nào?', ['113', '114', '115', '112'], 0],
    ['Tết Nguyên đán thường diễn ra vào mùa nào?', ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'], 0],
    ['Ngày 1/6 là ngày gì?', ['Quốc tế Thiếu nhi', 'Nhà giáo Việt Nam', 'Quốc tế Phụ nữ', 'Quốc khánh'], 0],
    ['Ngày 20/11 là ngày gì?', ['Nhà giáo Việt Nam', 'Quốc tế Thiếu nhi', 'Quốc tế Phụ nữ', 'Ngày Quân đội'], 0],
    ['Ngày 8/3 là ngày gì?', ['Quốc tế Phụ nữ', 'Nhà giáo Việt Nam', 'Quốc tế Thiếu nhi', 'Quốc khánh'], 0],
    ['Tết Trung thu có hoạt động nào?', ['Rước đèn và phá cỗ', 'Té nước', 'Đua thuyền', 'Nấu bánh chưng'], 0],
    ['Bánh nào thường có trong ngày Tết?', ['Bánh chưng', 'Bánh mì', 'Bánh xèo', 'Bánh flan'], 0],
    ['Việt Nam nằm ở châu lục nào?', ['Châu Á', 'Châu Âu', 'Châu Phi', 'Châu Mỹ'], 0],
    ['Đất nước Việt Nam có hình dạng giống chữ gì?', ['Chữ S', 'Chữ O', 'Chữ I', 'Chữ V'], 0],
    ['Thành phố nào là trung tâm kinh tế lớn nhất phía Nam?', ['TP. Hồ Chí Minh', 'Hà Nội', 'Hải Phòng', 'Cần Thơ'], 0],
    ['Vịnh Hạ Long thuộc tỉnh nào?', ['Quảng Ninh', 'Quảng Nam', 'Lâm Đồng', 'Khánh Hòa'], 0],
    ['Phố cổ Hội An thuộc tỉnh nào?', ['Quảng Nam', 'Quảng Ninh', 'Lâm Đồng', 'Nghệ An'], 0],
    ['Đà Lạt nổi tiếng với khí hậu như thế nào?', ['Mát mẻ quanh năm', 'Nóng như sa mạc', 'Lạnh có tuyết rơi', 'Khô hạn quanh năm'], 0],
    ['Nha Trang nổi tiếng với điều gì?', ['Biển xanh và bãi cát đẹp', 'Núi tuyết', 'Rừng thông', 'Đồng muối'], 0],
    ['Đỉnh núi cao nhất Việt Nam là đỉnh nào?', ['Phan-xi-păng', 'Ngọc Linh', 'Bà Đen', 'Mẫu Sơn'], 0],
    ['Biển Việt Nam nằm ở phía nào của đất nước?', ['Phía Đông và phía Nam', 'Phía Bắc', 'Phía Tây', 'Chính giữa'], 0],
    ['Đồng bằng lớn nhất Việt Nam là đồng bằng nào?', ['Đồng bằng sông Cửu Long', 'Đồng bằng sông Hồng', 'Đồng bằng Bắc Trung Bộ', 'Đồng bằng Đông Nam Bộ'], 0],
    ['Việt Nam có bao nhiêu dân tộc anh em?', ['54 dân tộc', '50 dân tộc', '60 dân tộc', '45 dân tộc'], 0],
    ['Ngôn ngữ chính thức của Việt Nam là gì?', ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Pháp', 'Tiếng Trung'], 0],
    ['Loài hoa nào được xem là quốc hoa Việt Nam?', ['Hoa sen', 'Hoa hồng', 'Hoa đào', 'Hoa mai'], 0],
    ['Trang phục truyền thống của phụ nữ Việt Nam là gì?', ['Áo dài', 'Kimono', 'Hanbok', 'Sari'], 0],
    ['Trống đồng là biểu tượng văn hóa của nước nào?', ['Việt Nam', 'Nhật Bản', 'Hàn Quốc', 'Thái Lan'], 0],
    ['Ai có công dựng nước đầu tiên?', ['Vua Hùng', 'Trần Hưng Đạo', 'Lý Thường Kiệt', 'Nguyễn Huệ'], 0],
    ['Thăng Long là tên cũ của thành phố nào?', ['Hà Nội', 'Huế', 'Đà Nẵng', 'Sài Gòn'], 0],
    ['Bến Nhà Rồng ở thành phố nào?', ['TP. Hồ Chí Minh', 'Hà Nội', 'Hải Phòng', 'Huế'], 0],
    ['Ngày 30/4/1975 gắn với sự kiện gì?', ['Giải phóng miền Nam, thống nhất đất nước', 'Quốc khánh', 'Ngày Nhà giáo', 'Ngày Thiếu nhi'], 0],
    ['Ngày 19/5 là ngày sinh của ai?', ['Chủ tịch Hồ Chí Minh', 'Đại tướng Võ Nguyên Giáp', 'Trần Hưng Đạo', 'Lý Thường Kiệt'], 0],
    ['Trần Hưng Đạo gắn với chiến thắng chống quân xâm lược nào?', ['Nguyên – Mông', 'Pháp', 'Mỹ', 'Nhật'], 0],
    ['Một năm có bao nhiêu mùa?', ['4 mùa', '2 mùa', '3 mùa', '12 mùa'], 0],
    ['Một tuần có bao nhiêu ngày?', ['7 ngày', '5 ngày', '10 ngày', '12 ngày'], 0],
    ['Mặt trời mọc ở hướng nào?', ['Hướng Đông', 'Hướng Tây', 'Hướng Bắc', 'Hướng Nam'], 0],
    ['Cây xanh mang lại lợi ích gì?', ['Bóng mát và không khí trong lành', 'Rác thải', 'Nước mặn', 'Tiếng ồn'], 0],
    ['Bé nên bỏ rác ở đâu?', ['Vào thùng rác đúng nơi quy định', 'Xuống sông', 'Giữa sân trường', 'Dưới gầm giường'], 0],
    ['Cách nào giúp tiết kiệm nước?', ['Khóa vòi khi không dùng', 'Mở nước cả ngày', 'Để nước rò rỉ', 'Tắm thật lâu'], 0],
    ['Bạn bè trong lớp nên cư xử với nhau thế nào?', ['Đoàn kết và giúp đỡ nhau', 'Tranh giành đồ', 'Bắt nạt bạn', 'Nói xấu bạn'], 0],
    ['Khi người lớn đang nói chuyện, bé nên làm gì?', ['Chờ và chào khi được hỏi', 'Ngắt lời liên tục', 'Hét thật to', 'Bỏ đi không nói'], 0],
    ['Đến nhà bạn chơi, bé nên làm gì?', ['Chào hỏi người lớn trong nhà', 'Tự mở tủ lạnh', 'Chạy khắp nhà', 'Lấy đồ khi chưa xin phép'], 0],
    ['Ai bảo vệ Tổ quốc và giữ gìn biên giới, hải đảo?', ['Các chú bộ đội', 'Giáo viên', 'Bác sĩ', 'Đầu bếp'], 0],
    ['Nghề nào dập lửa và cứu người khi hỏa hoạn?', ['Lính cứu hỏa', 'Thợ may', 'Phi công', 'Họa sĩ'], 0],
    ['Cảnh sát giao thông làm nhiệm vụ gì?', ['Điều khiển và giữ trật tự giao thông', 'Dạy học', 'Trồng lúa', 'Chữa bệnh'], 0],
    ['Lá cờ Tổ quốc có ngôi sao màu gì?', ['Màu vàng', 'Màu đỏ', 'Màu trắng', 'Màu xanh'], 0],
    ['Quốc ca Việt Nam có tên là gì?', ['Tiến quân ca', 'Việt Nam quê hương tôi', 'Đất nước trọn niềm vui', 'Đoàn quân'], 0],
    ['Hồ Gươm nằm ở thành phố nào?', ['Hà Nội', 'Huế', 'Đà Nẵng', 'Cần Thơ'], 0],
    ['Chợ Bến Thành nằm ở thành phố nào?', ['TP. Hồ Chí Minh', 'Hà Nội', 'Hải Phòng', 'Đà Nẵng'], 0],
    ['Để giữ sức khỏe, bé nên làm gì?', ['Ăn đủ chất và vận động mỗi ngày', 'Thức khuya mỗi đêm', 'Ăn thật nhiều kẹo', 'Lười tắm'], 0],
    ['Trước khi ăn, bé nên làm gì?', ['Rửa tay sạch', 'Chạy nhảy', 'Xem tivi', 'Đọc truyện'], 0],
    ['Đánh răng mấy lần mỗi ngày là tốt?', ['2 lần', '0 lần', '1 lần', '5 lần'], 0],
    ['Khi ho, bé nên làm gì?', ['Che miệng bằng khuỷu tay hoặc khăn', 'Ho vào mặt người khác', 'Không cần che', 'Hét thật to'], 0],
    ['Trẻ em có quyền gì?', ['Được học tập, vui chơi và bảo vệ', 'Chỉ được đi làm', 'Không được đi học', 'Tự bán hàng'], 0],
    ['Bổn phận của học sinh là gì?', ['Chăm học và vâng lời cha mẹ, thầy cô', 'Phá đồ đạc', 'Bỏ học', 'Bắt nạt bạn'], 0],
    ['Thấy bạn bị bắt nạt, bé nên làm gì?', ['Báo thầy cô hoặc người lớn', 'Cổ vũ', 'Quay video', 'Bỏ đi'], 0],
    ['Nhặt được của rơi, bé nên làm gì?', ['Trả lại hoặc giao cho người lớn', 'Giữ làm của riêng', 'Vứt đi', 'Đem bán'], 0],
    ['Xếp hàng nơi công cộng thể hiện điều gì?', ['Sự lịch sự và tôn trọng mọi người', 'Sự chậm chạp', 'Sự sợ hãi', 'Sự buồn chán'], 0],
    ['Trên xe buýt, bé nên làm gì?', ['Nhường ghế cho người già và phụ nữ mang thai', 'Chiếm nhiều ghế', 'Chen lấn', 'Hét thật to'], 0],
    ['Khi đến trường muộn, bé nên làm gì?', ['Xin lỗi và vào lớp nhẹ nhàng', 'Bỏ học', 'Nói dối', 'Đứng chơi ngoài cổng'], 0],
    ['Câu “Uống nước nhớ nguồn” nhắc bé điều gì?', ['Biết ơn người đã giúp mình', 'Quên ơn', 'Chỉ lo cho mình', 'Tiết kiệm nước'], 0]
  ];

  G.millionaire = {
    start(api) {
      const cfg = api.levelCfg({
        easy: { sec: 25 },
        normal: { sec: 18 },
        hard: { sec: 13 }
      });
      const TOTAL = 10;
      const rounds = HCM.util.shuffle(BANK.slice()).slice(0, TOTAL).map(item => ({
        text: item[0],
        options: HCM.util.shuffle(item[1].slice()),
        correct: item[1][item[2]]
      }));

      let idx = 0;
      let secLeft = cfg.sec;
      let lock = false;
      let lifeline = true;

      api.setScore(0);
      api.setTime(cfg.sec);
      api.stage.innerHTML = '<div class="stage-inner mq-wrap"><div class="mq-game">' +
        '<div class="mq-head"><span class="mq-step" id="mq-step">Câu 1/' + TOTAL + '</span>' +
        '<button type="button" class="mq-help" id="mq-help">💡 50:50</button></div>' +
        '<div class="mq-question" id="mq-q"></div>' +
        '<div class="mq-options" id="mq-opts"></div>' +
        '<div class="mq-status" id="mq-status">Chọn đáp án đúng nhé!</div>' +
        '</div></div>';

      const stepEl = api.stage.querySelector('#mq-step');
      const helpBtn = api.stage.querySelector('#mq-help');
      const qEl = api.stage.querySelector('#mq-q');
      const optsEl = api.stage.querySelector('#mq-opts');
      const statusEl = api.stage.querySelector('#mq-status');

      function updateHelp() {
        helpBtn.disabled = !lifeline;
        helpBtn.textContent = lifeline ? '💡 50:50' : '💡 Đã dùng';
      }

      function render() {
        if (api.isEnded()) return;
        const r = rounds[idx];
        lock = false;
        secLeft = cfg.sec;
        api.setTime(secLeft);
        api.setExtra('Câu ' + (idx + 1) + '/' + TOTAL + ' • Đúng +10 điểm');
        stepEl.textContent = 'Câu ' + (idx + 1) + '/' + TOTAL;
        qEl.textContent = r.text;
        optsEl.innerHTML = r.options.map((o, i) => '<button type="button" class="mq-opt" data-i="' + i + '">' +
          '<span class="mq-letter">' + 'ABCD'[i] + '</span>' +
          '<span class="mq-text">' + HCM.util.escape(o) + '</span></button>').join('');
        statusEl.textContent = 'Chọn đáp án đúng nhé!';
        updateHelp();
      }

      function revealCorrect() {
        const r = rounds[idx];
        const ci = r.options.indexOf(r.correct);
        Array.from(optsEl.querySelectorAll('.mq-opt')).forEach((b, bi) => {
          b.disabled = true;
          if (bi === ci) b.classList.add('right');
        });
      }

      function fail(message) {
        lock = true;
        revealCorrect();
        statusEl.textContent = message;
        api.after(1600, () => api.end());
      }

      function next() {
        idx += 1;
        if (idx >= TOTAL) {
          lock = true;
          statusEl.textContent = '🎉 Xuất sắc! Bé đã vượt qua cả 10 câu hỏi.';
          api.setExtra('Hoàn thành 10/10 câu');
          api.after(1000, () => api.end());
          return;
        }
        render();
      }

      api.listen(optsEl, 'click', e => {
        const btn = e.target.closest('.mq-opt');
        if (!btn || lock || api.isEnded()) return;
        const r = rounds[idx];
        const ci = r.options.indexOf(r.correct);
        const i = Number(btn.dataset.i);
        lock = true;
        Array.from(optsEl.querySelectorAll('.mq-opt')).forEach((b, bi) => {
          b.disabled = true;
          if (bi === ci) b.classList.add('right');
        });
        if (i === ci) {
          api.addScore(10);
          statusEl.textContent = 'Chính xác! +10 điểm';
          api.after(900, next);
        } else {
          btn.classList.add('wrong');
          fail('Chưa đúng rồi. Đáp án đúng là: ' + r.correct);
        }
      });

      api.listen(helpBtn, 'click', () => {
        if (!lifeline || lock || api.isEnded()) return;
        const r = rounds[idx];
        const ci = r.options.indexOf(r.correct);
        const wrongs = Array.from(optsEl.querySelectorAll('.mq-opt')).filter((b, i) => i !== ci);
        HCM.util.shuffle(wrongs).slice(0, 2).forEach(b => {
          b.classList.add('gone');
          b.disabled = true;
        });
        lifeline = false;
        updateHelp();
        statusEl.textContent = 'Đã loại 2 đáp án sai. Bé chọn 1 trong 2 đáp án còn lại nhé!';
      });

      api.every(1000, () => {
        if (lock || api.isEnded()) return;
        secLeft -= 1;
        api.setTime(Math.max(0, secLeft));
        if (secLeft <= 0) {
          fail('Hết thời gian! Đáp án đúng là: ' + rounds[idx].correct);
        }
      });

      render();
    }
  };
})();
