/* Bổ sung đủ 20 câu cho các chủ đề lớp 1 */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addLesson;
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  add(1, 'toan', 1, 0, L('Luyện tập thêm: Số và phép đếm', 'Đếm, so sánh và sắp xếp các số trong phạm vi 10.', [
    C('Bé ôn lại số liền trước, số liền sau và cách so sánh các số đã học.'),
    E('Ví dụ', 'Số liền sau của 7 là 8; số liền trước của 10 là 9.')
  ], [
    MC('Số liền sau của 7 là:', ['8', '6', '9'], 0, 'Đếm thêm 1 từ 7 được 8.'),
    MC('Số liền trước của 10 là:', ['9', '11', '8'], 0, 'Bớt 1 từ 10 được 9.'),
    FILL('Đếm tiếp: 3, 4, 5, __.', '6', 'Sau 5 là 6.'),
    TF('Số 9 lớn hơn số 8.', true, '9 đứng sau 8 nên lớn hơn 8.'),
    MC('Một bàn tay có mấy ngón?', ['5', '4', '10'], 0, 'Một bàn tay có 5 ngón.'),
    MATCH('Nối số với cách đọc.', [['1', 'một'], ['5', 'năm'], ['10', 'mười']], '1 đọc là một, 5 đọc là năm, 10 đọc là mười.'),
    MC('Số nào bé nhất trong 4, 7, 2?', ['2', '4', '7'], 0, '2 bé hơn 4 và 7.'),
    ORDER('Sắp xếp các số từ bé đến lớn.', ['2', '5', '8', '10'], 'Thứ tự đúng là 2, 5, 8, 10.')
  ]));

  add(1, 'toan', 1, 1, L('Luyện tập thêm: Cộng, trừ trong 10', 'Thực hiện cộng trừ và giải bài toán đơn giản.', [
    C('Bé luyện cộng, trừ trong phạm vi 10 và đọc kỹ bài toán để chọn phép tính.'),
    E('Ví dụ', '6 + 2 = 8; 9 − 3 = 6.')
  ], [
    FILL('4 + 3 = __.', '7', '4 thêm 3 là 7.'),
    FILL('9 − 4 = __.', '5', '9 bớt 4 còn 5.'),
    MC('3 + 6 = ?', ['8', '9', '10'], 1, '3 + 6 = 9.'),
    MC('10 − 7 = ?', ['3', '4', '2'], 0, '10 bớt 7 còn 3.'),
    TF('5 + 5 = 10.', true, '5 thêm 5 bằng 10.'),
    MATCH('Nối phép tính với kết quả.', [['2 + 3', '5'], ['8 − 1', '7'], ['6 + 4', '10']], '2 + 3 = 5; 8 − 1 = 7; 6 + 4 = 10.'),
    MC('Có 6 quả bóng, thêm 2 quả nữa. Có tất cả:', ['7 quả', '8 quả', '9 quả'], 1, '6 + 2 = 8 quả bóng.'),
    MC('Có 9 cái kẹo, ăn 3 cái. Còn lại:', ['5 cái', '6 cái', '7 cái'], 1, '9 − 3 = 6 cái kẹo.')
  ]));

  add(1, 'toan', 2, 0, L('Luyện tập thêm: Các số đến 100', 'Đọc, viết, so sánh và sắp xếp số có hai chữ số.', [
    C('Số có hai chữ số gồm chục và đơn vị. Bé so sánh hàng chục trước, rồi đến hàng đơn vị.'),
    E('Ví dụ', '45 gồm 4 chục và 5 đơn vị; 76 lớn hơn 67.')
  ], [
    MC('Số 45 gồm:', ['4 chục và 5 đơn vị', '5 chục và 4 đơn vị', '4 chục và 0 đơn vị'], 0, '45 = 40 + 5.'),
    FILL('7 chục và 2 đơn vị là số __.', '72', '70 + 2 = 72.'),
    TF('Số 80 gồm 8 chục và 0 đơn vị.', true, '80 = 80 + 0.'),
    MC('Số lớn nhất trong 67, 76, 70 là:', ['67', '76', '70'], 1, '76 có 7 chục, lớn nhất.'),
    MC('Số bé nhất trong 38, 29, 41 là:', ['38', '29', '41'], 1, '29 có 2 chục, bé nhất.'),
    FILL('Số liền sau của 99 là __.', '100', 'Thêm 1 vào 99 được 100.'),
    FILL('Số liền trước của 60 là __.', '59', 'Bớt 1 từ 60 được 59.'),
    ORDER('Sắp xếp các số từ bé đến lớn.', ['25', '52', '58', '85'], 'Thứ tự đúng là 25, 52, 58, 85.'),
    MC('Trong số 74, chữ số 7 chỉ:', ['7 chục', '7 đơn vị', '74 chục'], 0, 'Chữ số 7 đứng ở hàng chục.'),
    MATCH('Nối cách đọc với số.', [['3 chục 6 đơn vị', '36'], ['5 chục 0 đơn vị', '50'], ['9 chục 9 đơn vị', '99']], '36, 50, 99 lần lượt gồm 3 chục 6 đơn vị, 5 chục 0 đơn vị, 9 chục 9 đơn vị.'),
    TF('56 < 65.', true, '5 chục bé hơn 6 chục nên 56 bé hơn 65.'),
    MC('Số tròn chục lớn hơn 70 và bé hơn 90 là:', ['80', '75', '90'], 0, '80 là số tròn chục nằm giữa 70 và 90.')
  ]));

  add(1, 'toan', 2, 1, L('Luyện tập thêm: Cộng, trừ đến 100', 'Cộng trừ không nhớ và giải toán có lời văn.', [
    C('Bé đặt tính thẳng hàng và thực hiện từ hàng đơn vị.'),
    E('Ví dụ', '36 + 23 = 59; 78 − 45 = 33.')
  ], [
    FILL('36 + 23 = __.', '59', '6 + 3 = 9; 3 + 2 = 5 nên bằng 59.'),
    FILL('78 − 45 = __.', '33', '8 − 5 = 3; 7 − 4 = 3 nên bằng 33.'),
    MC('54 + 32 = ?', ['86', '76', '96'], 0, '54 + 32 = 86.'),
    MC('90 − 40 = ?', ['50', '40', '60'], 0, '9 chục bớt 4 chục còn 5 chục.'),
    TF('45 + 24 = 69.', true, '5 + 4 = 9; 4 + 2 = 6 nên bằng 69.'),
    MC('Lớp có 32 bạn, thêm 7 bạn chuyển đến. Có tất cả:', ['38 bạn', '39 bạn', '40 bạn'], 1, '32 + 7 = 39 bạn.'),
    MC('Có 65 quả cam, bán 25 quả. Còn lại:', ['30 quả', '40 quả', '50 quả'], 1, '65 − 25 = 40 quả.'),
    MATCH('Nối phép tính với kết quả.', [['20 + 30', '50'], ['80 − 20', '60'], ['70 − 25', '45']], '20 + 30 = 50; 80 − 20 = 60; 70 − 25 = 45.'),
    MC('Số nào lớn hơn 50?', ['45', '50', '55'], 2, '55 lớn hơn 50.')
  ]));

  add(1, 'tiengviet', 1, 0, L('Luyện tập thêm: Chữ cái, âm, vần', 'Ôn bảng chữ cái, âm đầu và vần.', [
    C('Bé đọc bảng chữ cái và tách tiếng thành âm đầu, vần.'),
    E('Ví dụ', 'Tiếng “bé” có âm đầu b, vần e.')
  ], [
    MC('Chữ cái đứng sau chữ b là:', ['c', 'd', 'a'], 0, 'Sau b là c.'),
    MC('Chữ cái cuối cùng trong bảng chữ cái tiếng Việt là:', ['y', 'x', 'v'], 0, 'Bảng chữ cái tiếng Việt kết thúc bằng y.'),
    FILL('Điền chữ còn thiếu: m, n, __, p.', 'o', 'Sau n là o, trước p là o.'),
    TF('Chữ “đ” đứng sau chữ “d”.', true, 'Trong bảng chữ cái, đ đứng sau d.'),
    MATCH('Nối chữ hoa với chữ thường.', [['A', 'a'], ['B', 'b'], ['C', 'c']], 'A – a; B – b; C – c.'),
    MC('Tiếng “bé” có âm đầu là:', ['b', 'e', 'é'], 0, 'Tiếng bé bắt đầu bằng b.'),
    MC('Tiếng “cá” có vần là:', ['a', 'c', 'á'], 0, 'Tiếng cá có âm đầu c, vần a.'),
    FILL('Tiếng “mẹ” có âm đầu là __.', 'm', 'Tiếng mẹ bắt đầu bằng m.'),
    TF('Một tiếng có thể gồm âm đầu và vần.', true, 'Đó là cấu tạo thông thường của tiếng.'),
    ORDER('Sắp xếp các chữ theo bảng chữ cái.', ['a', 'ă', 'â', 'b'], 'Thứ tự đúng là a, ă, â, b.'),
    MC('Chữ nào là nguyên âm?', ['a', 'b', 'c'], 0, 'a là nguyên âm.'),
    MC('Tiếng “hoa” gồm âm đầu h và vần:', ['oa', 'ho', 'a'], 0, 'Tiếng hoa có vần oa.')
  ]));

  add(1, 'tiengviet', 1, 1, L('Luyện tập thêm: Đọc từ và câu', 'Mở rộng vốn từ và đọc câu ngắn.', [
    C('Bé đọc từ, hiểu nghĩa và ghép các từ thành câu có nghĩa.'),
    E('Ví dụ', 'Bé đọc sách. → câu đúng và có nghĩa.')
  ], [
    MC('Từ nào chỉ đồ vật?', ['cái bàn', 'con gà', 'quả cam'], 0, 'Cái bàn là đồ vật.'),
    MC('Từ nào chỉ cây cối?', ['cây bàng', 'con mèo', 'cái ghế'], 0, 'Cây bàng là cây cối.'),
    FILL('Con vật kêu “meo meo” là con __.', 'mèo', 'Con mèo kêu meo meo.'),
    TF('Từ “quả cam” chỉ một loại quả.', true, 'Cam là một loại quả.'),
    MATCH('Nối từ với nhóm phù hợp.', [['bút chì', 'đồ dùng học tập'], ['con vịt', 'con vật'], ['cây tre', 'cây cối']], 'Bút chì là đồ dùng học tập, con vịt là con vật, cây tre là cây cối.'),
    ORDER('Sắp xếp các từ thành câu đúng.', ['Bé', 'đọc', 'sách'], 'Câu đúng là: Bé đọc sách.'),
    MC('Câu nào có nghĩa?', ['Mẹ nấu cơm.', 'Cơm nấu mẹ.', 'Nấu mẹ cơm.'], 0, 'Mẹ nấu cơm là câu có nghĩa.'),
    FILL('Điền từ chỉ con vật: “Con __ gáy ò ó o.”', 'gà', 'Con gà gáy ò ó o.')
  ]));

  const P1 = 'Buổi sáng, bé Na thức dậy sớm. Bé tự gấp chăn gọn gàng rồi đánh răng, rửa mặt. Sau đó, bé cùng mẹ tưới những chậu hoa trước nhà. Những giọt nước long lanh trên lá. Bé Na rất vui vì đã làm được nhiều việc tốt.';
  add(1, 'tiengviet', 2, 0, L('Luyện đọc: Buổi sáng của bé Na', 'Đọc đoạn văn và trả lời câu hỏi.', [
    PASSAGE(P1),
    TIP('Bé đọc chậm, chú ý các việc bé Na làm theo thứ tự.')
  ], [
    MC('Ai thức dậy sớm?', ['Bé Na', 'Mẹ', 'Bà'], 0, 'Câu đầu nói bé Na thức dậy sớm.', { passage: P1 }),
    MC('Bé gấp gì?', ['Chăn', 'Áo', 'Sách'], 0, 'Bé tự gấp chăn gọn gàng.', { passage: P1 }),
    MC('Sau khi gấp chăn, bé làm gì?', ['Đánh răng, rửa mặt', 'Đi học', 'Nấu cơm'], 0, 'Bé đánh răng, rửa mặt sau khi gấp chăn.', { passage: P1 }),
    MC('Bé cùng ai tưới hoa?', ['Mẹ', 'Bố', 'Bạn'], 0, 'Bé cùng mẹ tưới hoa.', { passage: P1 }),
    MC('Những chậu hoa ở đâu?', ['Trước nhà', 'Trên mái', 'Trong lớp'], 0, 'Đoạn văn nói chậu hoa trước nhà.', { passage: P1 }),
    TF('Bé Na thức dậy muộn.', false, 'Đoạn văn nói bé thức dậy sớm.', { passage: P1 }),
    TF('Bé Na tự gấp chăn.', true, 'Bé tự gấp chăn gọn gàng.', { passage: P1 }),
    TF('Bé tưới hoa cùng bố.', false, 'Bé tưới hoa cùng mẹ.', { passage: P1 }),
    FILL('Những giọt nước long lanh trên __.', 'lá', 'Đoạn văn có câu: Những giọt nước long lanh trên lá.'),
    FILL('Bé Na rất __ vì làm được nhiều việc tốt.', 'vui', 'Bé Na rất vui.'),
    ORDER('Sắp xếp các việc bé Na làm.', ['Thức dậy', 'Gấp chăn', 'Đánh răng, rửa mặt', 'Tưới hoa'], 'Bé thức dậy, gấp chăn, đánh răng rửa mặt rồi tưới hoa.'),
    MC('Đoạn văn nói về ai?', ['Bé Na', 'Bé Bin', 'Mẹ'], 0, 'Cả đoạn văn nói về bé Na.', { passage: P1 })
  ]));

  add(1, 'tiengviet', 2, 1, L('Luyện tập thêm: Luyện từ và câu', 'Ôn từ chỉ sự vật và dấu câu.', [
    C('Bé tìm từ chỉ người, con vật, đồ vật và dùng dấu câu đúng.'),
    E('Ví dụ', 'Bố đọc báo. → Bố là từ chỉ người.')
  ], [
    MC('Từ nào chỉ người?', ['bác sĩ', 'cái bàn', 'con mèo'], 0, 'Bác sĩ là từ chỉ người.'),
    MC('Từ nào chỉ con vật?', ['con gà', 'cây bàng', 'quả cam'], 0, 'Con gà là con vật.'),
    FILL('Trong câu “Bố đọc báo”, từ chỉ người là __.', 'Bố', 'Bố là từ chỉ người.'),
    TF('Dấu chấm dùng kết thúc câu kể.', true, 'Câu kể kết thúc bằng dấu chấm.'),
    MC('Cuối câu hỏi dùng dấu gì?', ['dấu chấm hỏi', 'dấu chấm', 'dấu phẩy'], 0, 'Câu hỏi kết thúc bằng dấu chấm hỏi.'),
    MATCH('Nối từ với nhóm phù hợp.', [['chó', 'con vật'], ['ghế', 'đồ vật'], ['mai', 'cây cối']], 'Chó là con vật, ghế là đồ vật, mai là cây cối.'),
    ORDER('Sắp xếp các từ thành câu.', ['Em', 'yêu', 'bà'], 'Câu đúng là: Em yêu bà.'),
    MC('Câu nào viết đúng?', ['Bé Hoa đi học.', 'bé Hoa đi học.', 'Bé hoa đi học.'], 0, 'Chữ đầu câu và tên riêng phải viết hoa.')
  ]));
})();
