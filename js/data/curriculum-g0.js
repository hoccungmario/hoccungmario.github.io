/* Chương trình Tiền tiểu học: làm quen chữ cái, số đếm, hình khối và tư duy */
(function () {
  'use strict';
  const HCM = window.HCM;
  const { C, E, TIP, MC, TF, MATCH, ORDER } = HCM.curriculum.u;
  const addTopics = HCM.curriculum.addTopics;
  const add = HCM.curriculum.addLesson;
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  /* ---------------- Học kỳ 1: Làm quen với số đếm ---------------- */
  addTopics(0, 'toan', 1, [{
    title: 'Làm quen với số đếm',
    icon: '🔢',
    description: 'Nhận biết chữ số 0–10, đếm xuôi, đếm ngược và gắn số với số lượng đồ vật.'
  }]);

  add(0, 'toan', 1, 0, L('Nhận biết các chữ số 0 – 10', 'Bé nhận mặt số, đọc đúng tên số và gắn số với số lượng đồ vật.', [
    C('Bé làm quen các chữ số từ 0 đến 10. Mỗi chữ số chỉ một số lượng đồ vật.'),
    E('Ví dụ', '1 quả bóng ứng với số 1; 3 quả bóng ứng với số 3; không có quả bóng nào ứng với số 0.'),
    TIP('Bé đếm chậm, chỉ tay vào từng đồ vật và đọc to để nhớ lâu hơn.')
  ], [
    MC('Đâu là chữ số 5?', ['5', '3', '8'], 0, 'Chữ số 5 có hình dáng giống cái móc câu.'),
    MC('Số nào đứng sau số 2?', ['3', '1', '5'], 0, 'Đếm tiếp sau 2 là 3.'),
    MC('Số nào đứng trước số 4?', ['3', '5', '6'], 0, 'Đếm lùi trước 4 là 3.'),
    TF('Số 0 bé hơn số 1.', true, '0 bé nhất trong các số đã học.'),
    MC('Bé có 3 quả táo. Đâu là số chỉ số quả táo?', ['3', '5', '1'], 0, '3 quả táo ứng với số 3.'),
    MC('Một bàn tay có mấy ngón?', ['5', '2', '10'], 0, 'Một bàn tay có 5 ngón.'),
    MC('Đếm tiếp: 1, 2, 3, ... Số tiếp theo là:', ['4', '5', '2'], 0, 'Sau 3 là 4.'),
    TF('Số 10 lớn hơn số 9.', true, '10 đứng sau 9 nên lớn hơn 9.'),
    MC('Nhóm nào có đúng 2 ngôi sao?', ['⭐⭐', '⭐⭐⭐', '⭐'], 0, 'Hai ngôi sao ứng với số 2.'),
    MATCH('Nối số với số lượng ngôi sao.', [['1', '⭐'], ['2', '⭐⭐'], ['3', '⭐⭐⭐']], '1 sao, 2 sao và 3 sao ứng với các số 1, 2, 3.')
  ]));

  add(0, 'toan', 1, 0, L('Đếm xuôi, đếm ngược và gắn số với lượng', 'Bé đếm thành thạo từ 0 đến 10 theo hai chiều và so khớp số với đồ vật.', [
    C('Đếm xuôi là đếm từ bé đến lớn: 0, 1, 2, 3… Đếm ngược là đếm từ lớn về bé: 5, 4, 3…'),
    E('Ví dụ', 'Có 4 con cá, thêm 1 con nữa là 5 con. Có 5 quả bóng, bớt 2 quả còn 3 quả.')
  ], [
    MC('Đếm xuôi: sau số 3 là số nào?', ['4', '2', '5'], 0, 'Đếm xuôi sau 3 là 4.'),
    MC('Đếm ngược: 5, 4, 3, ... Số tiếp theo là:', ['2', '4', '1'], 0, 'Đếm ngược sau 3 là 2.'),
    TF('Đếm xuôi là đếm từ bé đến lớn.', true, 'Đếm xuôi đi từ số nhỏ đến số lớn.'),
    MC('Có 4 con cá, thêm 1 con nữa. Có mấy con cá?', ['5', '4', '3'], 0, '4 thêm 1 là 5.'),
    MC('Có 5 quả bóng, bớt 2 quả. Còn mấy quả?', ['3', '2', '4'], 0, '5 bớt 2 còn 3.'),
    MC('Số nào còn thiếu: 1, 2, __, 4?', ['3', '5', '0'], 0, 'Giữa 2 và 4 là 3.'),
    MC('Số nào còn thiếu: 10, 9, __, 7?', ['8', '6', '9'], 0, 'Đếm ngược giữa 9 và 7 là 8.'),
    TF('Đếm ngược từ 3: 3, 2, 1, 0.', true, 'Đếm lùi dần về 0.'),
    MC('5 quả cam thêm 5 quả cam là mấy quả?', ['10', '9', '5'], 0, '5 + 5 = 10.'),
    ORDER('Sắp xếp các số từ bé đến lớn.', ['1', '2', '3', '4'], 'Thứ tự đúng là 1, 2, 3, 4.')
  ]));

  /* ---------------- Học kỳ 2: Hình khối và tư duy ---------------- */
  addTopics(0, 'toan', 2, [{
    title: 'Hình khối và tư duy',
    icon: '🧩',
    description: 'So sánh nhiều – ít, lớn – bé, dài – ngắn, cao – thấp; nhận biết hình khối, phân loại và làm quen cộng trừ trực quan.'
  }]);

  add(0, 'toan', 2, 0, L('So sánh và hình khối cơ bản', 'Bé so sánh đồ vật và nhận biết hình tròn, vuông, tam giác, chữ nhật.', [
    C('Bé so sánh nhiều hơn – ít hơn – bằng nhau, lớn hơn – nhỏ hơn, dài – ngắn, cao – thấp.'),
    E('Ví dụ', '5 quả táo nhiều hơn 3 quả táo. Quả bóng có dạng hình tròn, viên gạch lát nền có dạng hình chữ nhật.'),
    TIP('Bé có thể tìm các hình này ngay trong nhà: mặt đồng hồ, ô cửa sổ, miếng bánh.')
  ], [
    MC('3 quả táo và 5 quả táo: bên nào nhiều hơn?', ['5 quả', '3 quả', 'bằng nhau'], 0, '5 nhiều hơn 3.'),
    MC('4 và 4 thì thế nào?', ['bằng nhau', '4 nhiều hơn', '4 ít hơn'], 0, 'Hai số giống nhau nên bằng nhau.'),
    TF('Số 7 lớn hơn số 5.', true, '7 đứng sau 5 nên lớn hơn.'),
    MC('Bút chì dài hơn thước kẻ. Vật nào ngắn hơn?', ['thước kẻ', 'bút chì', 'bằng nhau'], 0, 'Thước kẻ ngắn hơn bút chì.'),
    MC('Bạn voi cao hơn bạn thỏ. Bạn nào thấp hơn?', ['bạn thỏ', 'bạn voi', 'bằng nhau'], 0, 'Bạn thỏ thấp hơn bạn voi.'),
    MC('Đồ vật nào có dạng hình tròn?', ['quả bóng', 'quyển sách', 'cái bàn'], 0, 'Quả bóng tròn.'),
    MC('Hình vuông có mấy cạnh?', ['4', '3', '5'], 0, 'Hình vuông có 4 cạnh bằng nhau.'),
    MC('Hình tam giác có mấy cạnh?', ['3', '4', '2'], 0, 'Tam giác có 3 cạnh.'),
    MC('Mặt đồng hồ treo tường thường có dạng hình gì?', ['hình tròn', 'hình vuông', 'hình tam giác'], 0, 'Mặt đồng hồ thường tròn.'),
    MC('Viên gạch lát nền thường có dạng hình gì?', ['hình chữ nhật', 'hình tròn', 'hình tam giác'], 0, 'Viên gạch lát nền thường là hình chữ nhật.')
  ]));

  add(0, 'toan', 2, 0, L('Phân loại, tìm quy luật và cộng trừ trực quan', 'Bé phân loại đồ vật, nhận ra quy luật đơn giản và cộng trừ trong phạm vi 5–10.', [
    C('Bé phân loại đồ vật theo màu sắc, kích thước hoặc công dụng; tìm quy luật lặp lại và làm cộng trừ bằng đồ vật.'),
    E('Ví dụ', 'Táo, chuối, cam cùng nhóm trái cây. Quy luật đỏ – xanh – đỏ – xanh thì tiếp theo là đỏ.'),
    TIP('Bé dùng nắp chai, khối xếp hình để đếm và tính cho dễ.')
  ], [
    MC('Táo, chuối, cam thuộc nhóm nào?', ['nhóm trái cây', 'nhóm đồ chơi', 'nhóm quần áo'], 0, 'Đều là trái cây.'),
    MC('Bút, thước, tẩy thuộc nhóm nào?', ['nhóm đồ dùng học tập', 'nhóm trái cây', 'nhóm con vật'], 0, 'Đều là đồ dùng học tập.'),
    MC('Quy luật: đỏ, xanh, đỏ, xanh, ... tiếp theo là:', ['đỏ', 'xanh', 'vàng'], 0, 'Màu đỏ lặp lại sau xanh.'),
    MC('Quy luật: 1, 2, 1, 2, ... tiếp theo là:', ['1', '2', '3'], 0, 'Số 1 lặp lại sau 2.'),
    MC('Có 2 quả táo, thêm 1 quả nữa. Có mấy quả?', ['3', '2', '4'], 0, '2 + 1 = 3.'),
    MC('Có 3 cái kẹo, ăn 1 cái. Còn mấy cái?', ['2', '3', '1'], 0, '3 − 1 = 2.'),
    MC('2 + 2 = ?', ['4', '3', '5'], 0, '2 thêm 2 bằng 4.'),
    TF('5 − 1 = 4.', true, '5 bớt 1 còn 4.'),
    MC('Nhóm nào nhiều nhất: 2 bút, 4 bút, 3 bút?', ['4 bút', '2 bút', '3 bút'], 0, '4 là số lớn nhất.'),
    ORDER('Sắp xếp từ ít đến nhiều.', ['1 quả', '2 quả', '3 quả'], '1 quả ít nhất, rồi 2 quả, nhiều nhất là 3 quả.')
  ]));

  /* ---------------- Học kỳ 1: Làm quen với chữ cái ---------------- */
  addTopics(0, 'tiengviet', 1, [{
    title: 'Làm quen với chữ cái',
    icon: '🔤',
    description: 'Nhận diện 29 chữ cái tiếng Việt, chữ in thường – in hoa, các dấu thanh và tập tô nét cơ bản.'
  }]);

  add(0, 'tiengviet', 1, 0, L('Nhận diện 29 chữ cái tiếng Việt', 'Bé nhận biết mặt chữ in thường, in hoa và 5 dấu thanh.', [
    C('Bảng chữ cái tiếng Việt có 29 chữ cái. Mỗi chữ có dạng in thường và in hoa.'),
    E('Ví dụ', 'Chữ a in thường – A in hoa; chữ đ đọc là “đờ”.'),
    TIP('Bé vừa nhìn chữ vừa đọc to, sau đó tìm chữ đó trong sách hoặc biển hiệu.')
  ], [
    MC('Bảng chữ cái tiếng Việt có bao nhiêu chữ cái?', ['29', '24', '26'], 0, 'Tiếng Việt có 29 chữ cái.'),
    MC('Chữ cái đầu tiên trong bảng chữ cái là:', ['a', 'b', 'c'], 0, 'Bảng chữ cái bắt đầu bằng a.'),
    MC('Chữ cái cuối cùng trong bảng chữ cái tiếng Việt là:', ['y', 'x', 'z'], 0, 'Chữ cuối cùng là y.'),
    MC('Chữ “a” viết in hoa là:', ['A', 'Ă', 'Â'], 0, 'A là dạng in hoa của a.'),
    MC('Chữ “đ” đọc là:', ['đờ', 'dờ', 'bờ'], 0, 'đ đọc là đờ, d đọc là dờ.'),
    MC('Tiếng Việt có bao nhiêu dấu thanh?', ['5', '4', '6'], 0, 'Sắc, huyền, hỏi, ngã, nặng – 5 dấu thanh.'),
    MC('Dấu nào có trong từ “má”?', ['dấu sắc', 'dấu huyền', 'dấu hỏi'], 0, 'má mang dấu sắc.'),
    MC('Dấu nào có trong từ “bà”?', ['dấu huyền', 'dấu sắc', 'dấu nặng'], 0, 'bà mang dấu huyền.'),
    TF('Chữ in hoa và chữ in thường của cùng một chữ cái có hình giống hệt nhau.', false, 'A và a khác nhau về hình dạng.'),
    MC('Chữ nào là nguyên âm?', ['o', 'b', 'k'], 0, 'o là nguyên âm; b và k là phụ âm.')
  ]));

  add(0, 'tiengviet', 1, 0, L('Tập tô các nét cơ bản', 'Bé làm quen nét thẳng, nét ngang, nét móc, nét cong và tư thế ngồi đúng.', [
    C('Trước khi viết chữ, bé tập tô các nét cơ bản: nét thẳng (sổ), nét ngang, nét móc và nét cong.'),
    E('Ví dụ', 'Chữ l có nét sổ; chữ o có nét cong tròn; chữ n có nét móc.'),
    TIP('Bé ngồi thẳng lưng, cầm bút bằng ba ngón và tô chậm, đều tay.')
  ], [
    MC('Nét nằm ngang gọi là nét gì?', ['nét ngang', 'nét sổ', 'nét cong'], 0, 'Nét nằm ngang là nét ngang.'),
    MC('Nét thẳng đứng còn gọi là:', ['nét sổ', 'nét ngang', 'nét móc'], 0, 'Nét thẳng đứng gọi là nét sổ.'),
    MC('Nét uốn lượn như làn sóng là:', ['nét cong', 'nét ngang', 'nét sổ'], 0, 'Nét uốn lượn là nét cong.'),
    MC('Nét có móc ở cuối gọi là:', ['nét móc', 'nét ngang', 'nét thẳng'], 0, 'Đó là nét móc.'),
    TF('Khi tô, bé nên ngồi thẳng lưng và cầm bút đúng cách.', true, 'Tư thế đúng giúp chữ đẹp và không mỏi.'),
    MC('Bé tô nét nào để viết chữ “l”?', ['nét sổ', 'nét ngang', 'nét cong'], 0, 'Chữ l là một nét sổ.'),
    MC('Bé tô nét nào để viết chữ “o”?', ['nét cong tròn', 'nét ngang', 'nét sổ'], 0, 'Chữ o là nét cong tròn khép kín.'),
    MC('Bé tô nét nào để viết chữ “n”?', ['nét móc', 'nét ngang', 'nét cong'], 0, 'Chữ n được tạo từ nét móc.'),
    TF('Tô từ từ, đều tay sẽ đẹp hơn tô thật nhanh.', true, 'Tô chậm và đều giúp nét chữ gọn gàng.'),
    ORDER('Sắp xếp đúng thứ tự khi tập viết.', ['Làm quen nét', 'Tô nét', 'Viết chữ'], 'Bé làm quen nét, tập tô rồi mới viết chữ.')
  ]));

  /* ---------------- Học kỳ 2: Đánh vần và kể chuyện ---------------- */
  addTopics(0, 'tiengviet', 2, [{
    title: 'Đánh vần và kể chuyện',
    icon: '🗣️',
    description: 'Tập đánh vần các tiếng đơn giản, kể lại câu chuyện ngắn theo tranh để phát triển vốn từ và diễn đạt.'
  }]);

  add(0, 'tiengviet', 2, 0, L('Tập đánh vần tiếng đơn giản', 'Bé ghép âm đầu với vần và thanh để đọc thành tiếng.', [
    C('Đánh vần là đọc âm đầu, đọc vần rồi ghép lại thành tiếng. Ví dụ: bờ – a – ba.'),
    E('Ví dụ', 'mờ – e – me – huyền – mẹ; tờ – ô – tô.'),
    TIP('Bé đánh vần chậm từng âm, sau đó đọc liền cả tiếng thật to.')
  ], [
    MC('Đánh vần tiếng “ba”:', ['bờ – a – ba', 'a – bờ – ba', 'bờ – e – be'], 0, 'Âm đầu b, vần a, ghép thành ba.'),
    MC('Đánh vần tiếng “mẹ”:', ['mờ – e – me – huyền – mẹ', 'mờ – a – ma', 'e – mờ – me'], 0, 'mờ – e – me thêm dấu huyền thành mẹ.'),
    MC('Tiếng “cá” có âm đầu là:', ['c', 'a', 's'], 0, 'cá bắt đầu bằng âm c.'),
    MC('Ghép “g” với “à” được tiếng:', ['gà', 'ga', 'gò'], 0, 'g + à = gà.'),
    MC('Tiếng “bò” đánh vần là:', ['bờ – o – bo – huyền – bò', 'bờ – a – ba', 'o – bờ – bò'], 0, 'bờ – o – bo thêm huyền thành bò.'),
    MC('Tiếng nào có âm đầu “m”?', ['mèo', 'cá', 'bò'], 0, 'mèo bắt đầu bằng m.'),
    TF('Đánh vần giúp bé đọc được tiếng mới.', true, 'Biết đánh vần, bé tự đọc được nhiều tiếng.'),
    MC('Tiếng “nhà” có âm đầu là:', ['nh', 'n', 'h'], 0, 'nhà bắt đầu bằng âm nh.'),
    MC('Ghép “t” với “ô” được tiếng:', ['tô', 'to', 'tơ'], 0, 't + ô = tô.'),
    ORDER('Sắp xếp thứ tự khi đánh vần một tiếng.', ['Đọc âm đầu', 'Đọc vần', 'Ghép thành tiếng'], 'Bé đọc âm đầu, đọc vần rồi ghép lại.')
  ]));

  add(0, 'tiengviet', 2, 0, L('Kể lại câu chuyện ngắn theo tranh', 'Bé quan sát tranh, kể đúng thứ tự và thêm cảm xúc cho câu chuyện.', [
    C('Bé nhìn kỹ từng tranh, kể theo thứ tự từ trái sang phải: mở đầu, diễn biến, kết thúc.'),
    E('Ví dụ', 'Tranh vẽ bạn thỏ tưới cây, bé kể: “Bạn thỏ xách bình tưới cây. Cây được tưới nước nên tươi tốt.”'),
    TIP('Bé có thể thêm lời nói và cảm xúc của nhân vật để câu chuyện sinh động.')
  ], [
    MC('Khi kể chuyện theo tranh, bé nên làm gì trước?', ['Nhìn kỹ các tranh', 'Kể ngay không nhìn', 'Nhắm mắt lại'], 0, 'Nhìn kỹ tranh giúp bé hiểu nội dung.'),
    MC('Các tranh trong một câu chuyện được kể theo thứ tự nào?', ['Từ trái sang phải', 'Từ phải sang trái', 'Tùy ý thích'], 0, 'Tranh được sắp xếp từ trái sang phải.'),
    MC('Phần mở đầu câu chuyện thường kể gì?', ['Giới thiệu nhân vật và sự việc', 'Kết thúc câu chuyện', 'Bài học cuối'], 0, 'Mở đầu giới thiệu nhân vật và sự việc.'),
    MC('Khi kể, bé nên nói thế nào?', ['Rõ ràng, đủ ý', 'Thật nhanh', 'Thật nhỏ'], 0, 'Nói rõ ràng giúp người nghe hiểu.'),
    MC('Tranh vẽ bạn thỏ đang tưới cây. Bé kể:', ['Bạn thỏ tưới cây', 'Bạn thỏ đi ngủ', 'Bạn thỏ ăn cơm'], 0, 'Tranh thể hiện bạn thỏ tưới cây.'),
    MC('Câu chuyện thường có mấy phần?', ['3 phần: mở đầu, diễn biến, kết thúc', '1 phần', '5 phần'], 0, 'Câu chuyện thường có 3 phần.'),
    TF('Kể chuyện theo tranh giúp bé phát triển vốn từ.', true, 'Bé học thêm từ mới khi kể.'),
    MC('Bé có thể thêm gì khi kể chuyện?', ['Cảm xúc và lời nói của nhân vật', 'Số điện thoại', 'Bảng chữ cái'], 0, 'Cảm xúc và lời nói làm chuyện sinh động.'),
    MC('Kết thúc câu chuyện thường cho biết điều gì?', ['Kết quả của sự việc', 'Tên tác giả', 'Số trang'], 0, 'Phần kết cho biết kết quả câu chuyện.'),
    ORDER('Sắp xếp đúng thứ tự khi kể lại chuyện theo tranh.', ['Nhìn tranh', 'Kể từng tranh', 'Kể cả câu chuyện'], 'Bé nhìn tranh, kể từng tranh rồi kể lại cả câu chuyện.')
  ]));

  /* ================== CHỦ ĐỀ MỞ RỘNG ================== */

  /* ---------------- Toán HK1: Số 11–20, so sánh, hình học ---------------- */
  addTopics(0, 'toan', 1, [
    {
      title: 'Số đếm từ 11 đến 20',
      icon: '🔟',
      description: 'Nhận biết các số 11–20, gom đủ một chục và tìm số liền trước, số liền sau.'
    },
    {
      title: 'So sánh và xếp thứ tự',
      icon: '⚖️',
      description: 'Bé so sánh bé hơn – lớn hơn – bằng nhau, làm quen dấu <, >, = và xếp thứ tự các số.'
    },
    {
      title: 'Hình học quanh bé',
      icon: '🔺',
      description: 'Nhận biết hình tròn, vuông, tam giác, chữ nhật; khối cầu, khối lập phương và vị trí trên – dưới.'
    }
  ]);

  add(0, 'toan', 1, 1, L('Nhận biết các số 11 – 20', 'Bé nhận mặt số, đọc đúng tên các số từ 11 đến 20 và biết mỗi số gồm một chục và các đơn vị.', [
    C('Sau số 10 là các số 11, 12, 13… đến 20. Mỗi số gồm một chục và một số đơn vị.'),
    E('Ví dụ', '11 gồm 1 chục và 1 đơn vị; 15 gồm 1 chục và 5 đơn vị; 20 gồm 2 chục.'),
    TIP('Bé xếp 10 que tính thành một bó rồi đếm tiếp 11, 12… để thấy rõ nhóm chục.')
  ], [
    MC('Số nào đứng ngay sau số 10?', ['11', '9', '20'], 0, 'Đếm tiếp sau 10 là 11.'),
    MC('Số nào đứng ngay trước số 13?', ['12', '14', '11'], 0, 'Đếm lùi trước 13 là 12.'),
    MC('Số 15 gồm mấy chục và mấy đơn vị?', ['1 chục và 5 đơn vị', '5 chục và 1 đơn vị', '1 chục và 4 đơn vị'], 0, '15 gồm 1 chục và 5 đơn vị.'),
    MC('Số nào lớn hơn: 12 hay 18?', ['18', '12', 'bằng nhau'], 0, '18 đứng sau 12 nên lớn hơn.'),
    TF('Số 20 lớn hơn số 19.', true, '20 đứng sau 19 nên lớn hơn 19.'),
    MC('Đếm tiếp: 16, 17, 18, ... Số tiếp theo là:', ['19', '17', '20'], 0, 'Sau 18 là 19.'),
    MC('Đếm tiếp: 11, 12, 13, ... Số tiếp theo là:', ['14', '15', '10'], 0, 'Sau 13 là 14.'),
    MATCH('Nối số với cách đọc.', [['12', 'mười hai'], ['15', 'mười lăm'], ['20', 'hai mươi']], '12 đọc là mười hai, 15 là mười lăm, 20 là hai mươi.'),
    MC('Một chục que tính là mấy que?', ['10 que', '12 que', '5 que'], 0, 'Một chục bằng 10.'),
    ORDER('Sắp xếp các số từ bé đến lớn.', ['10', '11', '12', '13'], 'Thứ tự đúng là 10, 11, 12, 13.')
  ]));

  add(0, 'toan', 1, 1, L('Đếm nhóm 10 và số liền trước, liền sau', 'Bé gom đủ 10 đồ vật thành một chục và tìm đúng số liền trước, số liền sau.', [
    C('Bé gom đủ 10 đồ vật thành 1 chục rồi đếm các đồ vật còn lại. Số liền trước bé hơn 1, số liền sau lớn hơn 1.'),
    E('Ví dụ', '14 que tính gồm 1 chục và 4 que lẻ. Liền trước 14 là 13, liền sau 14 là 15.'),
    TIP('Bé xếp 10 nắp chai thành một hàng, rồi đếm thêm phần lẻ bên cạnh.')
  ], [
    MC('Bé có 10 quả trứng và 3 quả nữa. Tất cả mấy quả?', ['13', '12', '10'], 0, '10 thêm 3 là 13.'),
    MC('Số liền sau của 17 là:', ['18', '16', '19'], 0, 'Liền sau 17 là 18.'),
    MC('Số liền trước của 20 là:', ['19', '18', '21'], 0, 'Liền trước 20 là 19.'),
    TF('Số liền trước luôn bé hơn số đã cho 1 đơn vị.', true, 'Liền trước bé hơn đúng 1 đơn vị.'),
    MC('Một chục và 6 đơn vị là số nào?', ['16', '6', '60'], 0, '1 chục và 6 đơn vị là 16.'),
    MC('Số nào gồm 1 chục và 0 đơn vị?', ['10', '11', '20'], 0, '1 chục và 0 đơn vị là 10.'),
    MC('Có 18 cái bánh, ăn 1 cái. Còn mấy cái?', ['17', '18', '16'], 0, '18 bớt 1 còn 17.'),
    MATCH('Nối số với số liền sau.', [['15', '16'], ['18', '19'], ['19', '20']], 'Liền sau của 15 là 16, của 18 là 19, của 19 là 20.'),
    TF('Số 12 đứng giữa số 11 và số 13.', true, '11, 12, 13 nên 12 ở giữa.'),
    ORDER('Sắp xếp các số từ lớn đến bé.', ['20', '19', '18', '17'], 'Thứ tự đúng là 20, 19, 18, 17.')
  ]));

  add(0, 'toan', 1, 2, L('Bé hơn, lớn hơn, bằng nhau', 'Bé so sánh số lượng hai nhóm đồ vật bằng cách nối từng đôi.', [
    C('Khi so sánh hai nhóm, nhóm nhiều hơn là lớn hơn, nhóm ít hơn là bé hơn, hai nhóm như nhau là bằng nhau.'),
    E('Ví dụ', '6 bông hoa và 4 bông hoa: 6 nhiều hơn 4 nên 6 lớn hơn 4; 4 bé hơn 6.'),
    TIP('Bé xếp hai hàng đồ vật rồi nối từng đôi một để biết bên nào nhiều hơn.')
  ], [
    MC('5 quả cam và 7 quả cam: nhóm nào ít hơn?', ['5 quả', '7 quả', 'bằng nhau'], 0, '5 bé hơn 7 nên nhóm 5 quả ít hơn.'),
    MC('8 và 8 thì thế nào?', ['bằng nhau', '8 lớn hơn', '8 bé hơn'], 0, 'Hai số giống nhau nên bằng nhau.'),
    MC('Số nào bé hơn: 6 hay 9?', ['6', '9', 'bằng nhau'], 0, '6 bé hơn 9.'),
    TF('Số 10 lớn hơn số 7.', true, '10 đứng sau 7 nên lớn hơn.'),
    MC('Bạn An có 3 viên bi, bạn Bình có 6 viên bi. Ai có nhiều bi hơn?', ['Bình', 'An', 'bằng nhau'], 0, '6 nhiều hơn 3 nên Bình nhiều hơn.'),
    MC('Số nào lớn nhất: 4, 7, 2?', ['7', '4', '2'], 0, '7 là số lớn nhất.'),
    MC('Số nào bé nhất: 9, 3, 6?', ['3', '9', '6'], 0, '3 là số bé nhất.'),
    TF('Hai nhóm bằng nhau khi số lượng giống nhau.', true, 'Số lượng giống nhau thì hai nhóm bằng nhau.'),
    MC('Có 5 con gà và 5 con vịt. Số gà và vịt thế nào?', ['bằng nhau', 'gà nhiều hơn', 'vịt nhiều hơn'], 0, 'Cùng là 5 nên bằng nhau.'),
    MATCH('Nối phép so sánh đúng.', [['3', 'bé hơn 5'], ['7', 'lớn hơn 5'], ['5', 'bằng 5']], '3 bé hơn 5; 7 lớn hơn 5; 5 bằng 5.')
  ]));

  add(0, 'toan', 1, 2, L('Dấu <, >, = và xếp thứ tự', 'Bé dùng đúng dấu bé hơn, lớn hơn, bằng nhau và xếp các số theo thứ tự.', [
    C('Dấu < đọc là “bé hơn”, dấu > đọc là “lớn hơn”, dấu = đọc là “bằng”. Đầu nhọn của dấu luôn quay về số bé hơn.'),
    E('Ví dụ', '3 < 5 (3 bé hơn 5); 8 > 6 (8 lớn hơn 6); 4 = 4 (4 bằng 4).'),
    TIP('Bé nhớ: miệng dấu há về phía số lớn hơn, giống chú cá sấu tham ăn.')
  ], [
    MC('Dấu nào đọc là “bé hơn”?', ['<', '>', '='], 0, 'Dấu < đọc là bé hơn.'),
    MC('4 __ 7. Điền dấu đúng:', ['<', '>', '='], 0, '4 bé hơn 7 nên điền dấu <.'),
    MC('9 __ 6. Điền dấu đúng:', ['>', '<', '='], 0, '9 lớn hơn 6 nên điền dấu >.'),
    MC('5 __ 5. Điền dấu đúng:', ['=', '<', '>'], 0, 'Hai số bằng nhau nên điền dấu =.'),
    TF('Đầu nhọn của dấu luôn quay về số bé hơn.', true, 'Miệng dấu há về số lớn, đầu nhọn về số bé.'),
    MC('Phép so sánh nào đúng?', ['8 > 5', '8 < 5', '8 = 5'], 0, '8 lớn hơn 5 nên 8 > 5.'),
    MC('Phép so sánh nào sai?', ['6 < 3', '3 < 6', '6 > 3'], 0, '6 lớn hơn 3 nên 6 < 3 là sai.'),
    ORDER('Sắp xếp ba số từ bé đến lớn.', ['2', '5', '9'], 'Thứ tự đúng là 2, 5, 9.'),
    MC('Số nào lớn nhất trong ba số 1, 8, 4?', ['8', '4', '1'], 0, '8 là số lớn nhất.'),
    MATCH('Nối số với dấu phù hợp khi so với 5.', [['3', '<'], ['5', '='], ['7', '>']], '3 bé hơn 5, 5 bằng 5, 7 lớn hơn 5.')
  ]));

  add(0, 'toan', 1, 3, L('Hình tròn, vuông, tam giác, chữ nhật', 'Bé nhận biết bốn hình cơ bản và tìm chúng trong đồ vật quanh nhà.', [
    C('Hình tròn không có cạnh; hình vuông có 4 cạnh bằng nhau; hình tam giác có 3 cạnh; hình chữ nhật có 4 cạnh, hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau.'),
    E('Ví dụ', 'Mặt đồng hồ là hình tròn; ô cửa sổ là hình vuông; miếng bánh cắt ra có dạng tam giác; quyển sách là hình chữ nhật.'),
    TIP('Bé cùng bố mẹ tìm các hình này trên cửa, bàn, bánh xe và hộp bánh.')
  ], [
    MC('Hình nào không có cạnh?', ['hình tròn', 'hình vuông', 'hình tam giác'], 0, 'Hình tròn là đường cong khép kín, không có cạnh.'),
    MC('Hình tam giác có mấy cạnh?', ['3', '4', '5'], 0, 'Tam giác có 3 cạnh.'),
    MC('Hình vuông có mấy cạnh?', ['4', '3', '2'], 0, 'Hình vuông có 4 cạnh bằng nhau.'),
    MC('Mặt đồng hồ treo tường có dạng hình gì?', ['hình tròn', 'hình vuông', 'hình chữ nhật'], 0, 'Mặt đồng hồ thường là hình tròn.'),
    MC('Quyển sách có dạng hình gì?', ['hình chữ nhật', 'hình tròn', 'hình tam giác'], 0, 'Quyển sách thường có dạng hình chữ nhật.'),
    TF('Hình vuông có bốn cạnh bằng nhau.', true, 'Bốn cạnh hình vuông dài bằng nhau.'),
    MC('Miếng bánh pizza cắt ra có dạng hình gì?', ['hình tam giác', 'hình tròn', 'hình vuông'], 0, 'Miếng bánh cắt ra thường có dạng tam giác.'),
    MATCH('Nối đồ vật với hình dạng.', [['bánh xe', 'hình tròn'], ['viên gạch', 'hình chữ nhật'], ['miếng bánh', 'hình tam giác']], 'Bánh xe tròn, viên gạch chữ nhật, miếng bánh tam giác.'),
    MC('Hình nào có 4 cạnh, hai cạnh dài và hai cạnh ngắn?', ['hình chữ nhật', 'hình vuông', 'hình tam giác'], 0, 'Đó là hình chữ nhật.'),
    ORDER('Sắp xếp các hình theo số cạnh từ ít đến nhiều.', ['hình tròn', 'hình tam giác', 'hình vuông'], 'Hình tròn không có cạnh, tam giác 3 cạnh, vuông 4 cạnh.')
  ]));

  add(0, 'toan', 1, 3, L('Khối cầu, khối lập phương và vị trí', 'Bé nhận biết khối cầu, khối lập phương và nói đúng vị trí trên – dưới, trong – ngoài.', [
    C('Khối cầu tròn như quả bóng; khối lập phương có các mặt là hình vuông như viên xúc xắc. Bé cũng học vị trí trên – dưới, trong – ngoài.'),
    E('Ví dụ', 'Quả bóng là khối cầu; viên xúc xắc là khối lập phương. Con chim ở trên cành, con mèo ở dưới gầm bàn.'),
    TIP('Bé lăn quả bóng và xếp các hộp vuông để thấy khối cầu lăn được, khối lập phương thì không.')
  ], [
    MC('Quả bóng giống khối gì?', ['khối cầu', 'khối lập phương', 'hình tam giác'], 0, 'Quả bóng có dạng khối cầu.'),
    MC('Viên xúc xắc giống khối gì?', ['khối lập phương', 'khối cầu', 'hình tròn'], 0, 'Viên xúc xắc là khối lập phương.'),
    MC('Các mặt của khối lập phương là hình gì?', ['hình vuông', 'hình tròn', 'hình tam giác'], 0, 'Sáu mặt của khối lập phương đều là hình vuông.'),
    TF('Khối cầu lăn được mọi hướng.', true, 'Mặt cong nên khối cầu lăn được mọi hướng.'),
    MC('Con chim đậu ở đâu so với cành cây?', ['ở trên', 'ở dưới', 'ở trong'], 0, 'Chim đậu trên cành.'),
    MC('Quả táo được đặt trong giỏ. Quả táo ở đâu?', ['trong giỏ', 'ngoài giỏ', 'trên giỏ'], 0, 'Đặt vào trong giỏ thì quả táo ở trong giỏ.'),
    TF('Viên xúc xắc lăn dễ như quả bóng.', false, 'Khối lập phương có mặt phẳng nên khó lăn hơn khối cầu.'),
    MATCH('Nối đồ vật với hình dạng gần đúng.', [['quả bóng', 'khối cầu'], ['viên xúc xắc', 'khối lập phương'], ['cái đĩa', 'hình tròn']], 'Bóng là khối cầu, xúc xắc là khối lập phương, đĩa tròn.'),
    MC('Con cá bơi ở đâu?', ['ở dưới nước', 'ở trên trời', 'ở trong tủ'], 0, 'Cá sống dưới nước.'),
    ORDER('Sắp xếp từ thấp đến cao.', ['con kiến', 'con mèo', 'con voi'], 'Kiến thấp nhất, rồi mèo, cao nhất là voi.')
  ]));

  /* ---------------- Toán HK2: Đo lường, cộng trừ ---------------- */
  addTopics(0, 'toan', 2, [
    {
      title: 'Đo lường đơn giản',
      icon: '📏',
      description: 'Bé so sánh dài – ngắn, cao – thấp, nặng – nhẹ, to – nhỏ và tập đo bằng gang tay.'
    },
    {
      title: 'Cộng trừ trực quan',
      icon: '➕',
      description: 'Bé gộp, thêm, bớt đồ vật và làm quen phép cộng, phép trừ trong phạm vi 10.'
    }
  ]);

  add(0, 'toan', 2, 1, L('Dài – ngắn, cao – thấp', 'Bé so sánh chiều dài và chiều cao của đồ vật, con vật quen thuộc.', [
    C('Vật dài hơn thì chiếm nhiều chỗ hơn; vật cao hơn thì đứng thẳng cao hơn. Bé có thể so sánh bằng mắt hoặc đặt cạnh nhau.'),
    E('Ví dụ', 'Bút chì dài hơn cục tẩy; cây cau cao hơn bụi cỏ.'),
    TIP('Bé đặt hai vật cạnh nhau trên bàn để so sánh cho chính xác.')
  ], [
    MC('Bút chì dài hơn thước kẻ. Vật nào ngắn hơn?', ['thước kẻ', 'bút chì', 'bằng nhau'], 0, 'Thước kẻ ngắn hơn bút chì.'),
    MC('Bạn voi cao hơn bạn thỏ. Bạn nào thấp hơn?', ['bạn thỏ', 'bạn voi', 'bằng nhau'], 0, 'Bạn thỏ thấp hơn bạn voi.'),
    MC('Con rắn dài hơn con giun. Con nào ngắn hơn?', ['con giun', 'con rắn', 'bằng nhau'], 0, 'Con giun ngắn hơn con rắn.'),
    TF('Cây cau cao hơn bụi cỏ.', true, 'Cây cau cao hơn bụi cỏ.'),
    MC('Bé muốn đo chiều dài mặt bàn mà không có thước, bé dùng gì?', ['gang tay', 'cái cân', 'đồng hồ'], 0, 'Gang tay giúp bé đo gần đúng chiều dài.'),
    MC('Cái thang dài hơn cái ghế. Cái ghế thế nào so với cái thang?', ['ngắn hơn', 'dài hơn', 'cao hơn'], 0, 'Cái ghế ngắn hơn cái thang.'),
    TF('Hai vật có thể dài bằng nhau.', true, 'Nếu đặt cạnh nhau thấy bằng nhau thì hai vật dài bằng nhau.'),
    MC('Cột cờ và bụi hoa: vật nào cao hơn?', ['cột cờ', 'bụi hoa', 'bằng nhau'], 0, 'Cột cờ cao hơn bụi hoa.'),
    MC('Sợi dây 5 gang tay và sợi dây 3 gang tay: sợi nào dài hơn?', ['sợi 5 gang tay', 'sợi 3 gang tay', 'bằng nhau'], 0, '5 gang tay dài hơn 3 gang tay.'),
    ORDER('Sắp xếp từ ngắn đến dài.', ['cái tăm', 'cái bút', 'cái thước'], 'Tăm ngắn nhất, rồi bút, dài nhất là thước.')
  ]));

  add(0, 'toan', 2, 1, L('Nặng – nhẹ, to – nhỏ và đo bằng gang tay', 'Bé so sánh cân nặng, kích thước và tập đo bằng gang tay.', [
    C('Vật nặng hơn khi bé nhấc thấy nặng tay; to – nhỏ nói về kích thước. Gang tay là cách đo gần đúng chiều dài.'),
    E('Ví dụ', 'Bao gạo nặng hơn quả bóng; quả dưa hấu to hơn quả cam; mặt bàn dài khoảng 6 gang tay của bé.'),
    TIP('Bé thử nhấc nhẹ từng vật để so sánh nặng – nhẹ, không nên nhấc vật quá nặng.')
  ], [
    MC('Bao gạo và quả bóng: vật nào nặng hơn?', ['bao gạo', 'quả bóng', 'bằng nhau'], 0, 'Bao gạo nặng hơn quả bóng.'),
    MC('Quả dưa hấu và quả cam: quả nào to hơn?', ['quả dưa hấu', 'quả cam', 'bằng nhau'], 0, 'Dưa hấu to hơn cam.'),
    MC('Con voi và con chuột: con nào nhỏ hơn?', ['con chuột', 'con voi', 'bằng nhau'], 0, 'Chuột nhỏ hơn voi.'),
    TF('Quả táo nhẹ hơn bao gạo.', true, 'Quả táo nhẹ hơn bao gạo.'),
    MC('Bé đo chiều dài mặt bàn bằng gang tay. Đó là cách làm gì?', ['đo gần đúng', 'cân nặng', 'đo thời gian'], 0, 'Gang tay dùng để đo gần đúng chiều dài.'),
    MC('Cái tủ và cái ghế nhựa: vật nào nhẹ hơn?', ['cái ghế nhựa', 'cái tủ', 'bằng nhau'], 0, 'Ghế nhựa nhẹ hơn tủ.'),
    TF('Vật to hơn luôn nặng hơn vật nhỏ.', false, 'Quả bóng to nhưng nhẹ hơn viên bi sắt nhỏ.'),
    MC('Bé muốn biết mình nặng bao nhiêu thì dùng gì?', ['cái cân', 'cái thước', 'đồng hồ'], 0, 'Cái cân dùng để đo cân nặng.'),
    MC('Cái gối bông và viên bi sắt: vật nào nhẹ hơn?', ['cái gối bông', 'viên bi sắt', 'bằng nhau'], 0, 'Gối bông nhẹ hơn viên bi sắt.'),
    MATCH('Nối đồ vật với đặc điểm.', [['con voi', 'to và nặng'], ['con kiến', 'nhỏ và nhẹ'], ['quả bóng', 'nhẹ, lăn được']], 'Voi to nặng, kiến nhỏ nhẹ, bóng nhẹ và lăn được.')
  ]));

  add(0, 'toan', 2, 2, L('Gộp lại và thêm vào', 'Bé gộp hai nhóm đồ vật và thêm đồ vật để làm quen phép cộng.', [
    C('Gộp hai nhóm đồ vật lại thì dùng phép cộng. Thêm một số đồ vật cũng là phép cộng.'),
    E('Ví dụ', '2 quả táo và 3 quả táo gộp lại được 5 quả: 2 + 3 = 5.'),
    TIP('Bé dùng nắp chai hoặc khối xếp hình để gộp và đếm cho dễ.')
  ], [
    MC('2 quả táo thêm 3 quả táo. Có mấy quả?', ['5', '4', '6'], 0, '2 + 3 = 5.'),
    MC('1 + 4 = ?', ['5', '3', '4'], 0, '1 thêm 4 bằng 5.'),
    MC('3 + 3 = ?', ['6', '5', '3'], 0, '3 thêm 3 bằng 6.'),
    TF('4 + 0 vẫn bằng 4.', true, 'Thêm 0 thì số lượng không đổi.'),
    MC('Có 2 con chim, 1 con bay đến. Có mấy con chim?', ['3', '2', '4'], 0, '2 + 1 = 3.'),
    MC('5 + 2 = ?', ['7', '6', '8'], 0, '5 thêm 2 bằng 7.'),
    MC('Trong hộp có 4 bút, cho thêm 4 bút. Có mấy bút?', ['8', '7', '9'], 0, '4 + 4 = 8.'),
    TF('Khi thêm đồ vật, số lượng tăng lên.', true, 'Thêm vào thì số lượng nhiều hơn.'),
    MC('2 + 2 + 1 = ?', ['5', '4', '6'], 0, '2 + 2 = 4, thêm 1 là 5.'),
    ORDER('Sắp xếp các phép tính theo kết quả từ bé đến lớn.', ['1 + 1', '2 + 2', '3 + 3'], 'Kết quả lần lượt là 2, 4, 6.')
  ]));

  add(0, 'toan', 2, 2, L('Bớt đi và tìm số còn lại', 'Bé bớt đồ vật và tìm số còn lại để làm quen phép trừ.', [
    C('Bớt đi một số đồ vật thì dùng phép trừ. Lấy số ban đầu trừ số đã bớt sẽ được số còn lại.'),
    E('Ví dụ', 'Có 5 quả bóng, bớt 2 quả còn 3 quả: 5 − 2 = 3.'),
    TIP('Bé xếp đủ số đồ vật rồi lấy bớt ra, đếm phần còn lại.')
  ], [
    MC('5 quả bóng bớt 2 quả. Còn mấy quả?', ['3', '2', '4'], 0, '5 − 2 = 3.'),
    MC('4 − 1 = ?', ['3', '2', '4'], 0, '4 bớt 1 còn 3.'),
    MC('6 − 3 = ?', ['3', '2', '4'], 0, '6 bớt 3 còn 3.'),
    TF('Khi bớt đồ vật, số lượng giảm đi.', true, 'Bớt đi thì số lượng ít hơn.'),
    MC('Có 7 cái kẹo, ăn 2 cái. Còn mấy cái?', ['5', '4', '6'], 0, '7 − 2 = 5.'),
    MC('3 − 3 = ?', ['0', '1', '3'], 0, 'Bớt hết 3 cái thì còn 0.'),
    MC('Có 5 con vịt, 2 con bơi đi. Còn mấy con?', ['3', '2', '4'], 0, '5 − 2 = 3.'),
    TF('5 − 0 = 5.', true, 'Không bớt gì thì vẫn còn 5.'),
    MC('8 − 2 − 1 = ?', ['5', '6', '4'], 0, '8 − 2 = 6, 6 − 1 = 5.'),
    ORDER('Sắp xếp các phép tính theo kết quả từ lớn đến bé.', ['5 − 1', '4 − 1', '3 − 1'], 'Kết quả lần lượt là 4, 3, 2.')
  ]));

  /* ---------------- Tiếng Việt HK1: Âm đầu, vốn từ ---------------- */
  addTopics(0, 'tiengviet', 1, [
    {
      title: 'Âm đầu và vần',
      icon: '🔊',
      description: 'Bé nghe và nhận biết âm đầu, vần rồi ghép âm đầu với vần thành tiếng đơn giản.'
    },
    {
      title: 'Vốn từ quanh bé',
      icon: '🧺',
      description: 'Bé học từ chỉ đồ vật, con vật, màu sắc, người thân và công việc quen thuộc.'
    }
  ]);

  add(0, 'tiengviet', 1, 1, L('Nghe và nhận biết âm đầu', 'Bé nghe kỹ tiếng rồi tìm âm đứng đầu của tiếng đó.', [
    C('Mỗi tiếng thường có âm đầu và vần. Âm đầu là âm đứng trước, vần đứng sau.'),
    E('Ví dụ', 'Tiếng “bà” có âm đầu b, vần a; tiếng “mẹ” có âm đầu m, vần e.'),
    TIP('Bé nói to tiếng rồi kéo dài âm đầu: “bờ…à” để nghe rõ âm đầu.')
  ], [
    MC('Tiếng “bà” có âm đầu là:', ['b', 'a', 'à'], 0, '“bà” bắt đầu bằng âm b.'),
    MC('Tiếng “cá” có âm đầu là:', ['c', 'a', 's'], 0, '“cá” bắt đầu bằng âm c.'),
    MC('Tiếng “mèo” có âm đầu là:', ['m', 'e', 'o'], 0, '“mèo” bắt đầu bằng âm m.'),
    MC('Tiếng nào bắt đầu bằng âm “b”?', ['bò', 'cá', 'mèo'], 0, '“bò” bắt đầu bằng âm b.'),
    MC('Tiếng nào bắt đầu bằng âm “đ”?', ['đèn', 'táo', 'na'], 0, '“đèn” bắt đầu bằng âm đ.'),
    TF('Âm đầu đứng trước vần trong một tiếng.', true, 'Âm đầu đứng trước, vần đứng sau.'),
    MC('Tiếng “táo” có âm đầu là:', ['t', 'a', 'o'], 0, '“táo” bắt đầu bằng âm t.'),
    MC('Tiếng nào có âm đầu “n”?', ['na', 'ba', 'ca'], 0, '“na” bắt đầu bằng âm n.'),
    MC('Tiếng “hoa” có âm đầu là:', ['h', 'o', 'a'], 0, '“hoa” bắt đầu bằng âm h.'),
    MATCH('Nối tiếng với âm đầu.', [['bà', 'b'], ['cá', 'c'], ['na', 'n']], 'bà bắt đầu bằng b, cá bằng c, na bằng n.')
  ]));

  add(0, 'tiengviet', 1, 1, L('Ghép âm đầu với vần', 'Bé ghép âm đầu với vần để tạo thành tiếng rồi đọc liền.', [
    C('Ghép âm đầu với vần sẽ được một tiếng. Bé đọc âm đầu trước, vần sau rồi đọc liền thành tiếng.'),
    E('Ví dụ', 'b + a = ba; m + e = me; t + ô = tô.'),
    TIP('Bé vỗ tay theo từng âm rồi ghép lại: “bờ – a – ba!”.')
  ], [
    MC('Ghép b với a được tiếng:', ['ba', 'ab', 'be'], 0, 'b + a = ba.'),
    MC('Ghép m với e được tiếng:', ['me', 'em', 'ma'], 0, 'm + e = me.'),
    MC('Ghép t với ô được tiếng:', ['tô', 'tơ', 'to'], 0, 't + ô = tô.'),
    MC('Ghép c với a được tiếng:', ['ca', 'ac', 'co'], 0, 'c + a = ca.'),
    TF('Ghép âm đầu với vần được một tiếng.', true, 'Âm đầu ghép vần tạo thành tiếng.'),
    MC('Ghép n với ơ được tiếng:', ['nơ', 'no', 'ne'], 0, 'n + ơ = nơ.'),
    MC('Tiếng “gà” có âm đầu nào ghép với vần “a”?', ['g', 'gh', 'h'], 0, 'g + a = ga, thêm dấu huyền thành gà.'),
    MC('Âm đầu “th” ghép với vần “ơ” được tiếng:', ['thơ', 'tho', 'thu'], 0, 'th + ơ = thơ.'),
    MATCH('Nối phép ghép với tiếng.', [['b + a', 'ba'], ['m + e', 'me'], ['t + ô', 'tô']], 'b + a = ba, m + e = me, t + ô = tô.'),
    ORDER('Sắp xếp thứ tự khi ghép tiếng.', ['Đọc âm đầu', 'Đọc vần', 'Đọc liền tiếng'], 'Bé đọc âm đầu, đọc vần rồi đọc liền thành tiếng.')
  ]));

  add(0, 'tiengviet', 1, 2, L('Từ chỉ đồ vật, con vật, màu sắc', 'Bé mở rộng vốn từ về đồ vật trong nhà, con vật quen thuộc và các màu sắc.', [
    C('Bé học từ chỉ đồ vật trong nhà, con vật quen thuộc và các màu sắc cơ bản.'),
    E('Ví dụ', 'Đồ vật: bàn, ghế, cốc. Con vật: mèo, chó, gà. Màu sắc: đỏ, xanh, vàng.'),
    TIP('Bé chơi trò chỉ đồ vật trong nhà và gọi tên thật to.')
  ], [
    MC('Từ nào chỉ đồ vật?', ['cái ghế', 'con mèo', 'màu đỏ'], 0, '“cái ghế” là đồ vật.'),
    MC('Từ nào chỉ con vật?', ['con gà', 'cái bàn', 'màu xanh'], 0, '“con gà” là con vật.'),
    MC('Từ nào chỉ màu sắc?', ['màu vàng', 'con chó', 'cái cốc'], 0, '“màu vàng” chỉ màu sắc.'),
    MC('Quả cam thường có màu gì?', ['màu cam', 'màu xanh lá', 'màu tím'], 0, 'Quả cam có màu cam.'),
    MC('Lá cây thường có màu gì?', ['màu xanh lá', 'màu đỏ', 'màu vàng'], 0, 'Lá cây thường màu xanh lá.'),
    TF('Con mèo là con vật.', true, 'Mèo là con vật nuôi trong nhà.'),
    MC('Đồ vật nào dùng để ngồi?', ['cái ghế', 'cái cốc', 'cái bút'], 0, 'Cái ghế dùng để ngồi.'),
    MC('Con vật nào kêu “gâu gâu”?', ['con chó', 'con mèo', 'con gà'], 0, 'Chó kêu gâu gâu.'),
    MATCH('Nối sự vật với nhóm của nó.', [['cái bàn', 'đồ vật'], ['con vịt', 'con vật'], ['màu đỏ', 'màu sắc']], 'Bàn là đồ vật, vịt là con vật, đỏ là màu sắc.'),
    ORDER('Sắp xếp theo thứ tự bảng chữ cái.', ['a', 'b', 'c'], 'Bảng chữ cái bắt đầu a, b, c.')
  ]));

  add(0, 'tiengviet', 1, 2, L('Từ chỉ người thân và công việc', 'Bé gọi đúng tên người thân và nói được các công việc quen thuộc trong gia đình.', [
    C('Bé học từ chỉ người thân trong gia đình và các công việc thường làm ở nhà.'),
    E('Ví dụ', 'Người thân: bố, mẹ, ông, bà. Công việc: nấu cơm, quét nhà, tưới cây.'),
    TIP('Bé kể cho bố mẹ nghe hôm nay bé đã giúp được việc gì.')
  ], [
    MC('Từ nào chỉ người thân trong gia đình?', ['bà', 'cái bàn', 'con mèo'], 0, '“bà” là người thân trong gia đình.'),
    MC('Ai là người sinh ra bé?', ['mẹ', 'cô giáo', 'bạn bè'], 0, 'Mẹ là người sinh ra bé.'),
    MC('Từ nào chỉ công việc?', ['quét nhà', 'cái chổi', 'sân nhà'], 0, '“quét nhà” là công việc.'),
    MC('Mẹ nấu cơm ở đâu?', ['trong bếp', 'trong vườn', 'trên bàn học'], 0, 'Mẹ nấu cơm trong bếp.'),
    MC('Bé tưới cây bằng gì?', ['bình tưới', 'cái bút', 'cái ghế'], 0, 'Tưới cây cần bình tưới.'),
    TF('Ông, bà là người thân trong gia đình.', true, 'Ông bà là người thân trong gia đình.'),
    MC('Công việc nào giữ nhà sạch?', ['quét nhà', 'xem ti vi', 'ngủ trưa'], 0, 'Quét nhà giúp nhà sạch.'),
    MC('Từ nào chỉ người?', ['cô giáo', 'cái bảng', 'quyển vở'], 0, '“cô giáo” chỉ người.'),
    MATCH('Nối người với công việc.', [['bác sĩ', 'khám bệnh'], ['cô giáo', 'dạy học'], ['đầu bếp', 'nấu ăn']], 'Bác sĩ khám bệnh, cô giáo dạy học, đầu bếp nấu ăn.'),
    TF('Bé cũng có thể giúp mẹ nhặt rau.', true, 'Nhặt rau là việc nhỏ bé có thể giúp mẹ.')
  ]));

  /* ---------------- Tiếng Việt HK2: Đọc câu, giao tiếp, tập viết ---------------- */
  addTopics(0, 'tiengviet', 2, [
    {
      title: 'Đọc câu và đoạn ngắn',
      icon: '📖',
      description: 'Bé đọc câu ngắn rõ ràng và hiểu nội dung một đoạn văn ngắn qua câu hỏi đơn giản.'
    },
    {
      title: 'Nói lời hay, giao tiếp lịch sự',
      icon: '💬',
      description: 'Bé học chào hỏi, cảm ơn, xin lỗi và tự tin giới thiệu bản thân, gia đình.'
    },
    {
      title: 'Bé tập viết chữ đơn giản',
      icon: '✏️',
      description: 'Bé tô chữ theo mẫu, viết chữ trong ô ly và giữ đúng tư thế ngồi.'
    }
  ]);

  add(0, 'tiengviet', 2, 1, L('Đọc câu ngắn', 'Bé đọc từng từ rồi đọc liền cả câu ngắn, không bỏ tiếng.', [
    C('Câu ngắn thường có người hoặc vật và việc làm. Bé đọc từng từ rồi đọc liền cả câu.'),
    E('Ví dụ', '“Bé Na tưới cây.” là một câu ngắn: có bạn Na và việc tưới cây.'),
    TIP('Bé chỉ tay vào từng từ khi đọc để không bỏ sót tiếng.')
  ], [
    MC('Câu nào đầy đủ ý nhất?', ['Bé Na tưới cây.', 'Tưới cây.', 'Bé Na.'], 0, 'Câu đủ ý cần có người làm và việc làm.'),
    MC('Trong câu “Bạn Bin đọc sách.”, ai đang đọc sách?', ['Bạn Bin', 'cuốn sách', 'cái bàn'], 0, 'Bạn Bin là người đọc sách.'),
    MC('Trong câu “Con mèo nằm trên ghế.”, con mèo ở đâu?', ['trên ghế', 'dưới đất', 'trong bát'], 0, 'Con mèo nằm trên ghế.'),
    MC('Câu nào kể về con vật?', ['Con gà kêu cục ta cục tác.', 'Bé ăn cơm.', 'Mẹ nấu canh.'], 0, 'Câu đầu nói về con gà.'),
    TF('Câu thường bắt đầu bằng chữ in hoa và kết thúc bằng dấu chấm.', true, 'Câu kể bắt đầu chữ hoa, kết thúc dấu chấm.'),
    MC('Cuối câu kể thường có dấu gì?', ['dấu chấm', 'dấu phẩy', 'dấu chấm hỏi'], 0, 'Câu kể kết thúc bằng dấu chấm.'),
    MC('Câu “Hôm nay trời đẹp.” nói về điều gì?', ['thời tiết', 'bạn bè', 'đồ chơi'], 0, 'Câu này nói về thời tiết.'),
    MC('Bé nên đọc câu thế nào?', ['rõ ràng, đủ tiếng', 'thật nhanh', 'bỏ bớt tiếng'], 0, 'Đọc rõ ràng, đủ tiếng giúp hiểu bài.'),
    MATCH('Nối câu với việc làm.', [['Bé Na tưới cây.', 'tưới cây'], ['Bạn Bin đọc sách.', 'đọc sách'], ['Mẹ nấu canh.', 'nấu canh']], 'Mỗi câu kể một việc làm khác nhau.'),
    ORDER('Sắp xếp các từ thành câu đúng.', ['Bé', 'rửa', 'tay'], 'Câu đúng là “Bé rửa tay”.')
  ]));

  add(0, 'tiengviet', 2, 1, L('Hiểu nội dung đoạn ngắn', 'Bé nghe hoặc đọc đoạn ngắn rồi trả lời câu hỏi về nội dung.', [
    C('Sáng nay, bé Bi ra vườn. Bé thấy cây hoa hồng đã nở. Bé tưới nước cho cây rồi mỉm cười.'),
    E('Ví dụ', 'Đoạn văn kể về bé Bi ra vườn ngắm hoa hồng và tưới nước cho cây.'),
    TIP('Bé đọc đoạn văn hai lần: lần đầu đọc trơn, lần sau đọc chậm để hiểu.')
  ], [
    MC('Sáng nay bé Bi ra đâu?', ['ra vườn', 'ra chợ', 'ra trường'], 0, 'Đoạn văn kể bé Bi ra vườn.'),
    MC('Bé Bi thấy cây gì đã nở hoa?', ['cây hoa hồng', 'cây chuối', 'cây xoài'], 0, 'Bé thấy cây hoa hồng đã nở.'),
    MC('Bé Bi làm gì cho cây?', ['tưới nước', 'bẻ cành', 'nhổ cây'], 0, 'Bé tưới nước cho cây.'),
    TF('Bé Bi vui vẻ sau khi tưới cây.', true, 'Bé mỉm cười sau khi tưới cây.'),
    MC('Đoạn văn trên kể về ai?', ['bé Bi', 'bé Na', 'bạn Bin'], 0, 'Đoạn văn kể về bé Bi.'),
    MC('Việc bé Bi làm có ích gì?', ['giúp cây tươi tốt', 'làm cây khô', 'làm hoa rụng'], 0, 'Tưới nước giúp cây tươi tốt.'),
    MC('Buổi nào bé Bi ra vườn?', ['buổi sáng', 'buổi tối', 'buổi đêm'], 0, 'Đoạn văn mở đầu bằng “Sáng nay”.'),
    MC('Bé Bi tưới cây bằng gì?', ['nước', 'sữa', 'cát'], 0, 'Tưới cây thì dùng nước.'),
    TF('Cây hoa hồng trong đoạn văn đã nở hoa.', true, 'Đoạn văn nói cây hoa hồng đã nở.'),
    ORDER('Sắp xếp đúng việc bé Bi đã làm.', ['Ra vườn', 'Ngắm hoa hồng nở', 'Tưới nước cho cây'], 'Bé ra vườn, thấy hoa nở rồi tưới nước cho cây.')
  ]));

  add(0, 'tiengviet', 2, 2, L('Chào hỏi, cảm ơn, xin lỗi', 'Bé biết nói lời chào, cảm ơn và xin lỗi đúng lúc.', [
    C('Bé chào người lớn khi gặp; nói cảm ơn khi được giúp; nói xin lỗi khi làm sai.'),
    E('Ví dụ', '“Con chào ông ạ!”, “Con cảm ơn cô!”, “Con xin lỗi mẹ!”.'),
    TIP('Bé nói lời hay với giọng nhẹ nhàng và nhìn vào người mình đang nói.')
  ], [
    MC('Khi gặp ông bà, bé nên nói gì?', ['Con chào ông bà ạ!', 'Im lặng', 'Con không biết'], 0, 'Gặp ông bà bé nên chào.'),
    MC('Khi được bạn cho mượn bút, bé nói gì?', ['Cảm ơn bạn!', 'Không cần đâu', 'Đưa đây'], 0, 'Được giúp thì nói cảm ơn.'),
    MC('Khi làm vỡ cốc, bé nên nói gì?', ['Con xin lỗi mẹ!', 'Không phải con', 'Mẹ dọn đi'], 0, 'Làm sai thì nói xin lỗi.'),
    MC('Khi muốn nhờ người khác giúp, bé nói thế nào?', ['Bạn giúp mình với, mình cảm ơn!', 'Đưa đây nhanh lên', 'Mặc kệ mình'], 0, 'Nhờ giúp nên nói lịch sự.'),
    TF('Nói cảm ơn thể hiện bé lịch sự.', true, 'Cảm ơn là lời nói lịch sự.'),
    MC('Khi ra về, bé nên nói gì?', ['Con chào cô ạ!', 'Con đi đây', 'Không nói gì'], 0, 'Ra về bé chào cô.'),
    MC('Khi thấy bạn bị ngã, bé nên làm gì?', ['Đỡ bạn dậy và hỏi thăm', 'Cười bạn', 'Bỏ đi'], 0, 'Bé nên giúp và hỏi thăm bạn.'),
    TF('Xin lỗi khi làm sai là việc nên làm.', true, 'Xin lỗi giúp bé sửa lỗi.'),
    MC('Câu nào là lời cảm ơn?', ['Con cảm ơn cô ạ!', 'Con chào cô ạ!', 'Con xin lỗi cô ạ!'], 0, '“Cảm ơn” là lời cảm ơn.'),
    MATCH('Nối tình huống với lời nói phù hợp.', [['Gặp thầy cô', 'Con chào thầy cô ạ!'], ['Được tặng quà', 'Con cảm ơn ạ!'], ['Làm bạn buồn', 'Mình xin lỗi bạn!']], 'Mỗi tình huống có lời nói phù hợp riêng.')
  ]));

  add(0, 'tiengviet', 2, 2, L('Giới thiệu bản thân và gia đình', 'Bé tự tin nói tên, tuổi, sở thích và kể về gia đình bằng câu ngắn.', [
    C('Bé giới thiệu tên, tuổi, sở thích và các thành viên trong gia đình bằng câu ngắn.'),
    E('Ví dụ', '“Mình tên là Na, mình 5 tuổi. Mình thích vẽ. Gia đình mình có bố, mẹ và em Bin.”'),
    TIP('Bé tập nói trước gương để giới thiệu rõ ràng và tự tin hơn.')
  ], [
    MC('Khi giới thiệu, bé nên nói gì đầu tiên?', ['Tên của mình', 'Số nhà', 'Mật khẩu'], 0, 'Giới thiệu tên trước là tự nhiên nhất.'),
    MC('Câu nào giới thiệu đúng?', ['Mình tên là Na.', 'Mình ăn cơm.', 'Mình đi ngủ.'], 0, 'Câu đầu giới thiệu tên.'),
    MC('Để nói tuổi, bé nói thế nào?', ['Mình 5 tuổi.', 'Mình 5 cái bút.', 'Mình 5 giờ.'], 0, 'Nói tuổi dùng “tuổi”.'),
    MC('Câu nào nói về sở thích?', ['Mình thích vẽ.', 'Mình đang đi.', 'Mình có bút.'], 0, '“Thích vẽ” là sở thích.'),
    TF('Gia đình có thể có ông, bà, bố, mẹ và anh chị em.', true, 'Gia đình có nhiều thành viên khác nhau.'),
    MC('Bé giới thiệu em trai thế nào?', ['Em trai mình tên Bin', 'Cái bàn của mình', 'Con mèo của mình'], 0, 'Giới thiệu em trai bằng tên của em.'),
    MC('Khi bạn hỏi tên, bé trả lời lịch sự thế nào?', ['Mình tên là Na, còn bạn?', 'Không nói', 'Hỏi làm gì?'], 0, 'Trả lời tên và hỏi lại là lịch sự.'),
    TF('Nói rõ tên và tuổi giúp bạn bè biết về bé.', true, 'Giới thiệu tên, tuổi giúp bạn hiểu bé hơn.'),
    MC('Câu nào kể về gia đình?', ['Gia đình mình có bốn người.', 'Mình thích ăn táo.', 'Hôm nay trời mưa.'], 0, 'Câu đầu nói về gia đình.'),
    ORDER('Sắp xếp các câu khi giới thiệu.', ['Mình tên là Na.', 'Mình 5 tuổi.', 'Mình thích vẽ.'], 'Giới thiệu tên, tuổi rồi sở thích.')
  ]));

  add(0, 'tiengviet', 2, 3, L('Tô chữ theo mẫu', 'Bé tô chữ đúng hướng, đều tay và giữ đúng tư thế ngồi.', [
    C('Bé tô theo mẫu chữ a, o, e và các nét đã học. Tô từ trên xuống dưới, từ trái sang phải, đều tay.'),
    E('Ví dụ', 'Tô chữ o là nét cong tròn khép kín; tô chữ a gồm nét cong và nét móc.'),
    TIP('Bé ngồi thẳng lưng, cầm bút bằng ba ngón và tô chậm để nét đẹp.')
  ], [
    MC('Khi tô chữ, bé tô theo hướng nào?', ['Từ trái sang phải', 'Từ phải sang trái', 'Tùy thích'], 0, 'Bé tô từ trái sang phải.'),
    MC('Chữ “o” được tô bằng nét gì?', ['nét cong tròn', 'nét ngang', 'nét sổ'], 0, 'Chữ o là nét cong tròn khép kín.'),
    MC('Bé nên tô thế nào?', ['đều tay, chậm rãi', 'thật nhanh', 'thật mạnh'], 0, 'Tô đều tay và chậm rãi sẽ đẹp.'),
    TF('Tô chữ giúp bé quen tay trước khi viết.', true, 'Tô chữ rèn tay để viết tốt hơn.'),
    MC('Khi tô, bé cầm bút bằng mấy ngón?', ['ba ngón', 'một ngón', 'cả bàn tay'], 0, 'Cầm bút bằng ba ngón là đúng.'),
    MC('Bé nên ngồi thế nào khi tô chữ?', ['thẳng lưng', 'cúi sát vở', 'nằm ra bàn'], 0, 'Ngồi thẳng lưng để không mỏi và chữ đẹp.'),
    MC('Tô ra ngoài nét mẫu nhiều thì bé nên làm gì?', ['Tô lại cẩn thận hơn', 'Vứt vở đi', 'Tô nhanh hơn'], 0, 'Bé tô lại chậm và cẩn thận hơn.'),
    TF('Tô chữ từ trái sang phải là đúng.', true, 'Hướng tô đúng là từ trái sang phải.'),
    MC('Chữ nào có nét cong tròn?', ['o', 'l', 't'], 0, 'Chữ o có nét cong tròn.'),
    ORDER('Sắp xếp đúng thứ tự khi tập tô.', ['Ngồi ngay ngắn', 'Cầm bút đúng cách', 'Tô theo nét mẫu'], 'Bé ngồi đúng, cầm bút đúng rồi mới tô.')
  ]));

  add(0, 'tiengviet', 2, 3, L('Viết chữ trong ô ly', 'Bé viết chữ đúng độ cao, đúng ô ly và giữ khoảng cách đều giữa các chữ.', [
    C('Bé viết chữ vào ô ly theo mẫu: chữ thấp như a, o, e cao 1 ô; chữ cao như l, h, b cao hơn. Bé giữ khoảng cách đều giữa các chữ.'),
    E('Ví dụ', 'Chữ “o” nằm gọn trong một ô ly; chữ “l” cao 2 ô ly.'),
    TIP('Bé đặt vở ngay ngắn, viết chậm từng chữ và nhìn mẫu trước khi viết.')
  ], [
    MC('Chữ “o” cao khoảng mấy ô ly?', ['1 ô', '2 ô', '3 ô'], 0, 'Chữ o cao 1 ô ly.'),
    MC('Chữ nào cao hơn chữ o?', ['l', 'a', 'e'], 0, 'Chữ l cao 2 ô ly, cao hơn chữ o.'),
    MC('Bé viết chữ vào đâu?', ['ô ly', 'trang bìa', 'mép vở'], 0, 'Bé viết vào ô ly trong vở.'),
    TF('Viết đúng ô ly giúp chữ đẹp và thẳng hàng.', true, 'Đúng ô ly thì chữ đẹp, thẳng hàng.'),
    MC('Khoảng cách giữa các chữ nên thế nào?', ['đều nhau', 'chữ sát nhau', 'cách xa tùy ý'], 0, 'Khoảng cách đều giúp chữ gọn gàng.'),
    MC('Chữ nào thấp, nằm trong 1 ô ly?', ['a', 'b', 'h'], 0, 'Chữ a cao 1 ô ly.'),
    MC('Bé viết từ đâu sang đâu?', ['từ trái sang phải', 'từ phải sang trái', 'từ dưới lên'], 0, 'Bé viết từ trái sang phải.'),
    TF('Viết nhanh mà không đúng ô ly vẫn đẹp.', false, 'Viết sai ô ly thì chữ sẽ lệch và không đẹp.'),
    MC('Trước khi viết, bé cần làm gì?', ['Ngồi đúng tư thế, cầm bút đúng', 'Chạy nhảy', 'Xem ti vi'], 0, 'Tư thế và cách cầm bút đúng giúp viết đẹp.'),
    MATCH('Nối chữ với độ cao.', [['o', 'cao 1 ô'], ['l', 'cao 2 ô'], ['y', 'xuống dưới 1 ô']], 'o cao 1 ô, l cao 2 ô, y có nét kéo xuống dưới.')
  ]));
})();
