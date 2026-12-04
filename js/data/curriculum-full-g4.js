/* Bổ sung đủ 20 câu cho các chủ đề lớp 4 */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addLesson;
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  add(4, 'toan', 1, 0, L('Luyện tập thêm: Số tự nhiên đến triệu', 'Đọc, viết, so sánh số lớn và làm tròn.', [
    C('Bé ôn lớp triệu, lớp nghìn, lớp đơn vị và giá trị chữ số theo hàng.'),
    E('Ví dụ', '2 305 417 gồm 2 triệu, 305 nghìn, 417 đơn vị.')
  ], [
    MC('Số 2 305 417 gồm mấy triệu?', ['2', '3', '305'], 0, 'Chữ số lớp triệu là 2.'),
    TF('1 triệu = 1 000 000.', true, 'Một triệu bằng một nghìn nghìn.'),
    FILL('Số “bốn triệu hai trăm nghìn” viết là __.', '4200000', '4 200 000.'),
    MC('Số lớn nhất có sáu chữ số là:', ['999 999', '900 000', '1 000 000'], 0, '999 999 là số lớn nhất có sáu chữ số.'),
    MC('Trong số 7 482 091, chữ số 4 chỉ:', ['4 trăm nghìn', '4 nghìn', '4 chục nghìn'], 0, 'Chữ số 4 ở hàng trăm nghìn.'),
    FILL('Số liền sau của 999 999 là __.', '1000000', 'Thêm 1 vào 999 999 được 1 000 000.'),
    MC('Số bé nhất trong 1 020 000, 1 002 000, 1 200 000 là:', ['1 002 000', '1 020 000', '1 200 000'], 0, '1 002 000 bé nhất.'),
    ORDER('Sắp xếp các số từ bé đến lớn.', ['999 000', '1 000 001', '1 010 000', '1 100 000'], 'Thứ tự đúng là 999 000, 1 000 001, 1 010 000, 1 100 000.')
  ]));

  add(4, 'toan', 1, 1, L('Luyện tập thêm: Chia hết và hình học', 'Dấu hiệu chia hết, hình bình hành, hình thoi.', [
    C('Bé dùng dấu hiệu chia hết cho 2, 3, 5, 9 và nhận biết hình bình hành, hình thoi.'),
    E('Ví dụ', 'Số chia hết cho 2 là số chẵn; số chia hết cho 5 tận cùng 0 hoặc 5.')
  ], [
    MC('Số nào chia hết cho 2?', ['346', '345', '347'], 0, '346 là số chẵn nên chia hết cho 2.'),
    MC('Số nào chia hết cho 5?', ['725', '723', '724'], 0, 'Số tận cùng là 5 chia hết cho 5.'),
    MC('Số nào chia hết cho 9?', ['657', '658', '659'], 0, '6 + 5 + 7 = 18 chia hết cho 9.'),
    FILL('Số chia hết cho 3 trong 123, 124, 125 là __.', '123', '1 + 2 + 3 = 6 chia hết cho 3.'),
    TF('Số chia hết cho 9 thì cũng chia hết cho 3.', true, 'Vì 9 chia hết cho 3.'),
    MC('Số nào chia hết cho cả 2 và 5?', ['370', '375', '372'], 0, 'Số tận cùng 0 chia hết cho cả 2 và 5.'),
    MC('Hình bình hành có:', ['hai cặp cạnh đối song song', 'bốn góc vuông', 'bốn cạnh bằng nhau'], 0, 'Hình bình hành có hai cặp cạnh đối song song và bằng nhau.'),
    MC('Hình thoi có:', ['bốn cạnh bằng nhau', 'bốn góc vuông', 'ba cạnh'], 0, 'Hình thoi có bốn cạnh bằng nhau.'),
    TF('Hình vuông cũng là hình thoi.', true, 'Hình vuông có bốn cạnh bằng nhau nên cũng là hình thoi.'),
    FILL('Diện tích hình bình hành có đáy 8 cm, chiều cao 5 cm là __ cm².', '40', '8 × 5 = 40 cm².'),
    MC('Diện tích hình thoi có hai đường chéo 6 cm và 8 cm là:', ['24 cm²', '48 cm²', '14 cm²'], 0, '(6 × 8) : 2 = 24 cm².'),
    MATCH('Nối hình với đặc điểm.', [['hình thoi', '4 cạnh bằng nhau'], ['hình bình hành', '2 cặp cạnh đối song song'], ['hình chữ nhật', '4 góc vuông']], 'Mỗi hình có đặc điểm đã nêu.')
  ]));

  add(4, 'toan', 2, 0, L('Luyện tập thêm: Phân số', 'Phân số bằng nhau, rút gọn và so sánh.', [
    C('Bé đọc phân số, rút gọn và so sánh phân số cùng mẫu hoặc khác mẫu.'),
    E('Ví dụ', '6/8 = 3/4 vì chia cả tử và mẫu cho 2.')
  ], [
    MC('Phân số 3/4 đọc là:', ['ba phần bốn', 'bốn phần ba', 'ba bốn'], 0, 'Tử 3, mẫu 4 đọc là ba phần bốn.'),
    FILL('Rút gọn 6/8 được __.', '3/4', 'Chia cả tử và mẫu cho 2.'),
    MC('Phân số nào bằng 1/2?', ['3/6', '2/5', '4/6'], 0, '3/6 rút gọn bằng 1/2.'),
    MC('So sánh 2/5 và 4/5:', ['2/5 < 4/5', '2/5 > 4/5', '2/5 = 4/5'], 0, 'Cùng mẫu 5, tử 2 bé hơn 4.'),
    TF('Phân số 5/5 bằng 1.', true, 'Tử bằng mẫu thì phân số bằng 1.'),
    FILL('Tìm x: x/7 = 3/7. Vậy x = __.', '3', 'Hai phân số cùng mẫu nên tử bằng nhau.'),
    MC('Phân số nào lớn nhất?', ['7/9', '5/9', '3/9'], 0, 'Cùng mẫu 9, tử 7 lớn nhất.'),
    MC('1/4 của 20 là:', ['5', '4', '10'], 0, '20 : 4 = 5.')
  ]));

  add(4, 'toan', 2, 1, L('Luyện tập thêm: Hình học và đo lường', 'Diện tích, đơn vị đo và thời gian.', [
    C('Bé đổi đơn vị đo khối lượng, diện tích và tính diện tích hình đã học.'),
    E('Ví dụ', '1 m² = 100 dm²; 1 tấn = 1 000 kg.')
  ], [
    MC('1 m² bằng bao nhiêu dm²?', ['100 dm²', '10 dm²', '1 000 dm²'], 0, '1 m² = 100 dm².'),
    FILL('1 tấn = __ kg.', '1000', '1 tấn bằng 1 000 kg.'),
    MC('Diện tích hình chữ nhật dài 12 m, rộng 5 m là:', ['60 m²', '34 m²', '17 m²'], 0, '12 × 5 = 60 m².'),
    MC('Diện tích hình vuông cạnh 9 m là:', ['81 m²', '36 m²', '18 m²'], 0, '9 × 9 = 81 m².'),
    TF('1 giờ = 60 phút.', true, 'Một giờ có 60 phút.'),
    FILL('2 giờ 30 phút = __ phút.', '150', '2 × 60 + 30 = 150 phút.'),
    MC('Một thế kỷ bằng bao nhiêu năm?', ['100 năm', '10 năm', '1 000 năm'], 0, '1 thế kỷ = 100 năm.'),
    FILL('3 tạ = __ kg.', '300', '1 tạ = 100 kg nên 3 tạ = 300 kg.'),
    MC('Chu vi hình chữ nhật dài 12 m, rộng 5 m là:', ['34 m', '60 m', '17 m'], 0, '(12 + 5) × 2 = 34 m.'),
    MC('Diện tích hình bình hành đáy 14 cm, chiều cao 6 cm là:', ['84 cm²', '40 cm²', '20 cm²'], 0, '14 × 6 = 84 cm².'),
    MATCH('Nối đơn vị với giá trị quy đổi.', [['1 m²', '100 dm²'], ['1 tấn', '1 000 kg'], ['1 giờ', '60 phút']], 'Mỗi đơn vị có giá trị quy đổi đã nêu.'),
    MC('Đổi 5 dm² 20 cm² ra cm² được:', ['520 cm²', '502 cm²', '70 cm²'], 0, '5 dm² = 500 cm²; 500 + 20 = 520 cm².')
  ]));

  add(4, 'tiengviet', 1, 0, L('Luyện tập thêm: Từ và cấu tạo từ', 'Từ đơn, từ ghép, từ láy.', [
    C('Bé phân biệt từ đơn, từ ghép, từ láy và đặt câu với từ tìm được.'),
    E('Ví dụ', '“nhà” là từ đơn; “nhà cửa” là từ ghép; “lung linh” là từ láy.')
  ], [
    MC('Từ nào là từ đơn?', ['sách', 'sách vở', 'lung linh'], 0, 'Sách chỉ có một tiếng nên là từ đơn.'),
    MC('Từ nào là từ ghép?', ['bàn ghế', 'xinh xắn', 'rì rào'], 0, 'Bàn ghế gồm hai tiếng có nghĩa ghép lại.'),
    MC('Từ nào là từ láy?', ['lung linh', 'học tập', 'bút chì'], 0, 'Lung linh là từ láy âm đầu.'),
    FILL('Từ “quần áo” là từ __.', 'ghép', 'Quần và áo đều có nghĩa, ghép lại thành từ ghép.'),
    TF('Từ láy là từ có các tiếng lặp lại âm hoặc vần.', true, 'Đó là đặc điểm của từ láy.'),
    MATCH('Nối từ với loại từ.', [['cây', 'từ đơn'], ['cây cối', 'từ ghép'], ['xanh xao', 'từ láy']], 'Cây là từ đơn, cây cối là từ ghép, xanh xao là từ láy.'),
    MC('Từ nào không phải từ láy?', ['bàn ghế', 'rì rào', 'lấp lánh'], 0, 'Bàn ghế là từ ghép.'),
    FILL('Từ láy trong câu “Dòng suối chảy róc rách” là __.', 'róc rách', 'Róc rách là từ láy.'),
    MC('Từ “mặt mũi” thuộc loại:', ['từ ghép', 'từ láy', 'từ đơn'], 0, 'Mặt và mũi đều có nghĩa, ghép lại thành từ ghép.'),
    ORDER('Sắp xếp các từ thành câu.', ['Bé', 'rất', 'thích', 'đọc', 'sách'], 'Câu: Bé rất thích đọc sách.'),
    TF('“Tươi tắn” là từ láy.', true, 'Các tiếng lặp âm đầu t.'),
    MC('Từ nào chỉ gồm một tiếng?', ['mưa', 'mưa gió', 'mưa phùn'], 0, 'Mưa là từ đơn.')
  ]));

  const P6 = 'Rừng Cúc Phương là một khu rừng nguyên sinh nổi tiếng của Việt Nam. Nơi đây có hàng nghìn loài cây, nhiều loài chim và thú quý hiếm. Du khách đến đây được đi bộ dưới những tán cây rậm rạp, nghe tiếng chim hót líu lo. Rừng không chỉ đẹp mà còn giúp giữ đất, giữ nước và điều hòa khí hậu. Vì vậy, mỗi chúng ta cần chung tay bảo vệ rừng.';
  add(4, 'tiengviet', 1, 1, L('Luyện đọc: Rừng Cúc Phương', 'Đọc hiểu văn bản thông tin.', [
    PASSAGE(P6),
    TIP('Bé đọc để nắm thông tin và tác dụng của rừng.')
  ], [
    MC('Rừng Cúc Phương là:', ['rừng nguyên sinh', 'rừng mới trồng', 'công viên'], 0, 'Đoạn văn giới thiệu rừng nguyên sinh Cúc Phương.', { passage: P6 }),
    MC('Nơi đây có bao nhiêu loài cây?', ['Hàng nghìn loài', 'Vài loài', 'Một loài'], 0, 'Có hàng nghìn loài cây.', { passage: P6 }),
    MC('Du khách được đi bộ ở đâu?', ['Dưới tán cây rậm rạp', 'Trên mặt hồ', 'Trong hang động'], 0, 'Du khách đi bộ dưới tán cây rậm rạp.', { passage: P6 }),
    TF('Rừng chỉ đẹp chứ không có tác dụng gì.', false, 'Rừng còn giữ đất, giữ nước và điều hòa khí hậu.', { passage: P6 }),
    TF('Rừng giúp điều hòa khí hậu.', true, 'Đoạn văn nói rõ điều này.', { passage: P6 }),
    MC('Đoạn văn kêu gọi chúng ta:', ['chung tay bảo vệ rừng', 'chặt cây', 'xây nhà'], 0, 'Câu cuối kêu gọi chung tay bảo vệ rừng.', { passage: P6 }),
    FILL('Rừng giúp giữ đất, giữ nước và __ khí hậu.', 'điều hòa', 'Đoạn văn nêu vai trò điều hòa khí hậu.'),
    FILL('Du khách nghe tiếng chim hót __.', 'líu lo', 'Đoạn văn có cụm “hót líu lo”.'),
    MC('Từ nào tả tán cây?', ['rậm rạp', 'líu lo', 'quý hiếm'], 0, 'Rậm rạp tả tán cây.'),
    ORDER('Sắp xếp các ý theo bài.', ['Giới thiệu rừng', 'Cảnh đẹp cho du khách', 'Tác dụng của rừng', 'Lời kêu gọi bảo vệ'], 'Các ý xuất hiện theo thứ tự này.'),
    MC('Loài chim, thú ở đây được tả là:', ['quý hiếm', 'phổ biến', 'nguy hiểm'], 0, 'Đoạn văn nói nhiều loài chim và thú quý hiếm.'),
    TF('Đoạn văn khuyên bảo vệ rừng.', true, 'Câu cuối kêu gọi bảo vệ rừng.', { passage: P6 })
  ]));

  add(4, 'tiengviet', 2, 0, L('Luyện tập thêm: Câu và trạng ngữ', 'Trạng ngữ chỉ thời gian, nơi chốn.', [
    C('Bé xác định trạng ngữ và hiểu tác dụng bổ sung thông tin cho câu.'),
    E('Ví dụ', 'Sáng nay, em đi học sớm. → “Sáng nay” là trạng ngữ chỉ thời gian.')
  ], [
    MC('Trạng ngữ trong câu “Sáng nay, em đi học sớm” là:', ['Sáng nay', 'em', 'đi học'], 0, 'Sáng nay chỉ thời gian.'),
    MC('Trạng ngữ trong câu “Trong vườn, hoa nở rộ” là:', ['Trong vườn', 'hoa', 'nở rộ'], 0, 'Trong vườn chỉ nơi chốn.'),
    FILL('Trạng ngữ “Vì trời mưa” chỉ __.', 'nguyên nhân', 'Vì trời mưa nêu nguyên nhân.'),
    TF('Trạng ngữ có thể đứng đầu câu.', true, 'Trạng ngữ thường đứng đầu câu và ngăn cách bằng dấu phẩy.'),
    MC('Câu nào có trạng ngữ chỉ thời gian?', ['Chiều qua, trời mưa to.', 'Trời mưa to.', 'Mưa rất to.'], 0, 'Chiều qua là trạng ngữ chỉ thời gian.'),
    MATCH('Nối trạng ngữ với loại.', [['Ở sân trường', 'nơi chốn'], ['Hôm qua', 'thời gian'], ['Để đạt điểm cao', 'mục đích']], 'Mỗi trạng ngữ thuộc loại đã nêu.'),
    ORDER('Sắp xếp các từ thành câu có trạng ngữ.', ['Buổi sáng', 'em', 'tập', 'thể dục'], 'Câu: Buổi sáng, em tập thể dục.'),
    MC('Trạng ngữ giúp câu:', ['rõ nghĩa hơn', 'dài hơn nhưng vô nghĩa', 'sai ngữ pháp'], 0, 'Trạng ngữ bổ sung thông tin, làm câu rõ nghĩa.'),
    FILL('Trạng ngữ “bằng đôi tay khéo léo” chỉ __.', 'phương tiện', 'Bằng... chỉ phương tiện, cách thức.'),
    TF('“Vào mùa xuân” là trạng ngữ chỉ thời gian.', true, 'Vào mùa xuân chỉ thời điểm.'),
    MC('Trạng ngữ trong câu “Để bảo vệ môi trường, chúng em nhặt rác” là:', ['Để bảo vệ môi trường', 'chúng em', 'nhặt rác'], 0, 'Trạng ngữ chỉ mục đích.'),
    MC('Câu nào không có trạng ngữ?', ['Em thích đọc sách.', 'Buổi tối, em đọc sách.', 'Ở nhà, em đọc sách.'], 0, 'Câu “Em thích đọc sách” không có trạng ngữ.')
  ]));

  const P7 = 'Cây gạo đứng giữa cánh đồng như một ngọn tháp. Mùa xuân, cây gạo khoác tấm áo đỏ rực của hàng nghìn bông hoa. Tiếng chim về hót vang cả một vùng quê. Rồi hoa rụng, cây gạo lại xanh mướt lá. Bóng cây tỏa mát cho những người nông dân nghỉ chân. Cây gạo đã gắn bó với làng quê từ bao đời nay.';
  add(4, 'tiengviet', 2, 1, L('Luyện đọc: Cây gạo làng quê', 'Đọc hiểu và cảm thụ hình ảnh đẹp.', [
    PASSAGE(P7),
    TIP('Bé tìm hình ảnh so sánh và cảm nhận tình cảm với làng quê.')
  ], [
    MC('Cây gạo được so sánh với gì?', ['Ngọn tháp', 'Cái ô', 'Ngôi nhà'], 0, 'Câu đầu so sánh cây gạo như ngọn tháp.', { passage: P7 }),
    MC('Mùa nào cây gạo nở hoa đỏ?', ['Mùa xuân', 'Mùa hè', 'Mùa thu'], 0, 'Mùa xuân, cây gạo khoác áo đỏ rực của hoa.', { passage: P7 }),
    MC('Hoa gạo có màu gì?', ['Đỏ', 'Vàng', 'Tím'], 0, 'Hoa gạo đỏ rực.', { passage: P7 }),
    TF('Cây gạo đứng giữa cánh đồng.', true, 'Đoạn văn mở đầu nói cây gạo đứng giữa cánh đồng.', { passage: P7 }),
    TF('Sau khi hoa rụng, cây gạo vẫn đỏ rực.', false, 'Hoa rụng, cây gạo lại xanh mướt lá.', { passage: P7 }),
    MC('Bóng cây tỏa mát cho ai?', ['Người nông dân nghỉ chân', 'Đàn trâu', 'Lũ trẻ'], 0, 'Bóng cây tỏa mát cho người nông dân nghỉ chân.', { passage: P7 }),
    FILL('Cây gạo khoác tấm áo __ của hàng nghìn bông hoa.', 'đỏ rực', 'Hoa gạo đỏ rực.'),
    FILL('Cây gạo đã gắn bó với làng quê từ bao __ nay.', 'đời', 'Đoạn văn nói từ bao đời nay.'),
    MC('Hình ảnh “khoác tấm áo” là biện pháp:', ['nhân hóa', 'so sánh', 'điệp từ'], 0, 'Tả cây như người mặc áo là nhân hóa.'),
    ORDER('Sắp xếp theo thứ tự trong bài.', ['Cây gạo giữa đồng', 'Hoa nở đỏ rực', 'Hoa rụng, lá xanh', 'Bóng cây tỏa mát'], 'Các sự việc theo đúng thứ tự bài đọc.'),
    MC('Tình cảm của tác giả với cây gạo là:', ['gắn bó, yêu quý', 'thờ ơ', 'sợ hãi'], 0, 'Câu cuối thể hiện sự gắn bó.'),
    TF('Đoạn văn ca ngợi vẻ đẹp và sự gắn bó của cây gạo với làng quê.', true, 'Đó là nội dung chính của đoạn văn.', { passage: P7 })
  ]));
})();
