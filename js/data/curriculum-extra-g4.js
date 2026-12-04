/* Chủ đề bổ sung lớp 4 – mỗi chủ đề 4 bài × 5 câu = 20 bài tập */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addTopics;
  const T = (title, icon, description, lessons) => ({ title, icon, description, lessons });
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  /* ================= TOÁN 4 – HK1 ================= */
  add(4, 'toan', 1, [
    T('Số La Mã và làm tròn', '🏛️', 'Đọc số La Mã, làm tròn số và tính giá trị biểu thức.', [
      L('Số La Mã I – XII', 'Nhận biết các số La Mã thường gặp.', [
        C('Các số La Mã thường gặp: I = 1, V = 5, X = 10. Số đứng trước số lớn hơn thì trừ đi, đứng sau thì cộng thêm.'),
        E('Ví dụ', 'IV = 5 − 1 = 4; IX = 10 − 1 = 9; XII = 10 + 2 = 12.')
      ], [
        MC('Số La Mã IV là số mấy?', ['4', '6', '5'], 0, 'IV = 5 − 1 = 4.'),
        MC('Số 9 viết bằng số La Mã là:', ['IX', 'XI', 'VIIII'], 0, 'IX = 10 − 1 = 9.'),
        FILL('Số La Mã XII là __.', '12', 'XII = 10 + 2 = 12.'),
        TF('Số La Mã V là 5.', true, 'V là 5.'),
        MATCH('Nối số La Mã với giá trị.', [['I', '1'], ['V', '5'], ['X', '10']], 'I = 1, V = 5, X = 10.')
      ]),
      L('Làm tròn số', 'Làm tròn đến hàng chục, hàng trăm.', [
        C('Khi làm tròn, bé xét chữ số ngay bên phải hàng làm tròn. Nếu từ 5 trở lên thì thêm 1 vào hàng làm tròn.'),
        E('Ví dụ', '47 làm tròn đến hàng chục được 50. 234 làm tròn đến hàng trăm được 200.')
      ], [
        MC('Làm tròn 47 đến hàng chục được:', ['50', '40', '45'], 0, 'Chữ số hàng đơn vị là 7, từ 5 trở lên nên làm tròn lên 50.'),
        MC('Làm tròn 234 đến hàng trăm được:', ['200', '300', '230'], 0, 'Chữ số hàng chục là 3, bé hơn 5 nên giữ 200.'),
        FILL('Làm tròn 68 đến hàng chục được __.', '70', 'Hàng đơn vị là 8 nên làm tròn lên 70.'),
        TF('Khi làm tròn đến hàng chục, ta xét chữ số hàng đơn vị.', true, 'Chữ số ngay bên phải hàng làm tròn là hàng đơn vị.'),
        MC('Làm tròn 155 đến hàng chục được:', ['150', '160', '200'], 1, 'Hàng đơn vị là 5 nên làm tròn lên 160.')
      ]),
      L('Biểu thức có dấu ngoặc', 'Tính trong ngoặc trước.', [
        C('Với biểu thức có ngoặc, bé tính phần trong ngoặc trước rồi mới thực hiện phép tính bên ngoài.'),
        E('Ví dụ', '(35 + 15) × 2 = 50 × 2 = 100.')
      ], [
        MC('Tính (35 + 15) × 2 = ?', ['100', '80', '50'], 0, '35 + 15 = 50; 50 × 2 = 100.'),
        FILL('(80 − 20) : 3 = __.', '20', '80 − 20 = 60; 60 : 3 = 20.'),
        TF('Trong biểu thức có ngoặc, ta tính trong ngoặc trước.', true, 'Đó là quy tắc tính biểu thức.'),
        MC('Giá trị của 6 × (12 − 7) là:', ['30', '66', '35'], 0, '12 − 7 = 5; 6 × 5 = 30.'),
        MATCH('Nối biểu thức với giá trị.', [['(10 + 5) × 2', '30'], ['(40 − 10) : 5', '6'], ['(7 + 3) × 4', '40']], '(10 + 5) × 2 = 30; (40 − 10) : 5 = 6; (7 + 3) × 4 = 40.')
      ]),
      L('Luyện tập tổng hợp', 'Vận dụng số La Mã, làm tròn và biểu thức.', [
        C('Bé nhớ thứ tự thực hiện phép tính: ngoặc → nhân chia → cộng trừ.'),
        E('Ví dụ', '120 + 30 × 2 = 120 + 60 = 180.')
      ], [
        MC('Tính 120 + 30 × 2 = ?', ['180', '300', '150'], 0, '30 × 2 = 60; 120 + 60 = 180.'),
        FILL('200 − 40 × 3 = __.', '80', '40 × 3 = 120; 200 − 120 = 80.'),
        TF('Số La Mã XIV là 14.', true, 'XIV = 10 + 4 = 14.'),
        MC('Làm tròn 1 250 đến hàng trăm được:', ['1 200', '1 300', '1 000'], 1, 'Chữ số hàng chục là 5 nên làm tròn lên 1 300.'),
        MATCH('Nối phép làm tròn với kết quả.', [['45 làm tròn chục', '50'], ['123 làm tròn trăm', '100'], ['156 làm tròn chục', '160']], '45 → 50; 123 → 100; 156 → 160.')
      ])
    ])
  ]);

  /* ================= TOÁN 4 – HK2 ================= */
  add(4, 'toan', 2, [
    T('Tỉ số và bài toán tổng – tỉ', '⚖️', 'Hiểu tỉ số và giải bài toán tổng – tỉ, hiệu – tỉ.', [
      L('Giới thiệu tỉ số', 'Viết và so sánh tỉ số.', [
        C('Tỉ số của a và b là thương của phép chia a : b, viết là a/b.'),
        E('Ví dụ', 'Tỉ số của 3 và 5 là 3/5.')
      ], [
        MC('Tỉ số của 3 và 5 viết là:', ['3/5', '5/3', '3 × 5'], 0, 'Tỉ số của 3 và 5 là 3/5.'),
        MC('Trong lớp có 12 bạn nam, 16 bạn nữ. Tỉ số bạn nam và bạn nữ là:', ['12/16', '16/12', '12 + 16'], 0, 'Nam so với nữ là 12/16.'),
        FILL('Tỉ số của 7 và 9 viết là __.', ['7/9'], 'Tỉ số của 7 và 9 là 7/9.'),
        TF('Tỉ số của 2 và 4 bằng 1/2.', true, '2/4 rút gọn bằng 1/2.'),
        MC('Tỉ số của 10 và 5 là:', ['2', '1/2', '5'], 0, '10 : 5 = 2.')
      ]),
      L('Bài toán tổng – tỉ', 'Tìm hai số khi biết tổng và tỉ.', [
        C('Bài toán tổng – tỉ: tìm tổng số phần bằng nhau, tìm giá trị một phần, rồi tính mỗi số.'),
        E('Ví dụ', 'Tổng 40, tỉ 1/3: tổng số phần là 4, một phần là 10, hai số là 10 và 30.')
      ], [
        MC('Tổng hai số là 40, tỉ số là 1/3. Số bé là:', ['10', '30', '20'], 0, 'Tổng số phần là 4; 40 : 4 = 10.'),
        FILL('Tổng hai số là 60, tỉ số 1/2. Số lớn là __.', '40', 'Tổng số phần là 3; 60 : 3 = 20; số lớn là 40.'),
        TF('Bài toán tổng – tỉ dùng tổng số phần bằng nhau.', true, 'Đây là bước quan trọng của dạng toán này.'),
        MC('Tổng hai số là 45, tỉ số 2/3. Số bé là:', ['18', '27', '15'], 0, 'Tổng số phần là 5; 45 : 5 = 9; số bé là 18.'),
        ORDER('Sắp xếp các bước giải bài toán tổng – tỉ.', ['Vẽ sơ đồ', 'Tìm tổng số phần bằng nhau', 'Tìm giá trị một phần', 'Tính mỗi số'], 'Giải theo thứ tự: sơ đồ, tổng số phần, một phần, mỗi số.')
      ]),
      L('Bài toán hiệu – tỉ', 'Tìm hai số khi biết hiệu và tỉ.', [
        C('Bài toán hiệu – tỉ: tìm hiệu số phần bằng nhau, tìm giá trị một phần, rồi tính mỗi số.'),
        E('Ví dụ', 'Hiệu 20, tỉ 1/3: hiệu số phần là 2; 20 : 2 = 10; hai số là 10 và 30.')
      ], [
        MC('Hiệu hai số là 20, tỉ số 1/3. Số bé là:', ['10', '30', '5'], 0, 'Hiệu số phần là 2; 20 : 2 = 10.'),
        FILL('Hiệu hai số là 24, tỉ số 1/4. Số lớn là __.', '32', 'Hiệu số phần là 3; 24 : 3 = 8; số lớn là 32.'),
        TF('Bài toán hiệu – tỉ dùng hiệu số phần bằng nhau.', true, 'Đây là bước quan trọng của dạng toán này.'),
        MC('Hiệu hai số là 15, tỉ số 2/5. Số bé là:', ['10', '25', '15'], 0, 'Hiệu số phần là 3; 15 : 3 = 5; số bé là 10.'),
        ORDER('Sắp xếp các bước giải hiệu – tỉ.', ['Vẽ sơ đồ', 'Tìm hiệu số phần bằng nhau', 'Tìm giá trị một phần', 'Tính mỗi số'], 'Giải theo thứ tự: sơ đồ, hiệu số phần, một phần, mỗi số.')
      ]),
      L('Luyện tập tổng – tỉ, hiệu – tỉ', 'Vận dụng vào bài toán thực tế.', [
        C('Bé xác định bài toán cho tổng hay hiệu, rồi áp dụng đúng các bước.'),
        E('Ví dụ', 'Tổng 72, tỉ 3/5: tổng số phần là 8; 72 : 8 = 9; hai số là 27 và 45.')
      ], [
        MC('Tổng hai số là 72, tỉ số 3/5. Số lớn là:', ['45', '27', '36'], 0, 'Tổng số phần là 8; 72 : 8 = 9; số lớn là 45.'),
        FILL('Hiệu hai số là 18, tỉ số 1/3. Số bé là __.', '9', 'Hiệu số phần là 2; 18 : 2 = 9.'),
        TF('Tỉ số 2/3 cho biết số thứ nhất 2 phần, số thứ hai 3 phần.', true, 'Tỉ số cho biết quan hệ số phần.'),
        MC('Tổng hai số là 100, tỉ số 1/4. Số bé là:', ['20', '80', '25'], 0, 'Tổng số phần là 5; 100 : 5 = 20.'),
        MATCH('Nối bài toán với kết quả số bé.', [['Tổng 30, tỉ 1/2', '10'], ['Hiệu 10, tỉ 1/3', '5'], ['Tổng 50, tỉ 2/3', '20']], 'Tổng 30, tỉ 1/2 → số bé 10; hiệu 10, tỉ 1/3 → số bé 5; tổng 50, tỉ 2/3 → số bé 20.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 4 – HK1 ================= */
  add(4, 'tiengviet', 1, [
    T('Mở rộng vốn từ', '🧠', 'Từ đồng nghĩa, trái nghĩa và từ nhiều nghĩa.', [
      L('Từ đồng nghĩa', 'Tìm từ có nghĩa giống nhau.', [
        C('Từ đồng nghĩa là những từ có nghĩa giống nhau hoặc gần giống nhau.'),
        E('Ví dụ', 'siêng năng – chăm chỉ; đẹp – xinh.')
      ], [
        MC('Từ nào đồng nghĩa với “siêng năng”?', ['chăm chỉ', 'lười biếng', 'nhanh nhẹn'], 0, 'Chăm chỉ cùng nghĩa với siêng năng.'),
        MC('Từ nào đồng nghĩa với “to lớn”?', ['khổng lồ', 'nhỏ bé', 'thon gọn'], 0, 'Khổng lồ cùng nghĩa với to lớn.'),
        FILL('Từ đồng nghĩa với “đẹp” là __.', ['xinh', 'xinh đẹp', 'tươi đẹp'], 'Xinh là từ đồng nghĩa với đẹp.'),
        TF('“Mẹ” và “má” là hai từ đồng nghĩa.', true, 'Hai từ cùng chỉ người mẹ.'),
        MATCH('Nối các cặp từ đồng nghĩa.', [['nhanh', 'mau'], ['hiền', 'lành'], ['vui', 'hạnh phúc']], 'Nhanh – mau; hiền – lành; vui – hạnh phúc.')
      ]),
      L('Từ trái nghĩa', 'Tìm từ có nghĩa trái ngược.', [
        C('Từ trái nghĩa là những từ có nghĩa trái ngược nhau.'),
        E('Ví dụ', 'cao – thấp; vui – buồn.')
      ], [
        MC('Từ trái nghĩa với “cao” là:', ['thấp', 'dài', 'rộng'], 0, 'Thấp trái nghĩa với cao.'),
        MC('Từ trái nghĩa với “siêng năng” là:', ['lười biếng', 'chăm chỉ', 'cần cù'], 0, 'Lười biếng trái nghĩa với siêng năng.'),
        FILL('Từ trái nghĩa với “vui” là __.', ['buồn'], 'Buồn trái nghĩa với vui.'),
        TF('“Nóng” và “lạnh” là hai từ trái nghĩa.', true, 'Nóng và lạnh trái ngược nhau.'),
        MATCH('Nối các cặp từ trái nghĩa.', [['mạnh', 'yếu'], ['sáng', 'tối'], ['đúng', 'sai']], 'Mạnh – yếu; sáng – tối; đúng – sai.')
      ]),
      L('Từ nhiều nghĩa', 'Hiểu nghĩa khác nhau của một từ.', [
        C('Một từ có thể có nhiều nghĩa. Bé dựa vào câu để hiểu nghĩa phù hợp.'),
        E('Ví dụ', 'chân bàn (phần dưới của bàn) khác chân người (bộ phận cơ thể).')
      ], [
        MC('Từ “chân” trong “chân bàn” chỉ:', ['phần dưới của bàn', 'bộ phận cơ thể', 'người đi bộ'], 0, 'Chân bàn là phần dưới của bàn.'),
        MC('Từ “lá” trong “lá phổi” chỉ:', ['bộ phận cơ thể', 'chiếc lá cây', 'lá cờ'], 0, 'Lá phổi là bộ phận cơ thể.'),
        FILL('Từ “đầu” trong “đầu làng” chỉ __ của làng.', ['phần đầu', 'phía đầu'], 'Đầu làng là phần đầu của làng.'),
        TF('Một từ có thể có nhiều nghĩa khác nhau.', true, 'Đó là hiện tượng từ nhiều nghĩa.'),
        MC('Từ “mắt” trong “mắt lưới” chỉ:', ['lỗ của lưới', 'mắt người', 'mắt kính'], 0, 'Mắt lưới là lỗ của lưới.')
      ]),
      L('Luyện tập vốn từ', 'Ôn tập đồng nghĩa, trái nghĩa, nhiều nghĩa.', [
        C('Bé đọc câu và chọn từ phù hợp với nghĩa muốn diễn đạt.'),
        E('Ví dụ', 'bảo vệ – giữ gìn (đồng nghĩa); khỏe mạnh – yếu ớt (trái nghĩa).')
      ], [
        MC('Chọn từ đồng nghĩa với “bảo vệ”:', ['giữ gìn', 'phá hoại', 'bỏ đi'], 0, 'Giữ gìn cùng nghĩa với bảo vệ.'),
        MC('Chọn từ trái nghĩa với “khỏe mạnh”:', ['yếu ớt', 'cường tráng', 'mạnh mẽ'], 0, 'Yếu ớt trái nghĩa với khỏe mạnh.'),
        FILL('Từ “đường” trong “đường phố” và “đường ăn” là từ __ nghĩa.', ['nhiều'], 'Đường có nhiều nghĩa khác nhau.'),
        TF('“Xinh” và “đẹp” là từ đồng nghĩa.', true, 'Hai từ gần nghĩa nhau.'),
        MATCH('Nối nhóm với ví dụ phù hợp.', [['đồng nghĩa', 'chăm chỉ – siêng năng'], ['trái nghĩa', 'cao – thấp'], ['nhiều nghĩa', 'chân bàn – chân núi']], 'Đồng nghĩa là gần nghĩa; trái nghĩa là ngược nghĩa; nhiều nghĩa là một từ nhiều nghĩa.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 4 – HK2 ================= */
  add(4, 'tiengviet', 2, [
    T('Liên kết câu, đoạn văn', '🔗', 'Dùng từ nối, thay thế từ và viết đoạn văn liên kết.', [
      L('Liên kết bằng từ nối', 'Dùng từ nối để nối các câu.', [
        C('Từ nối như vì, nên, nhưng, và… giúp các câu liên kết chặt chẽ.'),
        E('Ví dụ', 'Trời mưa to nhưng em vẫn đi học.')
      ], [
        MC('Chọn từ nối phù hợp: “Trời mưa to __ em vẫn đi học.”', ['nhưng', 'vì', 'nên'], 0, 'Hai ý tương phản nên dùng nhưng.'),
        MC('Từ nối chỉ nguyên nhân là:', ['vì', 'và', 'nhưng'], 0, 'Vì chỉ nguyên nhân.'),
        FILL('Điền từ nối: “Em chăm học __ em được điểm cao.”', ['nên', 'vì thế', 'do đó'], 'Chăm học dẫn đến điểm cao nên dùng nên.'),
        TF('Từ nối giúp các câu liên kết chặt chẽ.', true, 'Từ nối thể hiện quan hệ giữa các câu.'),
        MATCH('Nối quan hệ với từ nối phù hợp.', [['nguyên nhân', 'vì'], ['kết quả', 'nên'], ['tương phản', 'nhưng']], 'Vì chỉ nguyên nhân, nên chỉ kết quả, nhưng chỉ tương phản.')
      ]),
      L('Liên kết bằng thay thế từ', 'Dùng từ thay thế để tránh lặp.', [
        C('Bé có thể thay từ đã dùng bằng đại từ hoặc từ đồng nghĩa để câu văn không bị lặp.'),
        E('Ví dụ', 'Lan học giỏi. Bạn ấy luôn được khen.')
      ], [
        MC('Câu “Mai rất chăm chỉ. Bạn ấy luôn làm bài đầy đủ.” Từ “bạn ấy” thay cho:', ['Mai', 'bài tập', 'cô giáo'], 0, 'Bạn ấy thay cho Mai.'),
        MC('Từ nào có thể thay thế “con mèo” trong câu thứ hai?', ['Nó', 'Chúng', 'Họ'], 0, 'Nó có thể thay cho con mèo.'),
        FILL('“Cây bàng rất cao. __ che mát cả sân.” Điền từ thay thế phù hợp.', ['Cây', 'Nó', 'Cây ấy'], 'Có thể dùng Cây, Nó hoặc Cây ấy để thay thế.'),
        TF('Thay thế từ giúp tránh lặp từ.', true, 'Đây là tác dụng của liên kết bằng thay thế từ.'),
        MC('Câu nào dùng từ thay thế hợp lý?', ['Lan học giỏi. Bạn ấy được khen.', 'Lan học giỏi. Lan bạn ấy được khen.', 'Lan học giỏi. Nó bạn ấy được khen.'], 0, 'Bạn ấy thay thế cho Lan hợp lý.')
      ]),
      L('Viết đoạn văn miêu tả', 'Viết đoạn miêu tả có liên kết.', [
        C('Đoạn miêu tả cần câu mở đoạn, các câu tả đặc điểm và câu kết đoạn. Các câu nên nối ý với nhau.'),
        E('Ví dụ', 'Sân trường em có cây phượng. Mùa hè, hoa phượng nở đỏ rực. Chúng em thường nhặt hoa ép vào vở.')
      ], [
        ORDER('Sắp xếp thành đoạn văn miêu tả cây phượng.', ['Sân trường em có cây phượng.', 'Mùa hè, hoa phượng nở đỏ rực.', 'Chúng em thường nhặt hoa phượng ép vào vở.'], 'Mở đoạn giới thiệu cây, tả hoa, rồi kể hoạt động.'),
        MC('Câu nào phù hợp để kết đoạn tả cây phượng?', ['Em rất yêu cây phượng.', 'Con cá bơi.', 'Mẹ nấu cơm.'], 0, 'Câu kết nêu tình cảm với cây phượng.'),
        FILL('Viết câu tả màu hoa phượng: “Hoa phượng nở __ rực.”', ['đỏ'], 'Hoa phượng nở đỏ rực.'),
        TF('Đoạn văn miêu tả cần làm nổi bật đặc điểm của sự vật.', true, 'Miêu tả tập trung vào đặc điểm nổi bật.'),
        MC('Câu nào dùng từ nối phù hợp? “Cây phượng đẹp __ em rất thích.”', ['nên', 'vì', 'nhưng'], 0, 'Đẹp dẫn đến thích nên dùng nên.')
      ]),
      L('Viết đoạn văn kể chuyện', 'Viết đoạn kể chuyện theo thứ tự.', [
        C('Đoạn kể chuyện cần sắp xếp sự việc theo thứ tự và dùng từ nối để các câu liên kết.'),
        E('Ví dụ', 'Sáng nay, em đi học sớm. Trên đường, em gặp một bạn bị ngã. Em đỡ bạn dậy.')
      ], [
        ORDER('Sắp xếp thành đoạn kể chuyện.', ['Sáng nay, em đi học sớm.', 'Trên đường, em gặp một bạn bị ngã.', 'Em đỡ bạn dậy và cùng bạn đến lớp.'], 'Kể theo thứ tự thời gian: đi học, gặp bạn ngã, giúp bạn.'),
        MC('Câu nào phù hợp để kết đoạn?', ['Em cảm thấy rất vui vì đã giúp bạn.', 'Hôm qua trời mưa.', 'Em thích ăn phở.'], 0, 'Câu kết nêu cảm xúc sau sự việc.'),
        FILL('Điền từ nối chỉ kết quả: “Em giúp bạn __ bạn rất cảm động.”', ['nên'], 'Giúp bạn dẫn đến kết quả nên dùng nên.'),
        TF('Khi kể chuyện, các sự việc cần được sắp xếp theo thứ tự.', true, 'Sắp xếp theo thứ tự giúp câu chuyện rõ ràng.'),
        MC('Đoạn văn liên kết tốt khi:', ['Các câu nối tiếp ý nhau', 'Các câu rời rạc', 'Chỉ có một câu'], 0, 'Các câu cần nối tiếp ý nhau.')
      ])
    ])
  ]);
})();
