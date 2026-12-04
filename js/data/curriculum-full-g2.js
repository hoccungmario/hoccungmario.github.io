/* Bổ sung đủ 20 câu cho các chủ đề lớp 2 */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addLesson;
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  add(2, 'toan', 1, 0, L('Luyện tập thêm: Số và phép tính', 'Cộng trừ có nhớ trong phạm vi 100.', [
    C('Bé đặt tính thẳng cột, cộng trừ từ phải sang trái, nhớ khi hàng đơn vị vượt 10.'),
    E('Ví dụ', '38 + 25 = 63 vì 8 + 5 = 13, viết 3 nhớ 1; 3 + 2 + 1 = 6.')
  ], [
    FILL('38 + 25 = __.', '63', '8 + 5 = 13 viết 3 nhớ 1; 3 + 2 + 1 = 6.'),
    FILL('72 − 38 = __.', '34', '12 − 8 = 4; 6 − 3 = 3.'),
    MC('47 + 36 = ?', ['83', '73', '93'], 0, '7 + 6 = 13 nhớ 1; 4 + 3 + 1 = 8.'),
    MC('90 − 45 = ?', ['45', '55', '35'], 0, '90 − 45 = 45.'),
    TF('56 + 28 = 84.', true, '6 + 8 = 14 nhớ 1; 5 + 2 + 1 = 8.'),
    MC('Số lớn nhất có hai chữ số là:', ['99', '98', '100'], 0, '99 là số lớn nhất có hai chữ số.'),
    FILL('Số liền sau của 89 là __.', '90', 'Thêm 1 vào 89 được 90.'),
    MC('Tổng của 35 và 47 là:', ['82', '72', '92'], 0, '35 + 47 = 82.'),
    MC('Hiệu của 81 và 26 là:', ['55', '65', '45'], 0, '81 − 26 = 55.'),
    ORDER('Sắp xếp các số từ lớn đến bé.', ['95', '78', '64', '59'], 'Thứ tự đúng là 95, 78, 64, 59.'),
    MATCH('Nối phép tính với kết quả.', [['29 + 14', '43'], ['63 − 27', '36'], ['48 + 48', '96']], '29 + 14 = 43; 63 − 27 = 36; 48 + 48 = 96.'),
    MC('Bao gạo có 42 kg, thêm 19 kg. Có tất cả:', ['61 kg', '51 kg', '71 kg'], 0, '42 + 19 = 61 kg.')
  ]));

  add(2, 'toan', 1, 1, L('Luyện tập thêm: Đo lường và hình học', 'Đơn vị đo, hình tam giác, tứ giác.', [
    C('Bé ôn đề-xi-mét, mét, ki-lô-gam và nhận biết hình đã học.'),
    E('Ví dụ', '1 m = 10 dm = 100 cm; 1 kg = 1000 g.')
  ], [
    MC('1 m bằng bao nhiêu đề-xi-mét?', ['10 dm', '100 dm', '1 dm'], 0, '1 m = 10 dm.'),
    MC('1 m bằng bao nhiêu xăng-ti-mét?', ['100 cm', '10 cm', '1000 cm'], 0, '1 m = 100 cm.'),
    FILL('1 kg = __ g.', '1000', '1 kg bằng 1000 gam.'),
    MC('Cái bút chì dài khoảng:', ['15 cm', '15 m', '15 kg'], 0, 'Bút chì dài khoảng 15 cm.'),
    TF('Hình tam giác có 3 cạnh.', true, 'Tam giác có 3 cạnh, 3 góc.'),
    TF('Hình tứ giác có 4 cạnh.', true, 'Tứ giác có 4 cạnh, 4 góc.'),
    MC('Hình nào có 4 cạnh bằng nhau?', ['hình vuông', 'hình tam giác', 'hình tròn'], 0, 'Hình vuông có 4 cạnh bằng nhau.'),
    MC('Chiếc xe đạp nặng khoảng:', ['10 kg', '10 g', '10 m'], 0, 'Xe đạp nặng khoảng 10 kg.'),
    FILL('35 dm + 15 dm = __ dm.', '50', '35 + 15 = 50 dm.'),
    MC('Đồ vật nào đo bằng lít?', ['can nước', 'cái thước', 'viên phấn'], 0, 'Lít dùng đo dung tích như can nước.'),
    MATCH('Nối đồ vật với đơn vị đo phù hợp.', [['quả cân', 'ki-lô-gam'], ['thước kẻ', 'xăng-ti-mét'], ['bình sữa', 'lít']], 'Quả cân đo bằng kg, thước kẻ bằng cm, bình sữa bằng lít.'),
    MC('Chu vi hình tam giác có ba cạnh 3 cm, 4 cm, 5 cm là:', ['12 cm', '10 cm', '11 cm'], 0, '3 + 4 + 5 = 12 cm.')
  ]));

  add(2, 'toan', 2, 0, L('Luyện tập thêm: Bảng nhân, bảng chia', 'Ôn bảng nhân 2 đến 5 và chia tương ứng.', [
    C('Bé học thuộc bảng nhân, dùng bảng nhân để tìm kết quả phép chia.'),
    E('Ví dụ', '4 × 6 = 24 nên 24 : 4 = 6.')
  ], [
    FILL('3 × 7 = __.', '21', 'Ba nhân bảy bằng 21.'),
    FILL('24 : 4 = __.', '6', 'Vì 4 × 6 = 24.'),
    MC('5 × 8 = ?', ['40', '45', '35'], 0, '5 × 8 = 40.'),
    MC('18 : 2 = ?', ['8', '9', '7'], 1, '2 × 9 = 18 nên 18 : 2 = 9.'),
    TF('4 × 9 = 36.', true, 'Bốn nhân chín bằng 36.'),
    MC('Phép chia nào có kết quả bằng 5?', ['20 : 4', '18 : 3', '24 : 4'], 0, '20 : 4 = 5.'),
    MATCH('Nối phép nhân với kết quả.', [['2 × 9', '18'], ['3 × 8', '24'], ['5 × 7', '35']], '2 × 9 = 18; 3 × 8 = 24; 5 × 7 = 35.'),
    MC('Có 4 hộp, mỗi hộp 6 bút. Có tất cả:', ['24 bút', '20 bút', '28 bút'], 0, '4 × 6 = 24 bút.')
  ]));

  add(2, 'toan', 2, 1, L('Luyện tập thêm: Tiền và thời gian', 'Đọc giờ, xem lịch và tính tiền.', [
    C('Bé đọc đồng hồ theo giờ đúng, giờ hơn và tính tiền Việt Nam.'),
    E('Ví dụ', 'Kim ngắn chỉ 3, kim dài chỉ 12 là 3 giờ đúng.')
  ], [
    MC('Đồng hồ chỉ kim ngắn số 3, kim dài số 12 là:', ['3 giờ', '12 giờ', '3 giờ 30 phút'], 0, 'Kim dài số 12 là giờ đúng.'),
    MC('Một tuần có bao nhiêu ngày?', ['7 ngày', '5 ngày', '10 ngày'], 0, 'Một tuần có 7 ngày.'),
    FILL('1 ngày có __ giờ.', '24', 'Một ngày có 24 giờ.'),
    MC('Tờ 10 000 đồng đổi được mấy tờ 2 000 đồng?', ['5 tờ', '2 tờ', '10 tờ'], 0, '10 000 : 2 000 = 5.'),
    MC('Mua bút 3 000 đồng và vở 5 000 đồng. Tổng cộng:', ['8 000 đồng', '7 000 đồng', '9 000 đồng'], 0, '3 000 + 5 000 = 8 000 đồng.'),
    TF('Tháng 2 thường có 30 ngày.', false, 'Tháng 2 có 28 hoặc 29 ngày.'),
    MC('Kim dài chỉ số 6 có nghĩa là:', ['30 phút', '6 giờ', '6 phút'], 0, 'Kim dài chỉ số 6 là 30 phút.'),
    MC('Đưa 20 000 đồng mua món 14 000 đồng. Tiền thừa:', ['6 000 đồng', '5 000 đồng', '4 000 đồng'], 0, '20 000 − 14 000 = 6 000 đồng.'),
    FILL('3 giờ chiều còn gọi là __ giờ.', '15', '3 giờ chiều là 15 giờ.'),
    MATCH('Nối hoạt động với thời điểm hợp lý.', [['ăn sáng', '7 giờ'], ['đi ngủ', '21 giờ'], ['ăn trưa', '12 giờ']], 'Ăn sáng 7 giờ, ăn trưa 12 giờ, đi ngủ 21 giờ.'),
    MC('Tháng nào có 31 ngày?', ['tháng 1', 'tháng 4', 'tháng 6'], 0, 'Tháng 1 có 31 ngày.'),
    ORDER('Sắp xếp các buổi trong ngày theo thứ tự.', ['Buổi sáng', 'Buổi trưa', 'Buổi chiều', 'Buổi tối'], 'Một ngày lần lượt sáng, trưa, chiều, tối.')
  ]));

  add(2, 'tiengviet', 1, 0, L('Luyện tập thêm: Từ ngữ và câu', 'Từ chỉ sự vật, hoạt động, đặc điểm.', [
    C('Bé phân biệt từ chỉ sự vật, hoạt động và đặc điểm; đặt câu theo mẫu Ai làm gì?'),
    E('Ví dụ', 'Bạn Lan / đang đọc sách. → Ai? / làm gì?')
  ], [
    MC('Từ nào chỉ hoạt động?', ['chạy', 'cái ghế', 'xanh'], 0, 'Chạy là hoạt động.'),
    MC('Từ nào chỉ đặc điểm?', ['cao', 'bàn', 'hát'], 0, 'Cao là đặc điểm.'),
    MC('Từ nào chỉ sự vật?', ['quyển vở', 'nhảy', 'đẹp'], 0, 'Quyển vở là sự vật.'),
    FILL('Trong câu “Em quét nhà”, từ chỉ hoạt động là __.', 'quét', 'Quét là hoạt động.'),
    TF('Câu “Bạn Nam học bài.” là câu kể.', true, 'Câu kể dùng để kể lại sự việc.'),
    MATCH('Nối từ với nhóm.', [['mèo', 'sự vật'], ['bơi', 'hoạt động'], ['tròn', 'đặc điểm']], 'Mèo là sự vật, bơi là hoạt động, tròn là đặc điểm.'),
    ORDER('Sắp xếp các từ thành câu.', ['Mẹ', 'nấu', 'cơm'], 'Câu đúng là: Mẹ nấu cơm.'),
    MC('Câu nào theo mẫu “Ai thế nào?”', ['Bông hoa rất đẹp.', 'Mẹ đi chợ.', 'Bạn Hà hát.'], 0, 'Bông hoa rất đẹp nêu đặc điểm của sự vật.'),
    MC('Từ nào là từ chỉ người?', ['cô giáo', 'bảng', 'cây'], 0, 'Cô giáo là từ chỉ người.'),
    FILL('Điền từ trái nghĩa với “cao”: __.', 'thấp', 'Cao trái nghĩa với thấp.'),
    MC('Chọn dấu câu thích hợp: “Bạn có khỏe không__”', ['?', '.', '!'], 0, 'Câu hỏi dùng dấu chấm hỏi.'),
    TF('Từ “vui vẻ” chỉ đặc điểm.', true, 'Vui vẻ là đặc điểm, trạng thái.')
  ]));

  const P2 = 'Sáng chủ nhật, Bin cùng bố ra vườn. Bố dạy Bin tưới cây và nhổ cỏ. Bin chăm chú làm theo, không để nước bắn ra ngoài. Xong việc, hai bố con ngồi nghỉ dưới gốc cây. Bin thấy vườn nhà mình đẹp hẳn lên. Bin hứa mỗi cuối tuần sẽ cùng bố chăm sóc vườn.';
  add(2, 'tiengviet', 1, 1, L('Luyện đọc: Khu vườn của Bin', 'Đọc đoạn văn và trả lời câu hỏi.', [
    PASSAGE(P2),
    TIP('Bé chú ý việc Bin và bố làm trong vườn.')
  ], [
    MC('Bin cùng ai ra vườn?', ['Bố', 'Mẹ', 'Bạn'], 0, 'Bin cùng bố ra vườn.', { passage: P2 }),
    MC('Bố dạy Bin làm gì?', ['Tưới cây và nhổ cỏ', 'Nhặt lá', 'Trồng hoa'], 0, 'Bố dạy Bin tưới cây, nhổ cỏ.', { passage: P2 }),
    MC('Bin làm việc như thế nào?', ['Chăm chú', 'Vội vàng', 'Lơ đãng'], 0, 'Bin chăm chú làm theo.', { passage: P2 }),
    TF('Bin để nước bắn ra ngoài.', false, 'Bin không để nước bắn ra ngoài.', { passage: P2 }),
    TF('Hai bố con nghỉ dưới gốc cây.', true, 'Sau khi làm xong, hai bố con ngồi nghỉ dưới gốc cây.', { passage: P2 }),
    MC('Sau khi làm việc, Bin thấy gì?', ['Vườn đẹp hẳn lên', 'Vườn bẩn hơn', 'Vườn nhỏ đi'], 0, 'Bin thấy vườn nhà mình đẹp hẳn lên.', { passage: P2 }),
    FILL('Bin hứa mỗi cuối tuần sẽ cùng bố __ vườn.', 'chăm sóc', 'Bin hứa cùng bố chăm sóc vườn.'),
    FILL('Hai bố con ngồi nghỉ dưới gốc __.', 'cây', 'Đoạn văn nói nghỉ dưới gốc cây.'),
    MC('Đoạn văn kể về việc gì?', ['Chăm sóc vườn', 'Đi học', 'Nấu ăn'], 0, 'Cả đoạn văn kể việc chăm sóc vườn.', { passage: P2 }),
    ORDER('Sắp xếp theo thứ tự trong bài.', ['Ra vườn', 'Tưới cây, nhổ cỏ', 'Ngồi nghỉ dưới gốc cây', 'Hứa chăm vườn'], 'Đúng thứ tự sự việc trong đoạn văn.'),
    MC('Ai là nhân vật chính?', ['Bin', 'Bố', 'Mẹ'], 0, 'Đoạn văn kể về Bin.', { passage: P2 }),
    TF('Bin thích chăm sóc vườn.', true, 'Bin hứa mỗi cuối tuần cùng bố chăm vườn.', { passage: P2 })
  ]));

  add(2, 'tiengviet', 2, 0, L('Luyện tập thêm: Luyện từ và câu', 'Từ trái nghĩa, câu kiểu Ai thế nào.', [
    C('Bé luyện từ trái nghĩa, câu so sánh đơn giản và dấu phẩy.'),
    E('Ví dụ', 'Cao – thấp; nhanh – chậm.')
  ], [
    MC('Từ trái nghĩa với “nhanh” là:', ['chậm', 'vội', 'giỏi'], 0, 'Nhanh trái nghĩa với chậm.'),
    MC('Từ trái nghĩa với “vui” là:', ['buồn', 'cười', 'hát'], 0, 'Vui trái nghĩa với buồn.'),
    FILL('Từ trái nghĩa với “to” là __.', 'nhỏ', 'To trái nghĩa với nhỏ.'),
    TF('“Khỏe” và “yếu” là hai từ trái nghĩa.', true, 'Khỏe trái nghĩa với yếu.'),
    MC('Câu nào có hình ảnh so sánh?', ['Mặt trời đỏ như quả cầu lửa.', 'Mặt trời mọc ở đằng đông.', 'Mặt trời rất sáng.'], 0, 'Có từ “như” so sánh mặt trời với quả cầu lửa.'),
    MATCH('Nối cặp từ trái nghĩa.', [['cao', 'thấp'], ['nóng', 'lạnh'], ['sáng', 'tối']], 'Cao – thấp; nóng – lạnh; sáng – tối.'),
    MC('Dấu phẩy trong câu dùng để:', ['ngăn cách các bộ phận', 'kết thúc câu', 'mở đầu câu'], 0, 'Dấu phẩy ngăn cách các bộ phận cùng loại.'),
    FILL('Điền từ trái nghĩa với “đầu tiên”: __.', 'cuối cùng', 'Đầu tiên trái nghĩa với cuối cùng.'),
    ORDER('Sắp xếp các từ thành câu so sánh.', ['Trăng', 'tròn', 'như', 'cái đĩa'], 'Câu đúng là: Trăng tròn như cái đĩa.'),
    MC('Câu “Bạn Lan chăm chỉ.” thuộc kiểu:', ['Ai thế nào?', 'Ai làm gì?', 'Ai là gì?'], 0, 'Câu nêu đặc điểm của bạn Lan.'),
    TF('Dấu chấm than dùng cho câu cảm.', true, 'Câu cảm thường kết thúc bằng dấu chấm than.'),
    MC('Từ nào không cùng nhóm với các từ còn lại?', ['chạy', 'nhảy', 'bàn'], 2, 'Bàn là sự vật, các từ còn lại chỉ hoạt động.')
  ]));

  const P3 = 'Hôm nay, lớp 2A có tiết học vẽ. Cô giáo phát cho mỗi bạn một tờ giấy trắng. Na vẽ một ngôi nhà có mái đỏ, ống khói và vườn hoa trước cửa. Bin vẽ chiếc ô tô màu xanh đang chạy trên con đường. Cuối giờ, cô treo các bức tranh lên bảng. Cả lớp vỗ tay khen những bức tranh đẹp.';
  add(2, 'tiengviet', 2, 1, L('Luyện đọc: Tiết học vẽ', 'Đọc hiểu và viết đoạn ngắn.', [
    PASSAGE(P3),
    TIP('Bé đọc kỹ để nhớ bạn nào vẽ gì.')
  ], [
    MC('Lớp 2A có tiết học gì?', ['Vẽ', 'Hát', 'Toán'], 0, 'Đoạn văn nói lớp 2A có tiết học vẽ.', { passage: P3 }),
    MC('Cô giáo phát gì cho các bạn?', ['Giấy trắng', 'Bút màu', 'Sách'], 0, 'Cô phát cho mỗi bạn một tờ giấy trắng.', { passage: P3 }),
    MC('Na vẽ gì?', ['Ngôi nhà', 'Ô tô', 'Con mèo'], 0, 'Na vẽ một ngôi nhà.', { passage: P3 }),
    MC('Mái nhà của Na có màu gì?', ['Đỏ', 'Xanh', 'Vàng'], 0, 'Na vẽ ngôi nhà có mái đỏ.', { passage: P3 }),
    MC('Bin vẽ gì?', ['Chiếc ô tô', 'Ngôi nhà', 'Bông hoa'], 0, 'Bin vẽ chiếc ô tô màu xanh.', { passage: P3 }),
    TF('Na vẽ ô tô màu xanh.', false, 'Bin mới là người vẽ ô tô màu xanh.', { passage: P3 }),
    TF('Cuối giờ cô treo tranh lên bảng.', true, 'Đoạn văn nói cô treo các bức tranh lên bảng.', { passage: P3 }),
    FILL('Bin vẽ ô tô màu __.', 'xanh', 'Ô tô Bin vẽ màu xanh.'),
    FILL('Cả lớp __ khen những bức tranh đẹp.', 'vỗ tay', 'Cả lớp vỗ tay khen.'),
    ORDER('Sắp xếp theo thứ tự trong bài.', ['Phát giấy', 'Các bạn vẽ', 'Treo tranh lên bảng', 'Cả lớp vỗ tay'], 'Đúng thứ tự sự việc trong đoạn văn.'),
    MC('Đoạn văn kể về:', ['Tiết học vẽ của lớp 2A', 'Giờ ra chơi', 'Buổi lao động'], 0, 'Cả đoạn văn nói về tiết học vẽ.', { passage: P3 }),
    TF('Ai cũng vẽ giống nhau.', false, 'Na vẽ nhà, Bin vẽ ô tô nên không giống nhau.', { passage: P3 })
  ]));
})();
