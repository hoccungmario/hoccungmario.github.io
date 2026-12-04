/* Chủ đề bổ sung lớp 1 – mỗi chủ đề 4 bài × 5 câu = 20 bài tập */
(function () {
  'use strict';
  const { C, E, TIP, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;
  const add = window.HCM.curriculum.addTopics;
  const T = (title, icon, description, lessons) => ({ title, icon, description, lessons });
  const L = (title, summary, content, questions) => ({ title, summary, content, questions });

  /* ================= TOÁN 1 – HK1 ================= */
  add(1, 'toan', 1, [
    T('Hình học và vị trí', '🔺', 'Nhận biết hình vuông, hình tròn, tam giác, chữ nhật và vị trí đồ vật.', [
      L('Hình vuông, hình tròn', 'Nhận biết hình vuông và hình tròn.', [
        C('Hình vuông có 4 cạnh bằng nhau. Hình tròn có đường bao cong, không có góc.'),
        E('Ví dụ', 'Viên gạch lát nền thường có dạng hình vuông. Bánh xe có dạng hình tròn.')
      ], [
        MC('Hình nào có 4 cạnh bằng nhau và 4 góc vuông?', ['Hình vuông', 'Hình tròn', 'Hình tam giác'], 0, 'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông.'),
        MC('Bánh xe có dạng hình gì?', ['Hình tròn', 'Hình vuông', 'Hình chữ nhật'], 0, 'Bánh xe tròn để lăn được.'),
        TF('Hình tròn có 4 góc.', false, 'Hình tròn không có góc.'),
        FILL('Mặt đồng hồ treo tường thường có dạng hình __.', ['tròn', 'hình tròn'], 'Mặt đồng hồ thường là hình tròn.'),
        MC('Hình vuông có mấy cạnh?', ['3', '4', '5'], 1, 'Hình vuông có 4 cạnh.')
      ]),
      L('Hình tam giác, hình chữ nhật', 'Nhận biết hình tam giác và hình chữ nhật.', [
        C('Hình tam giác có 3 cạnh. Hình chữ nhật có 4 cạnh, hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau.'),
        E('Ví dụ', 'Lá cờ tam giác có 3 cạnh. Mặt quyển sách có dạng hình chữ nhật.')
      ], [
        MC('Hình tam giác có mấy cạnh?', ['2', '3', '4'], 1, 'Hình tam giác có 3 cạnh.'),
        MC('Mặt quyển sách có dạng hình gì?', ['Hình chữ nhật', 'Hình tròn', 'Hình tam giác'], 0, 'Mặt sách thường là hình chữ nhật.'),
        FILL('Hình có 4 cạnh, hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau là hình __.', ['chữ nhật', 'hình chữ nhật'], 'Đó là đặc điểm của hình chữ nhật.'),
        TF('Hình tam giác có 3 góc.', true, 'Hình tam giác có 3 cạnh và 3 góc.'),
        MATCH('Nối hình với số cạnh.', [['Hình tam giác', '3 cạnh'], ['Hình vuông', '4 cạnh'], ['Hình tròn', '0 cạnh']], 'Tam giác có 3 cạnh, hình vuông có 4 cạnh, hình tròn không có cạnh thẳng.')
      ]),
      L('Vị trí: trên, dưới, trước, sau', 'Dùng từ chỉ vị trí để mô tả đồ vật.', [
        C('Bé dùng các từ trên, dưới, trước, sau, trái, phải để nói vị trí của đồ vật.'),
        E('Ví dụ', 'Quyển vở nằm trên bàn. Con cá bơi dưới nước.')
      ], [
        MC('Bé ngồi học, quyển vở nằm trên bàn. Quyển vở ở đâu so với bàn?', ['Ở trên', 'Ở dưới', 'Ở sau'], 0, 'Quyển vở nằm trên mặt bàn.'),
        MC('Con cá bơi ở đâu?', ['Dưới nước', 'Trên trời', 'Trong tủ'], 0, 'Cá sống và bơi dưới nước.'),
        FILL('Con chim bay __ bầu trời.', ['trên'], 'Chim bay ở trên cao.'),
        TF('Mắt nằm ở phía trên miệng.', true, 'Trên khuôn mặt, mắt ở phía trên miệng.'),
        ORDER('Sắp xếp từ trên cao xuống thấp.', ['Trần nhà', 'Bàn học', 'Mặt đất'], 'Trần nhà cao nhất, rồi đến bàn học, cuối cùng là mặt đất.')
      ]),
      L('Luyện tập hình học', 'Ôn lại các hình đã học.', [
        C('Bé quan sát đồ vật xung quanh và gọi tên hình dạng của chúng.'),
        E('Ví dụ', 'Cái đĩa có dạng hình tròn, viên gạch lát nền có dạng hình vuông.')
      ], [
        MC('Hình nào có 3 cạnh?', ['Hình tam giác', 'Hình vuông', 'Hình tròn'], 0, 'Hình tam giác có 3 cạnh.'),
        FILL('Hình vuông có __ cạnh.', '4', 'Hình vuông có 4 cạnh bằng nhau.'),
        MC('Cửa sổ hình chữ nhật có mấy cạnh?', ['3', '4', '5'], 1, 'Hình chữ nhật có 4 cạnh.'),
        TF('Hình tròn có 4 góc.', false, 'Hình tròn không có góc nào.'),
        MATCH('Nối đồ vật với hình dạng.', [['Bánh xe', 'Hình tròn'], ['Lá cờ tam giác', 'Hình tam giác'], ['Viên gạch lát nền', 'Hình vuông']], 'Bánh xe tròn, lá cờ tam giác, viên gạch vuông.')
      ])
    ])
  ]);

  /* ================= TOÁN 1 – HK2 ================= */
  add(1, 'toan', 2, [
    T('Đo lường và thời gian', '📏', 'Đo độ dài bằng xăng-ti-mét, xem giờ đúng và các ngày trong tuần.', [
      L('Đơn vị xăng-ti-mét', 'Làm quen với đơn vị đo độ dài cm.', [
        C('Xăng-ti-mét là đơn vị đo độ dài, viết tắt là cm. Bé dùng thước kẻ có vạch chia cm để đo.'),
        E('Ví dụ', 'Chiếc bút chì dài khoảng 15 cm.')
      ], [
        MC('Dụng cụ dùng để đo độ dài là:', ['Thước kẻ', 'Cái cân', 'Đồng hồ'], 0, 'Thước kẻ dùng để đo độ dài.'),
        FILL('1 gang tay của bé dài khoảng 10 __.', ['cm', 'xăng-ti-mét', 'xăng ti mét'], 'Gang tay của bé dài khoảng 10 cm.'),
        TF('1 cm ngắn hơn 1 m.', true, '1 m = 100 cm nên 1 cm ngắn hơn 1 m.'),
        MC('Chiếc bút chì dài khoảng:', ['15 cm', '15 m', '15 km'], 0, 'Bút chì dài khoảng 15 cm.'),
        MC('Đơn vị cm đọc là:', ['Xăng-ti-mét', 'Ki-lô-gam', 'Lít'], 0, 'cm là xăng-ti-mét.')
      ]),
      L('Đo và so sánh độ dài', 'So sánh hai độ dài và tính độ dài còn lại.', [
        C('Muốn so sánh hai độ dài, bé so sánh số đo. Số đo lớn hơn thì độ dài lớn hơn.'),
        E('Ví dụ', '20 cm dài hơn 15 cm.')
      ], [
        MC('Thước của Lan dài 20 cm, thước của Mai dài 15 cm. Thước nào dài hơn?', ['Thước của Lan', 'Thước của Mai', 'Hai thước bằng nhau'], 0, '20 cm lớn hơn 15 cm.'),
        FILL('15 cm + 5 cm = __ cm.', '20', '15 + 5 = 20.'),
        TF('10 cm dài hơn 12 cm.', false, '10 cm ngắn hơn 12 cm.'),
        ORDER('Sắp xếp độ dài từ ngắn đến dài.', ['8 cm', '15 cm', '30 cm'], '8 cm < 15 cm < 30 cm.'),
        MC('Đoạn thẳng dài 12 cm, cắt bớt 4 cm. Đoạn còn lại dài:', ['6 cm', '8 cm', '16 cm'], 1, '12 − 4 = 8 cm.')
      ]),
      L('Xem giờ đúng', 'Đọc giờ đúng trên đồng hồ kim.', [
        C('Khi kim dài chỉ số 12, kim ngắn chỉ số nào thì đó là bấy nhiêu giờ đúng.'),
        E('Ví dụ', 'Kim ngắn chỉ số 3, kim dài chỉ số 12: đồng hồ chỉ 3 giờ.')
      ], [
        MC('Kim ngắn chỉ số 3, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', ['3 giờ', '12 giờ', '6 giờ'], 0, 'Kim dài chỉ 12 nên đọc theo kim ngắn: 3 giờ.'),
        FILL('Kim dài chỉ số 12, kim ngắn chỉ số 7. Đồng hồ chỉ __ giờ.', '7', 'Đây là 7 giờ đúng.'),
        TF('Một ngày có 24 giờ.', true, 'Một ngày có 24 giờ.'),
        MC('Buổi trưa, bé thường ăn cơm lúc khoảng:', ['11 giờ', '3 giờ', '8 giờ'], 0, 'Bữa trưa thường vào khoảng 11 giờ.'),
        MATCH('Nối hoạt động với thời gian hợp lý.', [['Ngủ đêm', '21 giờ'], ['Đi học', '7 giờ'], ['Ăn trưa', '11 giờ']], 'Buổi tối ngủ lúc 21 giờ, sáng đi học lúc 7 giờ, trưa ăn lúc 11 giờ.')
      ]),
      L('Các ngày trong tuần', 'Nhận biết thứ tự các ngày trong tuần.', [
        C('Một tuần có 7 ngày: thứ hai, thứ ba, thứ tư, thứ năm, thứ sáu, thứ bảy, chủ nhật.'),
        E('Ví dụ', 'Sau thứ hai là thứ ba.')
      ], [
        ORDER('Sắp xếp các ngày từ thứ hai đến thứ tư.', ['Thứ hai', 'Thứ ba', 'Thứ tư'], 'Thứ tự đúng là thứ hai, thứ ba, thứ tư.'),
        MC('Một tuần có mấy ngày?', ['5', '6', '7'], 2, 'Một tuần có 7 ngày.'),
        FILL('Sau thứ sáu là thứ __.', ['bảy'], 'Sau thứ sáu là thứ bảy.'),
        TF('Thứ bảy và chủ nhật thường là ngày nghỉ học.', true, 'Hai ngày cuối tuần thường được nghỉ học.'),
        MC('Hôm nay là thứ ba, ngày mai là thứ mấy?', ['Thứ hai', 'Thứ tư', 'Thứ năm'], 1, 'Sau thứ ba là thứ tư.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 1 – HK1 ================= */
  add(1, 'tiengviet', 1, [
    T('Âm và dấu thanh', '🔊', 'Nhận biết các dấu thanh, ghép âm thành tiếng và phân biệt l/n, s/x.', [
      L('Dấu sắc, dấu huyền', 'Nhận biết dấu sắc và dấu huyền.', [
        C('Dấu sắc là nét xiên phải, dấu huyền là nét xiên trái. Bé đọc tiếng có dấu cho đúng.'),
        E('Ví dụ', 'bé (dấu sắc), bà (dấu huyền).')
      ], [
        MC('Tiếng “bà” có dấu gì?', ['Dấu huyền', 'Dấu sắc', 'Dấu hỏi'], 0, 'Tiếng bà mang dấu huyền.'),
        MC('Tiếng “cá” có dấu gì?', ['Dấu sắc', 'Dấu huyền', 'Dấu nặng'], 0, 'Tiếng cá mang dấu sắc.'),
        FILL('Tiếng “mèo” có dấu __.', ['huyền'], 'Tiếng mèo mang dấu huyền.'),
        TF('Dấu sắc là một nét xiên phải.', true, 'Dấu sắc là nét xiên phải.'),
        MATCH('Nối tiếng với dấu thanh.', [['bé', 'dấu sắc'], ['bà', 'dấu huyền'], ['mẹ', 'dấu nặng']], 'bé có dấu sắc, bà có dấu huyền, mẹ có dấu nặng.')
      ]),
      L('Dấu hỏi, dấu ngã, dấu nặng', 'Nhận biết ba dấu thanh còn lại.', [
        C('Dấu hỏi giống nét móc, dấu ngã giống làn sóng, dấu nặng là một chấm nhỏ dưới chữ.'),
        E('Ví dụ', 'hỏi (dấu hỏi), vẽ (dấu ngã), mẹ (dấu nặng).')
      ], [
        MC('Tiếng “mẹ” có dấu gì?', ['Dấu nặng', 'Dấu hỏi', 'Dấu ngã'], 0, 'Tiếng mẹ mang dấu nặng.'),
        MC('Tiếng “hỏi” có dấu gì?', ['Dấu hỏi', 'Dấu ngã', 'Dấu sắc'], 0, 'Tiếng hỏi mang dấu hỏi.'),
        FILL('Tiếng “vẽ” có dấu __.', ['ngã'], 'Tiếng vẽ mang dấu ngã.'),
        TF('Dấu nặng là một chấm nhỏ đặt dưới chữ.', true, 'Dấu nặng là một chấm nhỏ dưới chữ.'),
        MC('Tiếng nào có dấu hỏi?', ['cỏ', 'cá', 'cà'], 0, 'Tiếng cỏ mang dấu hỏi.')
      ]),
      L('Ghép âm thành tiếng', 'Ghép âm đầu với vần để tạo tiếng.', [
        C('Bé ghép âm đầu với vần rồi thêm dấu thanh để được tiếng có nghĩa.'),
        E('Ví dụ', 'Ghép b với à được bà.')
      ], [
        MC('Ghép “b” với “à” được tiếng gì?', ['bà', 'bá', 'bả'], 0, 'b + à = bà.'),
        FILL('Ghép “m” với “ẹ” được tiếng __.', ['mẹ'], 'm + ẹ = mẹ.'),
        MC('Tiếng “hoa” có âm đầu là gì?', ['h', 'o', 'a'], 0, 'Tiếng hoa bắt đầu bằng h.'),
        MATCH('Nối âm đầu với tiếng phù hợp.', [['b', 'bò'], ['c', 'cá'], ['đ', 'đi']], 'bò bắt đầu bằng b, cá bắt đầu bằng c, đi bắt đầu bằng đ.'),
        ORDER('Sắp xếp các tiếng thành câu đúng.', ['Bé', 'đi', 'học'], 'Câu đúng là: Bé đi học.')
      ]),
      L('Phân biệt l/n, s/x', 'Viết đúng các từ có l/n và s/x.', [
        C('Bé đọc to từng từ để nghe rõ âm đầu, rồi viết đúng chữ l hay n, s hay x.'),
        E('Ví dụ', 'con nai, quả xoài, hoa sen.')
      ], [
        MC('Từ nào viết đúng?', ['con nai', 'con lai', 'con nại'], 0, 'Con nai viết bằng n.'),
        MC('Từ nào viết đúng?', ['quả xoài', 'quả soài', 'quả xoại'], 0, 'Quả xoài viết bằng x.'),
        FILL('Điền l hoặc n: con __ai.', ['n'], 'Con nai viết bằng n.'),
        TF('Từ “hoa sen” viết đúng chính tả.', true, 'Hoa sen viết bằng s.'),
        MC('Từ nào bắt đầu bằng âm s?', ['sông', 'núi', 'làng'], 0, 'Sông bắt đầu bằng s.')
      ])
    ])
  ]);

  /* ================= TIẾNG VIỆT 1 – HK2 ================= */
  add(1, 'tiengviet', 2, [
    T('Kể chuyện và viết câu', '🗨️', 'Đọc hiểu truyện ngắn, đặt câu hỏi, viết câu theo tranh.', [
      L('Kể lại câu chuyện ngắn', 'Đọc truyện và kể lại theo thứ tự.', [
        PASSAGE('Thỏ con đi vào rừng tìm cà rốt. Thỏ đào mãi mà không thấy. Bỗng một bạn sóc nhỏ đến đưa cho thỏ một củ cà rốt. Thỏ cảm ơn bạn rồi vui vẻ về nhà.'),
        TIP('Bé kể lại theo thứ tự: mở đầu, việc xảy ra, kết thúc.')
      ], [
        MC('Thỏ con đi đâu?', ['Vào rừng', 'Ra biển', 'Lên núi'], 0, 'Thỏ con đi vào rừng.', { passage: 'Thỏ con đi vào rừng tìm cà rốt. Thỏ đào mãi mà không thấy. Bỗng một bạn sóc nhỏ đến đưa cho thỏ một củ cà rốt. Thỏ cảm ơn bạn rồi vui vẻ về nhà.' }),
        MC('Thỏ con tìm gì?', ['Cà rốt', 'Cá', 'Bóng'], 0, 'Thỏ con tìm cà rốt.', { passage: 'Thỏ con đi vào rừng tìm cà rốt. Thỏ đào mãi mà không thấy. Bỗng một bạn sóc nhỏ đến đưa cho thỏ một củ cà rốt. Thỏ cảm ơn bạn rồi vui vẻ về nhà.' }),
        MC('Ai đã giúp thỏ con?', ['Bạn sóc', 'Bạn mèo', 'Bạn gà'], 0, 'Bạn sóc đã đưa cà rốt cho thỏ.', { passage: 'Thỏ con đi vào rừng tìm cà rốt. Thỏ đào mãi mà không thấy. Bỗng một bạn sóc nhỏ đến đưa cho thỏ một củ cà rốt. Thỏ cảm ơn bạn rồi vui vẻ về nhà.' }),
        TF('Thỏ con cảm ơn bạn sóc.', true, 'Cuối truyện, thỏ cảm ơn bạn.', { passage: 'Thỏ con đi vào rừng tìm cà rốt. Thỏ đào mãi mà không thấy. Bỗng một bạn sóc nhỏ đến đưa cho thỏ một củ cà rốt. Thỏ cảm ơn bạn rồi vui vẻ về nhà.' }),
        FILL('Thỏ con vui vẻ về __.', ['nhà'], 'Thỏ con vui vẻ về nhà.')
      ]),
      L('Câu hỏi và câu kể', 'Phân biệt câu hỏi với câu kể.', [
        C('Câu hỏi dùng để hỏi và kết thúc bằng dấu chấm hỏi. Câu kể dùng để kể lại sự việc và kết thúc bằng dấu chấm.'),
        E('Ví dụ', 'Bé có khỏe không? (câu hỏi) — Bé rất khỏe. (câu kể)')
      ], [
        MC('Câu nào là câu hỏi?', ['Bé có khỏe không?', 'Bé đi học.', 'Bé rất ngoan.'], 0, 'Câu có dấu chấm hỏi và từ để hỏi là câu hỏi.'),
        MC('Cuối câu hỏi dùng dấu gì?', ['Dấu chấm hỏi', 'Dấu chấm', 'Dấu phẩy'], 0, 'Câu hỏi kết thúc bằng dấu chấm hỏi.'),
        FILL('Điền dấu câu cuối câu: “Bạn tên là gì__”', ['?', 'dấu chấm hỏi'], 'Đây là câu hỏi nên dùng dấu chấm hỏi.'),
        TF('Câu kể thường kết thúc bằng dấu chấm.', true, 'Câu kể kết thúc bằng dấu chấm.'),
        ORDER('Sắp xếp thành câu kể.', ['Em', 'là', 'học sinh'], 'Câu đúng là: Em là học sinh.')
      ]),
      L('Viết câu theo tranh', 'Quan sát tranh và chọn câu phù hợp.', [
        C('Bé nhìn tranh, xác định ai, làm gì rồi viết thành câu đầy đủ.'),
        E('Ví dụ', 'Tranh vẽ bé tưới cây → Bé tưới cây.')
      ], [
        MC('Tranh vẽ bé đang tưới cây. Câu nào phù hợp?', ['Bé tưới cây.', 'Bé ăn cơm.', 'Bé đi ngủ.'], 0, 'Tranh vẽ bé tưới cây nên chọn câu Bé tưới cây.'),
        MC('Tranh vẽ mặt trời chiếu sáng. Câu nào phù hợp?', ['Mặt trời tỏa sáng.', 'Mặt trời đang mưa.', 'Mặt trời biết chạy.'], 0, 'Mặt trời chiếu sáng nên tỏa sáng.'),
        FILL('Bé __ răng mỗi tối.', ['đánh'], 'Bé đánh răng mỗi tối.'),
        TF('Câu “Con mèo đang ngủ.” là câu kể.', true, 'Câu kể lại sự việc con mèo đang ngủ.'),
        MATCH('Nối tranh với câu phù hợp.', [['🐟', 'Cá bơi dưới nước'], ['🐦', 'Chim hót trên cành'], ['🌻', 'Hoa hướng dương nở']], 'Cá bơi dưới nước, chim hót trên cành, hoa hướng dương nở.')
      ]),
      L('Luyện tập tổng hợp', 'Ôn lại cách viết câu và kể chuyện.', [
        C('Bé nhớ viết hoa chữ đầu câu, cuối câu có dấu chấm và kể chuyện theo đúng thứ tự.'),
        E('Ví dụ', 'Bé Na đi học. — chữ B viết hoa, cuối câu có dấu chấm.')
      ], [
        MC('Câu nào viết hoa đúng?', ['Bé Na đi học.', 'bé Na đi học.', 'Bé na đi học.'], 0, 'Chữ đầu câu và tên riêng phải viết hoa.'),
        ORDER('Sắp xếp các từ thành câu.', ['Mẹ', 'nấu', 'cơm'], 'Câu đúng là: Mẹ nấu cơm.'),
        FILL('Tiếng “trường” có âm đầu là __.', ['tr'], 'Tiếng trường bắt đầu bằng tr.'),
        TF('Đọc xong câu chuyện, bé nên kể lại theo thứ tự.', true, 'Kể theo thứ tự giúp người nghe hiểu câu chuyện.'),
        MC('Khi kể chuyện, bé nên kể thế nào?', ['Theo thứ tự sự việc', 'Kể lộn xộn', 'Chỉ kể tên nhân vật'], 0, 'Kể theo thứ tự sự việc giúp câu chuyện rõ ràng.')
      ])
    ])
  ]);
})();
