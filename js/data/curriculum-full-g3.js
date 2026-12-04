/* Bổ sung đủ 20 câu cho các chủ đề lớp 3 */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addLesson;
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  add(3, 'toan', 1, 0, L('Luyện tập thêm: Số đến 100 000', 'Đọc, viết, so sánh và làm tròn số.', [
    C('Bé ôn hàng nghìn, hàng chục nghìn và cách so sánh số có năm chữ số.'),
    E('Ví dụ', '45 207 gồm 4 chục nghìn, 5 nghìn, 2 trăm, 0 chục, 7 đơn vị.')
  ], [
    MC('Số 45 207 gồm mấy chục nghìn?', ['4', '5', '2'], 0, 'Chữ số hàng chục nghìn là 4.'),
    FILL('Số “ba mươi hai nghìn bốn trăm linh năm” viết là __.', '32405', 'Ba mươi hai nghìn bốn trăm linh năm là 32 405.'),
    TF('Số 99 999 là số lớn nhất có năm chữ số.', true, 'Không có số có năm chữ số nào lớn hơn 99 999.'),
    MC('Số liền sau của 19 999 là:', ['20 000', '19 998', '21 000'], 0, 'Thêm 1 vào 19 999 được 20 000.'),
    MC('Số liền trước của 50 000 là:', ['49 999', '50 001', '49 000'], 0, 'Bớt 1 từ 50 000 được 49 999.'),
    MC('Số lớn nhất trong 72 305, 73 205, 72 503 là:', ['73 205', '72 305', '72 503'], 0, 'So sánh hàng nghìn: 73 205 lớn nhất.'),
    MC('Số 58 000 gồm:', ['58 nghìn', '5 nghìn 8 trăm', '580 nghìn'], 0, '58 000 = 58 nghìn.'),
    FILL('Làm tròn 47 600 đến hàng nghìn được __.', '48000', 'Hàng trăm là 6 nên làm tròn lên 48 000.'),
    ORDER('Sắp xếp các số từ bé đến lớn.', ['9 999', '10 001', '19 000', '90 000'], 'Thứ tự đúng là 9 999, 10 001, 19 000, 90 000.'),
    MATCH('Nối số với cách đọc.', [['12 345', 'mười hai nghìn ba trăm bốn mươi lăm'], ['20 500', 'hai mươi nghìn năm trăm'], ['70 070', 'bảy mươi nghìn không trăm bảy mươi']], 'Đọc số lần lượt theo từng hàng.'),
    TF('10 000 lớn hơn 9 999.', true, '10 000 có năm chữ số nên lớn hơn 9 999.'),
    MC('Số chẵn lớn nhất bé hơn 20 000 là:', ['19 998', '19 999', '20 000'], 0, '19 998 là số chẵn lớn nhất dưới 20 000.')
  ]));

  add(3, 'toan', 1, 1, L('Luyện tập thêm: Nhân, chia ngoài bảng', 'Nhân số có nhiều chữ số với số có một chữ số.', [
    C('Bé đặt tính và thực hiện nhân từ phải sang trái, chia từ trái sang phải.'),
    E('Ví dụ', '213 × 3 = 639; 84 : 4 = 21.')
  ], [
    FILL('213 × 3 = __.', '639', '3 × 3 = 9; 1 × 3 = 3; 2 × 3 = 6.'),
    FILL('84 : 4 = __.', '21', '8 : 4 = 2; 4 : 4 = 1.'),
    MC('124 × 2 = ?', ['248', '228', '268'], 0, '124 × 2 = 248.'),
    MC('96 : 3 = ?', ['32', '33', '23'], 0, '9 : 3 = 3; 6 : 3 = 2.'),
    TF('305 × 4 = 1 220.', true, '300 × 4 = 1 200; 5 × 4 = 20; tổng 1 220.'),
    MC('216 × 4 = ?', ['864', '824', '884'], 0, '216 × 4 = 864.'),
    MC('505 : 5 = ?', ['101', '110', '11'], 0, '5 : 5 = 1; 0 : 5 = 0; 5 : 5 = 1.'),
    MATCH('Nối phép tính với kết quả.', [['132 × 3', '396'], ['248 : 4', '62'], ['105 × 6', '630']], '132 × 3 = 396; 248 : 4 = 62; 105 × 6 = 630.')
  ]));

  add(3, 'toan', 2, 0, L('Luyện tập thêm: Hình học và đo lường', 'Góc vuông, chu vi, diện tích hình chữ nhật.', [
    C('Bé tính chu vi, diện tích hình chữ nhật và hình vuông; đổi đơn vị đo.'),
    E('Ví dụ', 'Hình chữ nhật dài 6 cm, rộng 4 cm có chu vi (6 + 4) × 2 = 20 cm.')
  ], [
    MC('Hình chữ nhật có mấy góc vuông?', ['4', '2', '3'], 0, 'Hình chữ nhật có 4 góc vuông.'),
    MC('Hình vuông có mấy cạnh bằng nhau?', ['4', '2', '3'], 0, 'Hình vuông có 4 cạnh bằng nhau.'),
    FILL('Hình chữ nhật dài 6 cm, rộng 4 cm có chu vi __ cm.', '20', '(6 + 4) × 2 = 20 cm.'),
    FILL('Hình vuông cạnh 5 cm có chu vi __ cm.', '20', '5 × 4 = 20 cm.'),
    MC('Diện tích hình chữ nhật dài 6 cm, rộng 4 cm là:', ['24 cm²', '20 cm²', '10 cm²'], 0, '6 × 4 = 24 cm².'),
    MC('1 m = ? cm', ['100 cm', '10 cm', '1 000 cm'], 0, '1 m = 100 cm.'),
    TF('1 km = 1 000 m.', true, '1 ki-lô-mét bằng 1 000 mét.'),
    MC('Đồng hồ chỉ 3 giờ 15 phút khi kim dài chỉ số:', ['3', '6', '12'], 0, '15 phút ứng với số 3 trên mặt đồng hồ.'),
    FILL('1 kg = __ g.', '1000', '1 kg = 1 000 g.'),
    MATCH('Nối hình với đặc điểm.', [['hình vuông', '4 cạnh bằng nhau'], ['hình chữ nhật', '2 cặp cạnh bằng nhau'], ['hình tam giác', '3 cạnh']], 'Mỗi hình có đặc điểm đã nêu.'),
    MC('Chu vi hình tam giác có ba cạnh 4 cm, 5 cm, 6 cm là:', ['15 cm', '14 cm', '16 cm'], 0, '4 + 5 + 6 = 15 cm.'),
    MC('Diện tích hình vuông cạnh 7 cm là:', ['49 cm²', '28 cm²', '14 cm²'], 0, '7 × 7 = 49 cm².')
  ]));

  add(3, 'toan', 2, 1, L('Luyện tập thêm: Bài toán và tiền Việt Nam', 'Giải toán gấp, giảm và tính tiền.', [
    C('Bé đọc đề, xác định phép tính và trình bày lời giải.'),
    E('Ví dụ', 'Có 24 cái kẹo chia đều 4 bạn, mỗi bạn 24 : 4 = 6 cái.')
  ], [
    MC('Một hộp có 8 bút. 6 hộp có:', ['48 bút', '42 bút', '54 bút'], 0, '8 × 6 = 48 bút.'),
    MC('Có 35 quả cam chia đều 5 rổ. Mỗi rổ có:', ['7 quả', '6 quả', '8 quả'], 0, '35 : 5 = 7 quả.'),
    FILL('Mua 3 quyển vở, mỗi quyển 7 000 đồng. Tổng cộng __ đồng.', '21000', '7 000 × 3 = 21 000 đồng.'),
    MC('Đưa 50 000 đồng mua món 32 000 đồng. Tiền thừa:', ['18 000 đồng', '22 000 đồng', '12 000 đồng'], 0, '50 000 − 32 000 = 18 000 đồng.'),
    TF('Giảm 40 đi 5 lần được 8.', true, '40 : 5 = 8.'),
    MC('Gấp 7 lên 6 lần được:', ['42', '13', '36'], 0, '7 × 6 = 42.'),
    MC('Một bao gạo 25 kg, 4 bao nặng:', ['100 kg', '75 kg', '90 kg'], 0, '25 × 4 = 100 kg.'),
    FILL('Có 48 học sinh xếp đều 4 hàng. Mỗi hàng có __ học sinh.', '12', '48 : 4 = 12 học sinh.'),
    MATCH('Nối bài toán với phép tính.', [['gấp 8 lên 3 lần', '8 × 3'], ['giảm 27 đi 9 lần', '27 : 9'], ['24 chia đều 3 phần', '24 : 3']], 'Gấp thì nhân, giảm và chia đều thì chia.'),
    MC('Mua 5 gói kẹo, mỗi gói 12 000 đồng. Phải trả:', ['60 000 đồng', '50 000 đồng', '17 000 đồng'], 0, '12 000 × 5 = 60 000 đồng.'),
    ORDER('Sắp xếp các bước giải toán.', ['Đọc đề', 'Tìm phép tính', 'Tính kết quả', 'Viết đáp số'], 'Thứ tự giải toán thông thường.'),
    MC('Một hình chữ nhật dài 9 cm, rộng 5 cm có chu vi:', ['28 cm', '45 cm', '14 cm'], 0, '(9 + 5) × 2 = 28 cm.')
  ]));

  add(3, 'tiengviet', 1, 0, L('Luyện tập thêm: Từ ngữ và biện pháp tu từ', 'So sánh, nhân hóa, từ chỉ hoạt động.', [
    C('Bé nhận biết hình ảnh so sánh, nhân hóa trong câu văn.'),
    E('Ví dụ', 'Ông mặt trời thức dậy → nhân hóa mặt trời như con người.')
  ], [
    MC('Câu nào có hình ảnh so sánh?', ['Trăng tròn như cái đĩa.', 'Trăng rất sáng.', 'Trăng mọc đằng đông.'], 0, 'Có từ “như” để so sánh.'),
    MC('Câu nào có nhân hóa?', ['Chị gió chăm chỉ quét lá.', 'Gió thổi rất mạnh.', 'Lá rụng đầy sân.'], 0, 'Gọi gió là “chị” và tả như người là nhân hóa.'),
    FILL('Trong câu “Mặt trời đỏ như quả cầu lửa”, mặt trời được so sánh với __.', 'quả cầu lửa', 'Từ “như” nối mặt trời với quả cầu lửa.'),
    TF('“Bác nông dân” là cách gọi thể hiện sự kính trọng.', true, 'Từ “bác” thể hiện thái độ kính trọng.'),
    MATCH('Nối sự vật với từ nhân hóa phù hợp.', [['mặt trời', 'ông'], ['trăng', 'chị'], ['gió', 'anh']], 'Cách gọi nhân hóa thường dùng ông, chị, anh.'),
    MC('Từ nào chỉ hoạt động?', ['quét', 'sân', 'sạch'], 0, 'Quét là hoạt động.'),
    MC('Câu “Đám mây trắng như bông” so sánh đám mây với:', ['bông', 'trắng', 'trời'], 0, 'Đám mây được so sánh với bông.'),
    FILL('Điền từ so sánh vào câu: “Mắt mèo sáng __ sao.”', 'như', 'Dùng từ “như” để so sánh.'),
    ORDER('Sắp xếp các từ thành câu có nhân hóa.', ['Anh', 'gà trống', 'gáy', 'vang'], 'Câu: Anh gà trống gáy vang.'),
    MC('Biện pháp nhân hóa giúp câu văn:', ['sinh động, gần gũi', 'dài hơn', 'khó hiểu hơn'], 0, 'Nhân hóa làm sự vật trở nên sinh động.'),
    TF('“Cây bàng khóc” là hình ảnh nhân hóa.', true, 'Cây không biết khóc, tả như người là nhân hóa.'),
    MC('Từ nào không phải từ chỉ đặc điểm?', ['chạy', 'xanh', 'cao'], 0, 'Chạy là hoạt động, không phải đặc điểm.')
  ]));

  const P4 = 'Mùa xuân đến, cây bàng trước sân trường bỗng bừng tỉnh. Những mầm lá non mơn mởn nhú ra như những bàn tay nhỏ vẫy chào. Chim chóc kéo về ríu rít. Giờ ra chơi, các bạn chạy ùa ra sân, đứng dưới gốc bàng hít thở không khí trong lành. Ai cũng thích ngắm cây bàng đổi lá mỗi độ xuân về.';
  add(3, 'tiengviet', 1, 1, L('Luyện đọc: Cây bàng mùa xuân', 'Đọc hiểu và tìm hình ảnh nhân hóa.', [
    PASSAGE(P4),
    TIP('Bé chú ý các từ tả cây bàng như con người.')
  ], [
    MC('Cây bàng được tả vào mùa nào?', ['Mùa xuân', 'Mùa hè', 'Mùa đông'], 0, 'Đoạn văn mở đầu bằng “Mùa xuân đến”.', { passage: P4 }),
    MC('Lá non được so sánh với gì?', ['Bàn tay nhỏ vẫy chào', 'Cái đĩa', 'Quả cầu'], 0, 'Lá non như những bàn tay nhỏ vẫy chào.', { passage: P4 }),
    MC('Cây bàng ở đâu?', ['Trước sân trường', 'Trong vườn nhà', 'Bên bờ sông'], 0, 'Đoạn văn nói cây bàng trước sân trường.', { passage: P4 }),
    TF('Chim chóc kéo về ríu rít.', true, 'Đoạn văn có câu: Chim chóc kéo về ríu rít.', { passage: P4 }),
    TF('Cây bàng “bừng tỉnh” là hình ảnh so sánh.', false, 'Đó là hình ảnh nhân hóa vì tả cây như người thức giấc.', { passage: P4 }),
    MC('Các bạn làm gì dưới gốc bàng?', ['Hít thở không khí trong lành', 'Học bài', 'Tưới cây'], 0, 'Các bạn đứng dưới gốc bàng hít thở không khí trong lành.', { passage: P4 }),
    FILL('Cây bàng “bỗng __” khi mùa xuân đến.', 'bừng tỉnh', 'Đoạn văn dùng hình ảnh nhân hóa “bừng tỉnh”.'),
    FILL('Ai cũng thích ngắm cây bàng __ mỗi độ xuân về.', 'đổi lá', 'Các bạn thích ngắm cây bàng đổi lá.'),
    ORDER('Sắp xếp theo thứ tự trong đoạn văn.', ['Mùa xuân đến', 'Lá non nhú ra', 'Chim chóc kéo về', 'Các bạn ra sân ngắm cây'], 'Các sự việc diễn ra theo thứ tự này trong bài.'),
    MC('Đoạn văn nói về:', ['Cây bàng mùa xuân', 'Sân trường', 'Mùa đông'], 0, 'Cả đoạn văn tả cây bàng mùa xuân.', { passage: P4 }),
    MC('Từ “mơn mởn” tả lá non:', ['mềm mại, đầy sức sống', 'khô héo', 'vàng úa'], 0, 'Mơn mởn là mềm mại, tươi non.'),
    MC('Từ nào trong bài là từ chỉ hoạt động?', ['vẫy', 'non', 'trong lành'], 0, 'Vẫy là hoạt động.')
  ]));

  add(3, 'tiengviet', 2, 0, L('Luyện tập thêm: Câu và dấu câu', 'Câu khiến, câu cảm, dấu hai chấm.', [
    C('Bé phân biệt câu kể, câu hỏi, câu khiến, câu cảm và dùng dấu câu đúng.'),
    E('Ví dụ', 'Con hãy đóng cửa lại! → câu khiến.')
  ], [
    MC('Câu nào là câu khiến?', ['Con hãy đóng cửa lại!', 'Cửa đã đóng rồi.', 'Ai đóng cửa vậy?'], 0, 'Câu khiến dùng để yêu cầu, đề nghị.'),
    MC('Câu nào là câu cảm?', ['Ôi, bông hoa đẹp quá!', 'Bông hoa màu đỏ.', 'Bông hoa ở đâu?'], 0, 'Câu cảm bộc lộ cảm xúc.'),
    MC('Câu hỏi kết thúc bằng dấu:', ['chấm hỏi', 'chấm', 'phẩy'], 0, 'Câu hỏi dùng dấu chấm hỏi.'),
    TF('Dấu hai chấm dùng để báo hiệu lời nói tiếp theo.', true, 'Dấu hai chấm thường báo hiệu phần giải thích hoặc lời nói.'),
    MC('Dấu câu thích hợp: “Mẹ bảo em__ Con đi học nhé!”', [':', '.', '?'], 0, 'Dấu hai chấm báo hiệu lời mẹ nói.'),
    FILL('Điền dấu câu vào cuối câu hỏi: “Bạn tên là gì__”', '?', 'Câu hỏi kết thúc bằng dấu chấm hỏi.'),
    MATCH('Nối câu với kiểu câu.', [['Em học bài.', 'câu kể'], ['Bạn có khỏe không?', 'câu hỏi'], ['Hãy giữ trật tự!', 'câu khiến']], 'Mỗi câu thuộc kiểu đã nêu.'),
    MC('Cuối câu “Chao ôi, cảnh đẹp quá” nên dùng dấu:', ['chấm than', 'chấm hỏi', 'phẩy'], 0, 'Đây là câu cảm nên dùng dấu chấm than.'),
    TF('Câu kể dùng để kể, tả hoặc giới thiệu sự vật.', true, 'Đó là chức năng của câu kể.'),
    ORDER('Sắp xếp các từ thành câu khiến.', ['Các', 'em', 'hãy', 'giữ', 'trật tự'], 'Câu: Các em hãy giữ trật tự.'),
    MC('Câu nào dùng dấu câu đúng?', ['Em thích học Toán.', 'Em thích học Toán?', 'Em thích học Toán!'], 0, 'Câu kể kết thúc bằng dấu chấm.'),
    MC('“Hãy” thường xuất hiện trong câu:', ['khiến', 'kể', 'hỏi'], 0, 'Từ “hãy” thường dùng trong câu khiến.')
  ]));

  const P5 = 'Trong vườn nhà bà có một cây ổi. Cây không cao lắm nhưng tán lá xum xuê. Mùa hè, từng chùm ổi chín thơm lừng. Bà thường hái ổi cho em. Em thích nhất là được ngồi dưới gốc cây, vừa ăn ổi vừa nghe bà kể chuyện. Cây ổi như người bạn thân thiết của hai bà cháu.';
  add(3, 'tiengviet', 2, 1, L('Luyện đọc: Cây ổi của bà', 'Đọc hiểu và cảm nhận đoạn văn.', [
    PASSAGE(P5),
    TIP('Bé đọc chậm, cảm nhận tình cảm của hai bà cháu.')
  ], [
    MC('Trong vườn nhà bà có cây gì?', ['Cây ổi', 'Cây bàng', 'Cây cam'], 0, 'Đoạn văn mở đầu: Trong vườn nhà bà có một cây ổi.', { passage: P5 }),
    MC('Cây ổi có tán lá thế nào?', ['Xum xuê', 'Thưa thớt', 'Khô héo'], 0, 'Cây có tán lá xum xuê.', { passage: P5 }),
    MC('Mùa nào ổi chín thơm lừng?', ['Mùa hè', 'Mùa đông', 'Mùa thu'], 0, 'Mùa hè, từng chùm ổi chín thơm lừng.', { passage: P5 }),
    MC('Bà thường làm gì cho em?', ['Hái ổi', 'Nấu cơm', 'Dạy học'], 0, 'Bà thường hái ổi cho em.', { passage: P5 }),
    TF('Cây ổi rất cao.', false, 'Đoạn văn nói cây không cao lắm.', { passage: P5 }),
    TF('Em thích ngồi dưới gốc cây nghe bà kể chuyện.', true, 'Em thích được ngồi dưới gốc cây vừa ăn ổi vừa nghe bà kể chuyện.', { passage: P5 }),
    MC('Cây ổi được so sánh với gì?', ['Người bạn thân thiết', 'Cái ô', 'Ngôi nhà'], 0, 'Cây ổi như người bạn thân thiết của hai bà cháu.', { passage: P5 }),
    FILL('Mùa hè, từng chùm ổi chín __ lừng.', 'thơm', 'Ổi chín thơm lừng.'),
    FILL('Cây ổi như __ thân thiết của hai bà cháu.', 'người bạn', 'Câu cuối so sánh cây ổi với người bạn thân thiết.'),
    ORDER('Sắp xếp theo thứ tự trong đoạn văn.', ['Cây ổi trong vườn', 'Ổi chín mùa hè', 'Bà hái ổi cho em', 'Hai bà cháu bên gốc cây'], 'Các ý xuất hiện theo thứ tự này.'),
    MC('Tình cảm của em với cây ổi là:', ['yêu quý, thân thiết', 'sợ hãi', 'khó chịu'], 0, 'Em yêu quý cây ổi như người bạn.'),
    TF('Bà và em rất gần gũi, yêu thương nhau.', true, 'Chi tiết bà hái ổi, kể chuyện cho thấy tình cảm ấy.', { passage: P5 })
  ]));
})();
