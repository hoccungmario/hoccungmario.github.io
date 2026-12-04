/* Chủ đề bổ sung lớp 3 – mỗi chủ đề 4 bài × 5 câu = 20 bài tập */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addTopics;
  const T = (title, icon, description, lessons) => ({ title, icon, description, lessons });
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  /* ================= TOÁN 3 – HK1 ================= */
  add(3, 'toan', 1, [
    T('Biểu thức và tính giá trị', '🧮', 'Tính giá trị biểu thức có cộng, trừ, nhân, chia và dấu ngoặc.', [
      L('Biểu thức cộng, trừ', 'Tính từ trái sang phải.', [
        C('Biểu thức chỉ có phép cộng và phép trừ thì bé thực hiện lần lượt từ trái sang phải.'),
        E('Ví dụ', '25 + 14 − 9 = 39 − 9 = 30.')
      ], [
        MC('Tính 25 + 14 − 9 = ?', ['30', '40', '20'], 0, '25 + 14 = 39; 39 − 9 = 30.'),
        FILL('40 − 15 + 7 = __.', '32', '40 − 15 = 25; 25 + 7 = 32.'),
        TF('Trong biểu thức chỉ có cộng, trừ, ta thực hiện từ trái sang phải.', true, 'Cộng trừ cùng mức nên tính từ trái sang phải.'),
        MC('Giá trị của 60 − 20 − 10 là:', ['30', '50', '20'], 0, '60 − 20 = 40; 40 − 10 = 30.'),
        MATCH('Nối biểu thức với giá trị.', [['20 + 30 − 10', '40'], ['50 − 20 + 5', '35'], ['15 + 15 + 15', '45']], '20 + 30 − 10 = 40; 50 − 20 + 5 = 35; 15 + 15 + 15 = 45.')
      ]),
      L('Biểu thức nhân, chia', 'Tính từ trái sang phải.', [
        C('Biểu thức chỉ có nhân, chia thì tính lần lượt từ trái sang phải.'),
        E('Ví dụ', '6 × 4 : 2 = 24 : 2 = 12.')
      ], [
        MC('Tính 6 × 4 : 2 = ?', ['12', '24', '8'], 0, '6 × 4 = 24; 24 : 2 = 12.'),
        FILL('24 : 6 × 5 = __.', '20', '24 : 6 = 4; 4 × 5 = 20.'),
        TF('Trong biểu thức chỉ có nhân, chia, ta thực hiện từ trái sang phải.', true, 'Nhân chia cùng mức nên tính từ trái sang phải.'),
        MC('Giá trị của 36 : 6 : 2 là:', ['3', '6', '12'], 0, '36 : 6 = 6; 6 : 2 = 3.'),
        MATCH('Nối biểu thức với giá trị.', [['8 × 3 : 4', '6'], ['45 : 5 × 2', '18'], ['7 × 2 × 3', '42']], '8 × 3 : 4 = 6; 45 : 5 × 2 = 18; 7 × 2 × 3 = 42.')
      ]),
      L('Biểu thức có dấu ngoặc', 'Tính trong ngoặc trước.', [
        C('Nếu biểu thức có dấu ngoặc, bé luôn tính phần trong ngoặc trước.'),
        E('Ví dụ', '(12 + 8) × 2 = 20 × 2 = 40.')
      ], [
        MC('Tính (12 + 8) × 2 = ?', ['40', '28', '20'], 0, '12 + 8 = 20; 20 × 2 = 40.'),
        FILL('(30 − 10) : 5 = __.', '4', '30 − 10 = 20; 20 : 5 = 4.'),
        TF('Trong biểu thức có ngoặc, ta tính trong ngoặc trước.', true, 'Đó là quy tắc tính biểu thức có ngoặc.'),
        MC('Giá trị của 5 × (20 − 14) là:', ['30', '94', '20'], 0, '20 − 14 = 6; 5 × 6 = 30.'),
        MATCH('Nối biểu thức với giá trị.', [['(6 + 4) × 3', '30'], ['(20 − 5) : 3', '5'], ['(8 + 2) × 5', '50']], '(6 + 4) × 3 = 30; (20 − 5) : 3 = 5; (8 + 2) × 5 = 50.')
      ]),
      L('Luyện tập biểu thức', 'Vận dụng thứ tự thực hiện phép tính.', [
        C('Trong biểu thức có cộng, trừ, nhân, chia, bé thực hiện nhân chia trước, cộng trừ sau.'),
        E('Ví dụ', '7 + 8 × 2 = 7 + 16 = 23.')
      ], [
        MC('Tính 7 + 8 × 2 = ?', ['23', '30', '16'], 0, 'Tính 8 × 2 = 16 trước, rồi 7 + 16 = 23.'),
        FILL('20 − 4 × 3 = __.', '8', '4 × 3 = 12; 20 − 12 = 8.'),
        TF('Trong biểu thức có cộng và nhân, ta thực hiện nhân trước.', true, 'Nhân chia trước, cộng trừ sau.'),
        MC('Giá trị của 50 − 5 × 6 là:', ['20', '270', '30'], 0, '5 × 6 = 30; 50 − 30 = 20.'),
        MATCH('Nối biểu thức với giá trị.', [['9 + 3 × 2', '15'], ['18 − 2 × 5', '8'], ['4 × 5 + 10', '30']], '9 + 3 × 2 = 15; 18 − 2 × 5 = 8; 4 × 5 + 10 = 30.')
      ])
    ])
  ]);

  /* ================= TOÁN 3 – HK2 ================= */
  add(3, 'toan', 2, [
    T('Đo lường đại lượng', '⚖️', 'Đổi và so sánh các đơn vị độ dài, khối lượng, dung tích, thời gian.', [
      L('Đơn vị đo độ dài', 'Quan hệ giữa mm, cm, dm, m, km.', [
        C('Các đơn vị độ dài thường dùng: mm, cm, dm, m, km. Mỗi đơn vị lớn gấp 10 lần đơn vị liền sau (trừ km).'),
        E('Ví dụ', '1 m = 100 cm; 1 km = 1000 m.')
      ], [
        MC('1 m = ? cm', ['10', '100', '1000'], 1, '1 m = 100 cm.'),
        FILL('1 km = __ m.', '1000', '1 km = 1000 m.'),
        TF('1 dm = 10 cm.', true, '1 dm = 10 cm.'),
        MC('Chiều dài quãng đường từ nhà đến trường khoảng 1:', ['km', 'cm', 'mm'], 0, 'Quãng đường thường đo bằng km.'),
        MATCH('Nối đơn vị với giá trị tương ứng.', [['1 m', '100 cm'], ['1 dm', '10 cm'], ['1 km', '1000 m']], '1 m = 100 cm; 1 dm = 10 cm; 1 km = 1000 m.')
      ]),
      L('Đơn vị đo khối lượng', 'Quan hệ giữa g và kg.', [
        C('Ki-lô-gam (kg) và gam (g) là đơn vị đo khối lượng. 1 kg = 1000 g.'),
        E('Ví dụ', 'Bao gạo nặng 20 kg nặng hơn bao ngô 15 kg.')
      ], [
        MC('Dụng cụ dùng để đo khối lượng là:', ['Cái cân', 'Thước kẻ', 'Bình chia độ'], 0, 'Cân dùng để đo khối lượng.'),
        FILL('1 kg = __ g.', '1000', '1 kg = 1000 g.'),
        TF('1 kg nặng hơn 500 g.', true, '1000 g lớn hơn 500 g.'),
        MC('Bao gạo nặng 20 kg, bao ngô nặng 15 kg. Bao nào nặng hơn?', ['Bao gạo', 'Bao ngô', 'Hai bao bằng nhau'], 0, '20 kg lớn hơn 15 kg.'),
        MC('Quả táo nặng khoảng:', ['200 g', '2 kg', '20 kg'], 0, 'Một quả táo nặng khoảng 200 g.')
      ]),
      L('Đơn vị đo dung tích', 'Quan hệ giữa ml và l.', [
        C('Lít (l) và mi-li-lít (ml) dùng để đo dung tích. 1 l = 1000 ml.'),
        E('Ví dụ', 'Chai nước 1 l chứa được 1000 ml nước.')
      ], [
        MC('Đơn vị đo dung tích thường dùng là:', ['Lít (l)', 'Mét (m)', 'Ki-lô-gam (kg)'], 0, 'Lít dùng để đo dung tích.'),
        FILL('1 l = __ ml.', '1000', '1 l = 1000 ml.'),
        TF('Chai nước 1 l chứa được 1000 ml.', true, '1 l = 1000 ml.'),
        MC('Bình sữa nhỏ chứa khoảng:', ['200 ml', '20 l', '200 l'], 0, 'Bình sữa nhỏ khoảng 200 ml.'),
        ORDER('Sắp xếp dung tích từ bé đến lớn.', ['200 ml', '500 ml', '1 l'], '200 ml < 500 ml < 1 l.')
      ]),
      L('Đơn vị đo thời gian', 'Giờ, phút, ngày, tuần, tháng.', [
        C('1 giờ = 60 phút; 1 ngày = 24 giờ; 1 tuần = 7 ngày.'),
        E('Ví dụ', 'Nửa giờ là 30 phút.')
      ], [
        MC('1 giờ = ? phút', ['30', '60', '100'], 1, '1 giờ = 60 phút.'),
        FILL('1 ngày = __ giờ.', '24', '1 ngày = 24 giờ.'),
        TF('Nửa giờ = 30 phút.', true, '60 : 2 = 30 phút.'),
        MC('Phim bắt đầu lúc 7 giờ 30 phút, kéo dài 45 phút. Phim kết thúc lúc:', ['8 giờ 15 phút', '8 giờ', '7 giờ 75 phút'], 0, '7 giờ 30 phút + 45 phút = 8 giờ 15 phút.'),
        MATCH('Nối đơn vị với giá trị tương ứng.', [['1 giờ', '60 phút'], ['1 tuần', '7 ngày'], ['1 năm', '12 tháng']], '1 giờ = 60 phút; 1 tuần = 7 ngày; 1 năm = 12 tháng.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 3 – HK1 ================= */
  add(3, 'tiengviet', 1, [
    T('Chính tả và luyện từ', '✍️', 'Phân biệt ch/tr, s/x; nhận biết từ chỉ hoạt động, trạng thái; câu Ai làm gì.', [
      L('Phân biệt ch/tr', 'Viết đúng các từ có ch và tr.', [
        C('Bé đọc to để phân biệt âm ch và tr, sau đó viết đúng chính tả.'),
        E('Ví dụ', 'cây tre, chú mèo, trường học.')
      ], [
        MC('Từ nào viết đúng?', ['cây tre', 'kây tre', 'cây che'], 0, 'Cây tre viết bằng tr.'),
        MC('Từ nào viết đúng?', ['trời mưa', 'chời mưa', 'trờy mưa'], 0, 'Trời mưa viết bằng tr.'),
        FILL('Điền ch hoặc tr: __ú mèo.', ['ch'], 'Chú mèo viết bằng ch.'),
        TF('Từ “trường học” viết bằng tr.', true, 'Trường học bắt đầu bằng tr.'),
        MC('Từ nào bắt đầu bằng ch?', ['chợ', 'tre', 'trăng'], 0, 'Chợ bắt đầu bằng ch.')
      ]),
      L('Phân biệt s/x', 'Viết đúng các từ có s và x.', [
        C('Âm s và x khác nhau. Bé nghe kỹ và viết đúng từ.'),
        E('Ví dụ', 'quả xoài, hoa sen, dòng sông.')
      ], [
        MC('Từ nào viết đúng?', ['quả xoài', 'quả soài', 'quả xoại'], 0, 'Quả xoài viết bằng x.'),
        MC('Từ nào viết đúng?', ['hoa sen', 'hoa xen', 'hoa ssen'], 0, 'Hoa sen viết bằng s.'),
        FILL('Điền s hoặc x: dòng __ông.', ['s'], 'Dòng sông viết bằng s.'),
        TF('Từ “xinh xắn” viết bằng x.', true, 'Xinh xắn bắt đầu bằng x.'),
        MC('Từ nào bắt đầu bằng s?', ['sen', 'xen', 'chen'], 0, 'Sen bắt đầu bằng s.')
      ]),
      L('Từ chỉ hoạt động, trạng thái', 'Phân biệt hoạt động và trạng thái.', [
        C('Từ chỉ hoạt động cho biết người hoặc vật làm gì. Từ chỉ trạng thái cho biết cảm xúc, tình trạng.'),
        E('Ví dụ', 'chạy, viết (hoạt động); vui, buồn (trạng thái).')
      ], [
        MC('Từ nào chỉ hoạt động?', ['chạy', 'cao', 'đỏ'], 0, 'Chạy là hoạt động.'),
        MC('Từ nào chỉ trạng thái?', ['buồn', 'bàn', 'bút'], 0, 'Buồn là trạng thái.'),
        FILL('Trong câu “Bé đang đọc sách”, từ chỉ hoạt động là __.', ['đọc'], 'Đọc là hoạt động.'),
        TF('“Ngủ” là từ chỉ hoạt động.', true, 'Ngủ là hoạt động của con người.'),
        MATCH('Nối từ với nhóm phù hợp.', [['chạy', 'hoạt động di chuyển'], ['vui', 'trạng thái cảm xúc'], ['viết', 'hoạt động dùng bút']], 'Chạy và viết là hoạt động; vui là trạng thái cảm xúc.')
      ]),
      L('Câu Ai làm gì?', 'Nhận biết và đặt câu Ai làm gì.', [
        C('Câu Ai làm gì? gồm bộ phận chỉ người/vật và bộ phận chỉ hoạt động.'),
        E('Ví dụ', 'Mẹ nấu cơm. → Ai? Mẹ. Làm gì? Nấu cơm.')
      ], [
        MC('Câu nào thuộc kiểu Ai làm gì?', ['Mẹ nấu cơm.', 'Mẹ rất hiền.', 'Mẹ là giáo viên.'], 0, 'Câu nêu hoạt động của mẹ.'),
        MC('Trong câu “Bé trồng cây”, bộ phận chỉ hoạt động là:', ['trồng cây', 'Bé', 'cây'], 0, 'Trồng cây là hoạt động.'),
        FILL('Thêm từ chỉ hoạt động: “Chú chim __ trên cành.”', ['hót'], 'Chim hót trên cành.'),
        TF('Câu “Em quét nhà” là câu Ai làm gì?', true, 'Câu nêu hoạt động của em.'),
        ORDER('Sắp xếp thành câu Ai làm gì.', ['Bà', 'đang', 'nấu', 'cơm'], 'Câu đúng là: Bà đang nấu cơm.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 3 – HK2 ================= */
  add(3, 'tiengviet', 2, [
    T('Đọc hiểu văn bản', '📖', 'Đọc hiểu đoạn văn, tìm ý chính và viết đoạn văn ngắn.', [
      L('Đọc hiểu: Mùa hè', 'Đọc đoạn văn và trả lời câu hỏi.', [
        PASSAGE('Mùa hè, ông mặt trời thức dậy thật sớm. Những tia nắng vàng trải khắp sân nhà. Ve sầu kêu râm ran trên cây phượng. Em cùng các bạn thường ra sân chơi nhảy dây dưới bóng mát.'),
        TIP('Bé chú ý các hình ảnh và hoạt động trong đoạn.')
      ], [
        MC('Mùa hè, ông mặt trời thức dậy lúc nào?', ['Thật sớm', 'Thật muộn', 'Buổi trưa'], 0, 'Câu đầu nói ông mặt trời thức dậy thật sớm.', { passage: 'Mùa hè, ông mặt trời thức dậy thật sớm. Những tia nắng vàng trải khắp sân nhà. Ve sầu kêu râm ran trên cây phượng. Em cùng các bạn thường ra sân chơi nhảy dây dưới bóng mát.' }),
        MC('Con vật nào kêu râm ran trên cây phượng?', ['Ve sầu', 'Chim sẻ', 'Con mèo'], 0, 'Đoạn văn nói ve sầu kêu râm ran.', { passage: 'Mùa hè, ông mặt trời thức dậy thật sớm. Những tia nắng vàng trải khắp sân nhà. Ve sầu kêu râm ran trên cây phượng. Em cùng các bạn thường ra sân chơi nhảy dây dưới bóng mát.' }),
        MC('Em và các bạn chơi trò gì?', ['Nhảy dây', 'Đá bóng', 'Bơi lội'], 0, 'Các bạn chơi nhảy dây dưới bóng mát.', { passage: 'Mùa hè, ông mặt trời thức dậy thật sớm. Những tia nắng vàng trải khắp sân nhà. Ve sầu kêu râm ran trên cây phượng. Em cùng các bạn thường ra sân chơi nhảy dây dưới bóng mát.' }),
        TF('Những tia nắng vàng trải khắp sân nhà.', true, 'Đoạn văn có câu: Những tia nắng vàng trải khắp sân nhà.', { passage: 'Mùa hè, ông mặt trời thức dậy thật sớm. Những tia nắng vàng trải khắp sân nhà. Ve sầu kêu râm ran trên cây phượng. Em cùng các bạn thường ra sân chơi nhảy dây dưới bóng mát.' }),
        FILL('Ve sầu kêu râm ran trên cây __.', ['phượng'], 'Ve sầu kêu trên cây phượng.')
      ]),
      L('Đọc hiểu: Chú mèo mướp', 'Đọc đoạn văn và trả lời câu hỏi.', [
        PASSAGE('Chú mèo mướp nhà em có bộ lông vàng óng. Mỗi buổi sáng, chú nằm sưởi nắng bên cửa sổ. Khi thấy chuột, chú lập tức nằm im phục kích. Bắt được chuột, chú vuốt râu đầy vẻ tự hào.'),
        TIP('Tìm các từ chỉ đặc điểm và hoạt động của mèo.')
      ], [
        MC('Chú mèo mướp có bộ lông màu gì?', ['Vàng óng', 'Đen tuyền', 'Trắng muốt'], 0, 'Đoạn văn nói bộ lông vàng óng.', { passage: 'Chú mèo mướp nhà em có bộ lông vàng óng. Mỗi buổi sáng, chú nằm sưởi nắng bên cửa sổ. Khi thấy chuột, chú lập tức nằm im phục kích. Bắt được chuột, chú vuốt râu đầy vẻ tự hào.' }),
        MC('Mỗi buổi sáng, mèo làm gì?', ['Nằm sưởi nắng', 'Đi bắt cá', 'Leo cây'], 0, 'Mèo nằm sưởi nắng bên cửa sổ.', { passage: 'Chú mèo mướp nhà em có bộ lông vàng óng. Mỗi buổi sáng, chú nằm sưởi nắng bên cửa sổ. Khi thấy chuột, chú lập tức nằm im phục kích. Bắt được chuột, chú vuốt râu đầy vẻ tự hào.' }),
        MC('Khi thấy chuột, mèo làm gì?', ['Nằm im phục kích', 'Kêu to', 'Bỏ chạy'], 0, 'Mèo nằm im phục kích chuột.', { passage: 'Chú mèo mướp nhà em có bộ lông vàng óng. Mỗi buổi sáng, chú nằm sưởi nắng bên cửa sổ. Khi thấy chuột, chú lập tức nằm im phục kích. Bắt được chuột, chú vuốt râu đầy vẻ tự hào.' }),
        TF('Bắt được chuột, mèo vuốt râu đầy vẻ tự hào.', true, 'Câu cuối nói điều đó.', { passage: 'Chú mèo mướp nhà em có bộ lông vàng óng. Mỗi buổi sáng, chú nằm sưởi nắng bên cửa sổ. Khi thấy chuột, chú lập tức nằm im phục kích. Bắt được chuột, chú vuốt râu đầy vẻ tự hào.' }),
        FILL('Mèo nằm sưởi nắng bên __.', ['cửa sổ'], 'Mèo nằm bên cửa sổ.')
      ]),
      L('Tìm ý chính', 'Xác định nội dung chính của đoạn văn.', [
        C('Ý chính là nội dung quan trọng nhất mà đoạn văn muốn nói. Ý chính thường nằm ở câu mở đoạn.'),
        E('Ví dụ', 'Đoạn văn tả chú mèo mướp → ý chính là giới thiệu và tả chú mèo.')
      ], [
        MC('Đoạn văn kể về chú mèo mướp. Ý chính là gì?', ['Giới thiệu và tả chú mèo mướp', 'Kể về con chuột', 'Tả cửa sổ'], 0, 'Cả đoạn văn nói về chú mèo mướp.'),
        MC('Câu nào nêu ý chính của đoạn văn tả cây bàng?', ['Cây bàng gắn bó với sân trường', 'Trời hôm nay mưa', 'Em thích ăn kem'], 0, 'Ý chính phải bao quát nội dung đoạn văn.'),
        FILL('Ý chính thường nằm ở câu __ của đoạn văn.', ['mở đoạn', 'đầu'], 'Câu mở đoạn thường nêu ý chính.'),
        TF('Ý chính là nội dung quan trọng nhất của đoạn văn.', true, 'Ý chính bao quát toàn đoạn.'),
        ORDER('Sắp xếp các bước tìm ý chính.', ['Đọc đoạn văn', 'Tìm câu nêu nội dung chung', 'Tóm tắt bằng một câu'], 'Đọc trước, tìm câu khái quát, rồi tóm tắt.')
      ]),
      L('Viết đoạn văn ngắn', 'Viết đoạn văn tả cảnh.', [
        C('Đoạn văn tả cảnh cần có câu mở đoạn, các câu tả chi tiết và câu kết đoạn.'),
        E('Ví dụ', 'Buổi sáng, trời trong xanh. Ông mặt trời tỏa nắng ấm. Em cùng bố đi dạo.')
      ], [
        ORDER('Sắp xếp thành đoạn văn tả buổi sáng.', ['Buổi sáng, trời trong xanh.', 'Ông mặt trời tỏa nắng ấm.', 'Em cùng bố đi dạo.'], 'Mở đoạn tả trời, tiếp theo tả nắng, cuối cùng kể hoạt động.'),
        MC('Câu nào phù hợp để kết đoạn tả buổi sáng?', ['Em rất thích buổi sáng.', 'Con cá bơi.', 'Mẹ mua rau.'], 0, 'Câu kết nêu cảm xúc về buổi sáng.'),
        FILL('Viết câu tả bầu trời: “Bầu trời hôm nay rất __.”', ['xanh', 'trong', 'đẹp'], 'Có thể chọn từ phù hợp với cảnh.'),
        TF('Đoạn văn cần có câu mở đoạn và câu kết đoạn.', true, 'Đoạn văn hoàn chỉnh cần mở và kết.'),
        MC('Các câu trong đoạn văn cần:', ['Cùng nội dung, sắp xếp hợp lý', 'Rời rạc', 'Không liên quan'], 0, 'Các câu cần thống nhất nội dung.')
      ])
    ])
  ]);
})();
