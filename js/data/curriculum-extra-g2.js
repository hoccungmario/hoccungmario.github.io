/* Chủ đề bổ sung lớp 2 – mỗi chủ đề 4 bài × 5 câu = 20 bài tập */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addTopics;
  const T = (title, icon, description, lessons) => ({ title, icon, description, lessons });
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  /* ================= TOÁN 2 – HK1 ================= */
  add(2, 'toan', 1, [
    T('Bài toán nhiều hơn, ít hơn', '➕', 'Giải bài toán có cụm từ “nhiều hơn”, “ít hơn”.', [
      L('Bài toán nhiều hơn', 'Tìm số lớn hơn bằng phép cộng.', [
        C('Khi bài toán nói “nhiều hơn”, bé lấy số đã biết cộng thêm phần nhiều hơn.'),
        E('Ví dụ', 'Lan có 8 cái kẹo, Mai nhiều hơn Lan 3 cái. Mai có 8 + 3 = 11 cái kẹo.')
      ], [
        MC('Lan có 8 cái kẹo, Mai có nhiều hơn Lan 3 cái. Mai có mấy cái kẹo?', ['5', '8', '11'], 2, '8 + 3 = 11 cái kẹo.'),
        FILL('Có 12 con gà, thêm 5 con nữa. Có tất cả __ con.', '17', '12 + 5 = 17 con gà.'),
        TF('Nếu A nhiều hơn B 4 đơn vị thì A = B + 4.', true, 'Số nhiều hơn bằng số kia cộng phần chênh lệch.'),
        MC('Hùng có 9 viên bi, Nam có nhiều hơn Hùng 6 viên. Nam có:', ['15 viên', '3 viên', '9 viên'], 0, '9 + 6 = 15 viên bi.'),
        ORDER('Sắp xếp các bước giải bài toán nhiều hơn.', ['Đọc đề bài', 'Xác định số nhiều hơn', 'Tính và trả lời'], 'Đọc đề, xác định phần nhiều hơn, rồi tính và trả lời.')
      ]),
      L('Bài toán ít hơn', 'Tìm số bé hơn bằng phép trừ.', [
        C('Khi bài toán nói “ít hơn”, bé lấy số đã biết trừ đi phần ít hơn.'),
        E('Ví dụ', 'Mai có 14 quyển vở, Lan ít hơn Mai 5 quyển. Lan có 14 − 5 = 9 quyển vở.')
      ], [
        MC('Mai có 14 quyển vở, Lan có ít hơn Mai 5 quyển. Lan có:', ['9 quyển', '19 quyển', '5 quyển'], 0, '14 − 5 = 9 quyển vở.'),
        FILL('Có 20 quả cam, bán đi 7 quả. Còn __ quả.', '13', '20 − 7 = 13 quả cam.'),
        TF('Số ít hơn luôn nhỏ hơn số kia.', true, 'Ít hơn nghĩa là số đó bé hơn.'),
        MC('Đội A có 18 bạn, đội B ít hơn đội A 4 bạn. Đội B có:', ['14 bạn', '22 bạn', '4 bạn'], 0, '18 − 4 = 14 bạn.'),
        MATCH('Nối phép tính với kết quả.', [['16 − 6', '10'], ['25 − 5', '20'], ['30 − 7', '23']], '16 − 6 = 10; 25 − 5 = 20; 30 − 7 = 23.')
      ]),
      L('Tìm số lớn, số bé', 'So sánh và sắp xếp các số.', [
        C('Muốn tìm số lớn nhất, bé so sánh các số với nhau. Số bé nhất làm ngược lại.'),
        E('Ví dụ', 'Trong 34, 43, 29: số lớn nhất là 43, số bé nhất là 29.')
      ], [
        MC('Số lớn nhất trong 34, 43, 29 là:', ['34', '43', '29'], 1, '43 lớn hơn 34 và 29.'),
        MC('Số bé nhất trong 56, 48, 65 là:', ['56', '48', '65'], 1, '48 bé hơn 56 và 65.'),
        FILL('Số liền sau của 49 là __.', '50', 'Thêm 1 vào 49 được 50.'),
        TF('Số liền trước của 70 là 69.', true, 'Bớt 1 từ 70 được 69.'),
        ORDER('Sắp xếp các số từ bé đến lớn.', ['18', '27', '36', '45'], 'Thứ tự đúng là 18, 27, 36, 45.')
      ]),
      L('Luyện tập nhiều hơn, ít hơn', 'Vận dụng vào bài toán thực tế.', [
        C('Bé đọc kỹ từ “nhiều hơn” hay “ít hơn” để chọn đúng phép tính.'),
        E('Ví dụ', 'Bao gạo 25 kg, bao ngô nhẹ hơn 7 kg: 25 − 7 = 18 kg.')
      ], [
        MC('Bao gạo nặng 25 kg, bao ngô nhẹ hơn 7 kg. Bao ngô nặng:', ['18 kg', '32 kg', '7 kg'], 0, '25 − 7 = 18 kg.'),
        FILL('Một cửa hàng có 42 chiếc xe, nhập thêm 15 chiếc. Có tất cả __ chiếc.', '57', '42 + 15 = 57 chiếc.'),
        TF('Bài toán “ít hơn” thường dùng phép trừ.', true, 'Ít hơn thì lấy số lớn trừ đi phần chênh lệch.'),
        MC('Tú có 13 bông hoa, Ly có 9 bông. Tú nhiều hơn Ly mấy bông?', ['4 bông', '22 bông', '9 bông'], 0, '13 − 9 = 4 bông.'),
        MATCH('Nối câu hỏi với phép tính phù hợp.', [['Có 15, thêm 6', '15 + 6'], ['Có 20, bớt 8', '20 − 8'], ['Nhiều hơn 5 so với 12', '12 + 5']], 'Thêm thì cộng, bớt thì trừ, nhiều hơn thì cộng.')
      ])
    ])
  ]);

  /* ================= TOÁN 2 – HK2 ================= */
  add(2, 'toan', 2, [
    T('Bảng nhân, chia 6 đến 9', '✖️', 'Ghi nhớ bảng nhân và bảng chia 6, 7, 8, 9.', [
      L('Bảng nhân 6, 7', 'Luyện bảng nhân 6 và 7.', [
        C('Bảng nhân giúp bé tính nhanh. Mỗi tích cách tích trước đó đúng bằng số đang nhân.'),
        E('Ví dụ', '6 × 1 = 6, 6 × 2 = 12, 6 × 3 = 18…')
      ], [
        FILL('6 × 4 = __.', '24', '6 × 4 = 24.'),
        FILL('7 × 5 = __.', '35', '7 × 5 = 35.'),
        MC('6 × 7 = ?', ['42', '36', '48'], 0, '6 × 7 = 42.'),
        TF('7 × 8 = 56.', true, '7 × 8 = 56.'),
        MATCH('Nối phép nhân với kết quả.', [['6 × 3', '18'], ['7 × 4', '28'], ['6 × 9', '54']], '6 × 3 = 18; 7 × 4 = 28; 6 × 9 = 54.')
      ]),
      L('Bảng nhân 8, 9', 'Luyện bảng nhân 8 và 9.', [
        C('Bé học thuộc bảng nhân 8, 9 bằng cách đọc thành tiếng nhiều lần.'),
        E('Ví dụ', '8 × 5 = 40, 9 × 6 = 54.')
      ], [
        FILL('8 × 5 = __.', '40', '8 × 5 = 40.'),
        MC('9 × 6 = ?', ['54', '45', '63'], 0, '9 × 6 = 54.'),
        TF('8 × 8 = 64.', true, '8 × 8 = 64.'),
        FILL('9 × 9 = __.', '81', '9 × 9 = 81.'),
        MC('8 × 7 = ?', ['56', '48', '64'], 0, '8 × 7 = 56.')
      ]),
      L('Bảng chia 6, 7', 'Luyện bảng chia 6 và 7.', [
        C('Chia là tìm số lần lặp lại. Ví dụ 42 : 6 = 7 vì 6 × 7 = 42.'),
        E('Ví dụ', '35 : 7 = 5 vì 7 × 5 = 35.')
      ], [
        FILL('42 : 6 = __.', '7', '42 : 6 = 7.'),
        MC('35 : 7 = ?', ['5', '6', '7'], 0, '35 : 7 = 5.'),
        TF('54 : 6 = 9.', true, '54 : 6 = 9.'),
        FILL('48 : 6 = __.', '8', '48 : 6 = 8.'),
        MATCH('Nối phép chia với kết quả.', [['36 : 6', '6'], ['49 : 7', '7'], ['63 : 7', '9']], '36 : 6 = 6; 49 : 7 = 7; 63 : 7 = 9.')
      ]),
      L('Bảng chia 8, 9', 'Luyện bảng chia 8 và 9.', [
        C('Bé dựa vào bảng nhân để nhớ bảng chia: 56 : 8 = 7 vì 8 × 7 = 56.'),
        E('Ví dụ', '72 : 9 = 8 vì 9 × 8 = 72.')
      ], [
        FILL('64 : 8 = __.', '8', '64 : 8 = 8.'),
        MC('72 : 9 = ?', ['7', '8', '9'], 1, '72 : 9 = 8.'),
        TF('81 : 9 = 9.', true, '81 : 9 = 9.'),
        FILL('56 : 8 = __.', '7', '56 : 8 = 7.'),
        MC('45 : 9 = ?', ['4', '5', '6'], 1, '45 : 9 = 5.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 2 – HK1 ================= */
  add(2, 'tiengviet', 1, [
    T('Từ chỉ đặc điểm – Câu Ai thế nào?', '🎨', 'Nhận biết từ chỉ đặc điểm và đặt câu theo kiểu Ai thế nào.', [
      L('Từ chỉ đặc điểm', 'Tìm từ chỉ màu sắc, hình dáng, tính chất.', [
        C('Từ chỉ đặc điểm cho biết màu sắc, hình dáng, tính chất của sự vật.'),
        E('Ví dụ', 'xanh (màu sắc), cao (hình dáng), ngọt (hương vị).')
      ], [
        MC('Từ nào chỉ đặc điểm?', ['xanh', 'chạy', 'bàn'], 0, 'Xanh là từ chỉ màu sắc.'),
        MC('Từ nào chỉ đặc điểm hình dáng?', ['cao', 'học', 'ăn'], 0, 'Cao chỉ hình dáng.'),
        FILL('Từ chỉ đặc điểm trong câu “Quả cam rất ngọt” là __.', ['ngọt'], 'Ngọt chỉ hương vị của quả cam.'),
        TF('“Vui vẻ” là từ chỉ đặc điểm.', true, 'Vui vẻ chỉ trạng thái, tính chất.'),
        MATCH('Nối từ với nhóm phù hợp.', [['đỏ', 'màu sắc'], ['cao', 'hình dáng'], ['ngọt', 'hương vị']], 'Đỏ chỉ màu sắc, cao chỉ hình dáng, ngọt chỉ hương vị.')
      ]),
      L('Câu Ai thế nào?', 'Nhận biết câu nêu đặc điểm của sự vật.', [
        C('Câu Ai thế nào? thường có hai phần: sự vật (ai/cái gì) và đặc điểm của sự vật đó.'),
        E('Ví dụ', 'Bông hoa rất đẹp. → Ai? Bông hoa. Thế nào? Rất đẹp.')
      ], [
        MC('Câu nào thuộc kiểu Ai thế nào?', ['Bông hoa rất đẹp.', 'Bé đi học.', 'Mẹ nấu cơm.'], 0, 'Câu nêu đặc điểm của bông hoa.'),
        MC('Trong câu “Chú mèo rất ngoan”, từ chỉ đặc điểm là:', ['ngoan', 'chú mèo', 'rất'], 0, 'Ngoan là từ chỉ đặc điểm.'),
        FILL('Điền từ chỉ đặc điểm: “Nước biển rất __.”', ['mặn'], 'Nước biển có vị mặn.'),
        TF('Câu “Bầu trời xanh” là câu Ai thế nào?', true, 'Câu nêu đặc điểm màu sắc của bầu trời.'),
        ORDER('Sắp xếp thành câu Ai thế nào.', ['Cây bàng', 'rất', 'cao'], 'Câu đúng là: Cây bàng rất cao.')
      ]),
      L('Chọn từ phù hợp', 'Chọn từ chỉ đặc điểm đúng ngữ cảnh.', [
        C('Bé đọc cả câu để chọn từ phù hợp với sự vật và hoàn cảnh.'),
        E('Ví dụ', 'Mùa đông trời rất lạnh. Viên đường rất ngọt.')
      ], [
        MC('Chọn từ thích hợp: “Mùa đông trời rất __.”', ['lạnh', 'nóng', 'ngọt'], 0, 'Mùa đông trời lạnh.'),
        MC('Chọn từ thích hợp: “Con thỏ có bộ lông __.”', ['trắng', 'cứng', 'đắng'], 0, 'Bộ lông thỏ thường trắng và mềm.'),
        FILL('Chọn từ: “Viên đường rất __.”', ['ngọt'], 'Đường có vị ngọt.'),
        TF('Có thể dùng từ “cao” để nói về cây cối.', true, 'Cây có thể cao.'),
        MATCH('Nối sự vật với đặc điểm phù hợp.', [['Mặt trời', 'nóng'], ['Bông tuyết', 'lạnh'], ['Chanh', 'chua']], 'Mặt trời nóng, bông tuyết lạnh, chanh chua.')
      ]),
      L('Luyện tập từ chỉ đặc điểm', 'Ôn tập và vận dụng.', [
        C('Bé tìm từ chỉ đặc điểm trong câu và đặt câu mới.'),
        E('Ví dụ', 'Em bé rất xinh. → xinh là từ chỉ đặc điểm.')
      ], [
        MC('Câu nào có từ chỉ đặc điểm?', ['Em bé rất xinh.', 'Em bé ăn cơm.', 'Em bé đi học.'], 0, 'Xinh là từ chỉ đặc điểm.'),
        FILL('Từ trái nghĩa với “cao” là __.', ['thấp'], 'Cao và thấp là hai từ trái nghĩa.'),
        TF('“Nhanh” và “chậm” là hai từ chỉ đặc điểm trái nghĩa.', true, 'Nhanh và chậm trái nghĩa nhau.'),
        MC('Câu “Đôi mắt bé đen láy” trả lời cho câu hỏi nào?', ['Ai thế nào?', 'Ai làm gì?', 'Khi nào?'], 0, 'Câu nêu đặc điểm của đôi mắt.'),
        ORDER('Sắp xếp thành câu hoàn chỉnh.', ['Chú', 'chim', 'hót', 'rất', 'hay'], 'Câu đúng là: Chú chim hót rất hay.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 2 – HK2 ================= */
  add(2, 'tiengviet', 2, [
    T('Đọc hiểu và viết đoạn', '📚', 'Đọc hiểu đoạn văn và viết đoạn văn ngắn.', [
      L('Đọc hiểu: Cây bàng', 'Đọc đoạn văn và trả lời câu hỏi.', [
        PASSAGE('Trước sân trường có một cây bàng. Mùa hè, tán bàng xòe rộng che mát cả sân. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng dần. Các bạn học sinh thường chơi dưới gốc bàng.'),
        TIP('Bé đọc chậm và tìm từ khóa trong câu hỏi.')
      ], [
        MC('Cây bàng trồng ở đâu?', ['Trước sân trường', 'Trong lớp học', 'Sau nhà'], 0, 'Đoạn văn mở đầu: Trước sân trường có một cây bàng.', { passage: 'Trước sân trường có một cây bàng. Mùa hè, tán bàng xòe rộng che mát cả sân. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng dần. Các bạn học sinh thường chơi dưới gốc bàng.' }),
        MC('Mùa hè, tán bàng thế nào?', ['Xòe rộng che mát', 'Rụng hết lá', 'Không có lá'], 0, 'Mùa hè tán bàng xòe rộng che mát cả sân.', { passage: 'Trước sân trường có một cây bàng. Mùa hè, tán bàng xòe rộng che mát cả sân. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng dần. Các bạn học sinh thường chơi dưới gốc bàng.' }),
        MC('Mùa đông, lá bàng chuyển sang màu gì?', ['Màu đỏ', 'Màu xanh', 'Màu vàng'], 0, 'Đoạn văn nói lá bàng chuyển sang màu đỏ.', { passage: 'Trước sân trường có một cây bàng. Mùa hè, tán bàng xòe rộng che mát cả sân. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng dần. Các bạn học sinh thường chơi dưới gốc bàng.' }),
        TF('Các bạn học sinh thường chơi dưới gốc bàng.', true, 'Câu cuối cho biết điều đó.', { passage: 'Trước sân trường có một cây bàng. Mùa hè, tán bàng xòe rộng che mát cả sân. Mùa đông, lá bàng chuyển sang màu đỏ rồi rụng dần. Các bạn học sinh thường chơi dưới gốc bàng.' }),
        FILL('Cây bàng che mát cả __.', ['sân'], 'Tán bàng che mát cả sân.')
      ]),
      L('Đọc hiểu: Chú chim sâu', 'Đọc đoạn văn và trả lời câu hỏi.', [
        PASSAGE('Chú chim sâu nhỏ xíu bay đến vườn nhà em. Chú đậu trên cành chanh, nghiêng đầu tìm sâu. Mỗi lần bắt được sâu, chú lại kêu “chích chích”. Em rất thích chú chim này.'),
        TIP('Chú ý các từ chỉ hoạt động của chim.')
      ], [
        MC('Chim sâu bay đến đâu?', ['Vườn nhà em', 'Sân trường', 'Bờ biển'], 0, 'Chim sâu bay đến vườn nhà em.', { passage: 'Chú chim sâu nhỏ xíu bay đến vườn nhà em. Chú đậu trên cành chanh, nghiêng đầu tìm sâu. Mỗi lần bắt được sâu, chú lại kêu “chích chích”. Em rất thích chú chim này.' }),
        MC('Chim đậu trên cành cây gì?', ['Cành chanh', 'Cành bàng', 'Cành phượng'], 0, 'Chim đậu trên cành chanh.', { passage: 'Chú chim sâu nhỏ xíu bay đến vườn nhà em. Chú đậu trên cành chanh, nghiêng đầu tìm sâu. Mỗi lần bắt được sâu, chú lại kêu “chích chích”. Em rất thích chú chim này.' }),
        MC('Chim sâu tìm gì?', ['Tìm sâu', 'Tìm hoa', 'Tìm nước'], 0, 'Chim sâu nghiêng đầu tìm sâu.', { passage: 'Chú chim sâu nhỏ xíu bay đến vườn nhà em. Chú đậu trên cành chanh, nghiêng đầu tìm sâu. Mỗi lần bắt được sâu, chú lại kêu “chích chích”. Em rất thích chú chim này.' }),
        TF('Chim sâu kêu “chích chích”.', true, 'Mỗi lần bắt được sâu, chim kêu “chích chích”.', { passage: 'Chú chim sâu nhỏ xíu bay đến vườn nhà em. Chú đậu trên cành chanh, nghiêng đầu tìm sâu. Mỗi lần bắt được sâu, chú lại kêu “chích chích”. Em rất thích chú chim này.' }),
        FILL('Em rất __ chú chim này.', ['thích'], 'Câu cuối: Em rất thích chú chim này.')
      ]),
      L('Viết đoạn 2–3 câu', 'Viết đoạn văn ngắn về con vật.', [
        C('Đoạn văn thường có câu mở đoạn, câu tả đặc điểm và câu kết đoạn.'),
        E('Ví dụ', 'Nhà em có một con mèo. Bộ lông của nó màu vàng. Em rất yêu con mèo.')
      ], [
        MC('Câu nào mở đầu đoạn văn tả con mèo hợp lý?', ['Nhà em có một con mèo.', 'Con mèo chạy rất nhanh.', 'Em thích ăn cơm.'], 0, 'Câu mở đoạn giới thiệu con mèo.'),
        ORDER('Sắp xếp các câu thành đoạn hợp lý.', ['Nhà em có một con mèo.', 'Bộ lông của nó màu vàng.', 'Em rất yêu con mèo.'], 'Mở đoạn giới thiệu, tả đặc điểm, kết đoạn nêu tình cảm.'),
        FILL('Viết câu tả màu lông mèo: “Con mèo có bộ lông __.”', ['vàng', 'trắng', 'đen'], 'Có thể chọn màu lông phù hợp với con mèo em biết.'),
        TF('Các câu trong đoạn văn cần liên quan đến nhau.', true, 'Đoạn văn phải cùng nói về một sự việc.'),
        MC('Câu kết đoạn phù hợp khi tả con mèo:', ['Em rất yêu con mèo.', 'Hôm qua trời mưa.', 'Em đi học.'], 0, 'Câu kết thể hiện tình cảm với con mèo.')
      ]),
      L('Sắp xếp câu thành đoạn', 'Sắp xếp các câu theo thứ tự hợp lý.', [
        C('Bé đọc các câu, tìm câu mở đoạn, câu phát triển ý và câu kết đoạn.'),
        E('Ví dụ', 'Giới thiệu cây → tả cây → nêu tình cảm.')
      ], [
        ORDER('Sắp xếp thành đoạn văn tả cây bàng.', ['Sân trường em có cây bàng.', 'Cây có tán lá rộng.', 'Giờ ra chơi, chúng em chơi dưới gốc bàng.'], 'Mở đoạn giới thiệu cây, tiếp theo tả tán lá, cuối cùng nói hoạt động dưới gốc cây.'),
        MC('Câu nào phù hợp nhất để kết đoạn?', ['Em rất thích cây bàng.', 'Con cá bơi.', 'Mẹ nấu cơm.'], 0, 'Câu kết phù hợp với nội dung tả cây bàng.'),
        FILL('Từ chỉ thời gian trong câu “Sáng nay, em đi học” là __.', ['sáng nay'], 'Sáng nay cho biết thời gian.'),
        TF('Các câu trong đoạn văn nên cùng nói về một sự việc.', true, 'Đoạn văn cần thống nhất nội dung.'),
        MC('Đoạn văn hay cần:', ['Các câu liên quan và sắp xếp hợp lý', 'Các câu rời rạc', 'Chỉ một từ'], 0, 'Các câu cần liên quan và sắp xếp hợp lý.')
      ])
    ])
  ]);
})();
