/* Chương trình lớp 2 – Toán & Tiếng Việt, HK1 + HK2 */
(function () {
  'use strict';
  const { C, E, TIP, LIST, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;

  window.HCM.curriculum.addUnits([
    /* ================= TOÁN LỚP 2 – HK1 ================= */
    {
      grade: 2, subject: 'toan', semester: 1,
      topics: [
        {
          title: 'Số và phép tính', icon: '🔢',
          description: 'Đọc, viết số có ba chữ số và cộng trừ có nhớ.',
          lessons: [
            {
              title: 'Số có ba chữ số',
              summary: 'Đọc, viết, so sánh số có ba chữ số.',
              content: [
                C('Số có ba chữ số gồm hàng trăm, hàng chục và hàng đơn vị.'),
                E('Ví dụ', 'Số 305 gồm 3 trăm, 0 chục, 5 đơn vị; đọc là "ba trăm linh năm".'),
                LIST(['427 gồm 4 trăm, 2 chục, 7 đơn vị.', 'Số liền sau của 999 là 1000.'])
              ],
              questions: [
                MC('Số 305 đọc là:', ['Ba trăm linh năm', 'Ba trăm năm mươi', 'Ba mươi lăm'], 0, '305 gồm 3 trăm, 0 chục, 5 đơn vị nên đọc là ba trăm linh năm.'),
                FILL('Số gồm 4 trăm, 2 chục, 7 đơn vị là số __', '427', 'Viết lần lượt hàng trăm, chục, đơn vị: 427.'),
                ORDER('Sắp xếp các số từ bé đến lớn.', ['445', '456', '465'], 'So sánh hàng chục: 445 < 456 < 465.'),
                TF('999 lớn hơn 1000.', false, '1000 là số có bốn chữ số nên lớn hơn 999.')
              ]
            },
            {
              title: 'Cộng, trừ có nhớ',
              summary: 'Thực hiện phép cộng, trừ trong phạm vi 100 có nhớ.',
              content: [
                C('Khi cộng hoặc trừ có nhớ, bé nhớ thêm 1 vào hàng chục (khi cộng) hoặc mượn 1 từ hàng chục (khi trừ).'),
                E('Ví dụ', '38 + 27: 8 + 7 = 15, viết 5 nhớ 1; 3 + 2 + 1 = 6. Vậy 38 + 27 = 65.'),
                TIP('Đặt tính thẳng hàng rồi tính từ hàng đơn vị.')
              ],
              questions: [
                FILL('38 + 27 = __', '65', '8 + 7 = 15 viết 5 nhớ 1; 3 + 2 + 1 = 6, kết quả 65.'),
                FILL('72 − 48 = __', '24', '2 không trừ được 8, mượn 1 chục: 12 − 8 = 4; 6 − 4 = 2.'),
                MC('54 + 29 = ?', ['73', '83', '93'], 1, '4 + 9 = 13 viết 3 nhớ 1; 5 + 2 + 1 = 8. Kết quả 83.'),
                MC('Có 46 quả trứng, thêm 35 quả nữa. Có tất cả bao nhiêu quả trứng?', ['71', '81', '91'], 1, '46 + 35 = 81 quả trứng.')
              ]
            }
          ]
        },
        {
          title: 'Đo lường và hình học', icon: '📏',
          description: 'Đơn vị đo độ dài và các hình đã học.',
          lessons: [
            {
              title: 'Đơn vị đo độ dài',
              summary: 'Quan hệ giữa mét, đề-xi-mét, xăng-ti-mét.',
              content: [
                C('Các đơn vị đo độ dài bé đã học: xăng-ti-mét (cm), đề-xi-mét (dm), mét (m).'),
                E('Ví dụ', '1 m = 10 dm = 100 cm.'),
                LIST(['1 dm = 10 cm.', 'Mét thường dùng để đo chiều dài phòng học, sân trường.']),
                TIP('Chọn đơn vị đo phù hợp với vật cần đo.')
              ],
              questions: [
                MC('1 m bằng bao nhiêu xăng-ti-mét?', ['10 cm', '100 cm', '1000 cm'], 1, '1 m = 100 cm.'),
                FILL('5 dm = __ cm', '50', '1 dm = 10 cm nên 5 dm = 50 cm.'),
                MC('Chiếc bút chì dài khoảng:', ['18 cm', '18 m', '18 dm'], 0, 'Bút chì dài khoảng 18 cm.'),
                TF('1 m = 10 dm.', true, 'Một mét bằng mười đề-xi-mét.')
              ]
            },
            {
              title: 'Hình tam giác, tứ giác, hình chữ nhật',
              summary: 'Nhận biết các hình qua số cạnh, góc.',
              content: [
                C('Hình tam giác có 3 cạnh. Hình tứ giác có 4 cạnh. Hình chữ nhật và hình vuông đều có 4 góc vuông.'),
                E('Ví dụ', 'Hình vuông có 4 cạnh bằng nhau và 4 góc vuông.'),
                LIST(['Hình tam giác: 3 cạnh, 3 góc.', 'Hình tứ giác: 4 cạnh, 4 góc.', 'Hình chữ nhật: 4 góc vuông, hai cặp cạnh đối bằng nhau.'])
              ],
              questions: [
                MC('Hình có 4 cạnh bằng nhau và 4 góc vuông là:', ['hình vuông', 'hình tam giác', 'hình chữ nhật'], 0, 'Đó là đặc điểm của hình vuông.'),
                TF('Hình tam giác có 3 cạnh.', true, 'Tam giác luôn có 3 cạnh.'),
                MATCH('Nối hình với đặc điểm của hình đó.', [['Tam giác', '3 cạnh'], ['Tứ giác', '4 cạnh'], ['Hình vuông', '4 cạnh bằng nhau']], 'Tam giác có 3 cạnh; tứ giác có 4 cạnh; hình vuông có 4 cạnh bằng nhau.'),
                MC('Hình chữ nhật có mấy góc vuông?', ['3', '4', '5'], 1, 'Hình chữ nhật có 4 góc vuông.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TOÁN LỚP 2 – HK2 ================= */
    {
      grade: 2, subject: 'toan', semester: 2,
      topics: [
        {
          title: 'Phép nhân, phép chia', icon: '✖️',
          description: 'Học bảng nhân, bảng chia 2, 3, 4, 5 và giải toán.',
          lessons: [
            {
              title: 'Bảng nhân 2, 3, 4, 5',
              summary: 'Học thuộc các bảng nhân đến 5.',
              content: [
                C('Phép nhân là phép cộng nhiều số bằng nhau. Ví dụ 3 × 4 nghĩa là 3 được lấy 4 lần.'),
                E('Ví dụ', '2 × 4 = 2 + 2 + 2 + 2 = 8.'),
                LIST(['2 × 5 = 10', '3 × 6 = 18', '5 × 3 = 15'])
              ],
              questions: [
                FILL('2 × 4 = __', '8', '2 × 4 = 8.'),
                FILL('5 × 3 = __', '15', '5 × 3 = 15.'),
                FILL('3 × 6 = __', '18', '3 × 6 = 18.'),
                MC('Mỗi hộp có 4 chiếc bút. 5 hộp có bao nhiêu chiếc bút?', ['16', '20', '24'], 1, '4 × 5 = 20 chiếc bút.')
              ]
            },
            {
              title: 'Bảng chia 2, 3, 4, 5',
              summary: 'Học bảng chia và mối quan hệ với phép nhân.',
              content: [
                C('Phép chia là chia đều một số thành các phần bằng nhau.'),
                E('Ví dụ', '10 : 2 = 5 vì 5 × 2 = 10.'),
                TIP('Từ một phép nhân, bé có thể viết được hai phép chia.')
              ],
              questions: [
                FILL('10 : 2 = __', '5', 'Vì 5 × 2 = 10 nên 10 : 2 = 5.'),
                FILL('15 : 5 = __', '3', 'Vì 3 × 5 = 15 nên 15 : 5 = 3.'),
                FILL('18 : 3 = __', '6', 'Vì 6 × 3 = 18 nên 18 : 3 = 6.'),
                MC('Có 20 quả cam chia đều vào 4 rổ. Mỗi rổ có bao nhiêu quả?', ['4', '5', '6'], 1, '20 : 4 = 5 quả cam.')
              ]
            },
            {
              title: 'Bài toán có lời văn',
              summary: 'Chọn phép nhân hoặc phép chia phù hợp.',
              content: [
                C('Bé đọc đề, tìm từ khóa: "mỗi" thường đi với phép nhân hoặc chia; "chia đều" thường dùng phép chia.'),
                E('Ví dụ', 'Mỗi bạn có 3 quyển vở, 6 bạn có 3 × 6 = 18 quyển vở.'),
                TIP('Viết phép tính rồi trả lời đầy đủ đơn vị.')
              ],
              questions: [
                MC('Mỗi bạn có 3 quyển vở. 6 bạn có bao nhiêu quyển vở?', ['9', '18', '24'], 1, '3 × 6 = 18 quyển vở.'),
                FILL('12 cái kẹo chia đều cho 3 bạn. Mỗi bạn được __ cái kẹo.', '4', '12 : 3 = 4 cái kẹo.'),
                TF('6 × 2 = 3 × 4.', true, '6 × 2 = 12 và 3 × 4 = 12.'),
                MC('5 hộp, mỗi hộp có 3 chiếc bánh. Có tất cả bao nhiêu chiếc bánh?', ['8', '15', '18'], 1, '5 × 3 = 15 chiếc bánh.')
              ]
            }
          ]
        },
        {
          title: 'Tiền Việt Nam và thời gian', icon: '🕒',
          description: 'Làm quen với tiền Việt Nam và cách xem đồng hồ.',
          lessons: [
            {
              title: 'Tiền Việt Nam',
              summary: 'Nhận biết mệnh giá và tính tiền đơn giản.',
              content: [
                C('Tiền Việt Nam gồm nhiều mệnh giá: 1.000 đồng, 2.000 đồng, 5.000 đồng, 10.000 đồng…'),
                E('Ví dụ', 'Tờ 10.000 đồng đổi được 2 tờ 5.000 đồng.'),
                LIST(['5.000 + 5.000 = 10.000 đồng', '20.000 − 8.000 = 12.000 đồng'])
              ],
              questions: [
                MC('Tờ 10.000 đồng đổi được mấy tờ 5.000 đồng?', ['1 tờ', '2 tờ', '3 tờ'], 1, '5.000 + 5.000 = 10.000 nên được 2 tờ.'),
                FILL('Mua 2 quyển vở, mỗi quyển 5.000 đồng. Hết __ đồng.', ['10000', '10.000', '10 000'], '5.000 × 2 = 10.000 đồng.'),
                MC('Có 20.000 đồng, mua bút hết 8.000 đồng. Còn lại bao nhiêu?', ['8.000 đồng', '12.000 đồng', '18.000 đồng'], 1, '20.000 − 8.000 = 12.000 đồng.'),
                MC('Tờ tiền nào có mệnh giá lớn nhất?', ['1.000 đồng', '5.000 đồng', '10.000 đồng'], 2, '10.000 đồng lớn nhất trong ba mệnh giá đã cho.')
              ]
            },
            {
              title: 'Xem đồng hồ',
              summary: 'Đọc giờ đúng và giờ hơn.',
              content: [
                C('Một ngày có 24 giờ. Trên đồng hồ, kim ngắn chỉ giờ, kim dài chỉ phút.'),
                E('Ví dụ', 'Kim ngắn chỉ số 3, kim dài chỉ số 12 là 3 giờ đúng.'),
                TIP('7 giờ tối còn viết là 19 giờ theo cách tính 24 giờ.')
              ],
              questions: [
                MC('Kim ngắn chỉ số 3, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', ['3 giờ', '12 giờ', '6 giờ'], 0, 'Kim dài chỉ 12 là giờ đúng, kim ngắn chỉ 3 nên là 3 giờ.'),
                FILL('Một ngày có __ giờ.', '24', 'Một ngày có 24 giờ.'),
                MC('7 giờ tối còn được viết là:', ['17 giờ', '19 giờ', '7 giờ'], 1, '7 + 12 = 19 giờ.'),
                TF('Lúc 8 giờ 15 phút, kim dài chỉ số 3.', true, 'Mỗi số trên đồng hồ ứng với 5 phút, số 3 là 15 phút.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 2 – HK1 ================= */
    {
      grade: 2, subject: 'tiengviet', semester: 1,
      topics: [
        {
          title: 'Từ ngữ và câu', icon: '🗣️',
          description: 'Phân loại từ và câu kiểu Ai là gì?',
          lessons: [
            {
              title: 'Từ chỉ sự vật, hoạt động, đặc điểm',
              summary: 'Phân biệt ba nhóm từ quen thuộc.',
              content: [
                C('Từ chỉ sự vật gọi tên người, vật. Từ chỉ hoạt động nói về việc làm. Từ chỉ đặc điểm nói về màu sắc, hình dáng, tính nết.'),
                E('Ví dụ', 'Bàn (sự vật) – chạy (hoạt động) – cao (đặc điểm).'),
                LIST(['Sự vật: bàn, ghế, mèo, hoa.', 'Hoạt động: chạy, nhảy, đọc.', 'Đặc điểm: xanh, cao, chăm chỉ.'])
              ],
              questions: [
                MC('Từ "chạy" chỉ gì?', ['hoạt động', 'sự vật', 'đặc điểm'], 0, 'Chạy là hoạt động.'),
                MATCH('Nối từ với nhóm phù hợp.', [['xanh', 'đặc điểm'], ['bàn', 'sự vật'], ['nhảy', 'hoạt động']], 'Xanh là đặc điểm; bàn là sự vật; nhảy là hoạt động.'),
                MC('Từ nào chỉ đặc điểm?', ['cao', 'đi', 'bàn'], 0, 'Cao là đặc điểm.'),
                FILL('Trong câu "Bông hoa thơm ngát", từ chỉ đặc điểm là __', 'thơm ngát', 'Thơm ngát nói về mùi hương của hoa.')
              ]
            },
            {
              title: 'Câu kiểu Ai là gì?',
              summary: 'Nhận biết và đặt câu giới thiệu.',
              content: [
                C('Câu kiểu Ai là gì? dùng để giới thiệu, nhận định về người hoặc vật.'),
                E('Ví dụ', 'Lan là học sinh giỏi. → Ai? Lan. Là gì? học sinh giỏi.'),
                TIP('Trong câu kiểu này thường có từ "là".')
              ],
              questions: [
                MC('Câu nào thuộc kiểu "Ai là gì?"', ['Lan là học sinh giỏi.', 'Lan đang học bài.', 'Lan rất chăm chỉ.'], 0, 'Câu có từ "là" giới thiệu Lan là học sinh giỏi.'),
                ORDER('Sắp xếp các từ thành câu đúng.', ['Bố em', 'là', 'bác sĩ'], 'Câu đúng là: Bố em là bác sĩ.'),
                TF('Câu "Mẹ em là giáo viên." thuộc kiểu Ai là gì?', true, 'Câu giới thiệu nghề nghiệp của mẹ.'),
                FILL('Điền từ còn thiếu: "Bố em __ bác sĩ."', 'là', 'Câu kiểu Ai là gì? dùng từ "là".')
              ]
            }
          ]
        },
        {
          title: 'Đọc hiểu', icon: '📖',
          description: 'Đọc hai đoạn văn ngắn và trả lời câu hỏi.',
          lessons: [
            {
              title: 'Chú mèo Mướp',
              summary: 'Đọc hiểu đoạn văn tả chú mèo.',
              content: [
                PASSAGE('Nhà em có một chú mèo tên là Mướp. Bộ lông của Mướp vàng óng như tia nắng. Mỗi buổi sáng, Mướp nằm sưởi nắng trên hiên nhà. Khi em đi học về, Mướp chạy ra cửa, kêu "meo meo" như chào em.'),
                C('Bé đọc đoạn văn, chú ý các chi tiết tả chú mèo Mướp.'),
                TIP('Hình ảnh so sánh "vàng óng như tia nắng" giúp bé hình dung màu lông của Mướp.')
              ],
              questions: [
                MC('Bộ lông của Mướp có màu gì?', ['vàng óng', 'màu đen', 'màu trắng'], 0, 'Đoạn văn nói bộ lông vàng óng như tia nắng.', { passage: 'Nhà em có một chú mèo tên là Mướp. Bộ lông của Mướp vàng óng như tia nắng. Mỗi buổi sáng, Mướp nằm sưởi nắng trên hiên nhà. Khi em đi học về, Mướp chạy ra cửa, kêu "meo meo" như chào em.' }),
                MC('Mỗi buổi sáng, Mướp làm gì?', ['nằm sưởi nắng trên hiên nhà', 'bắt chuột ngoài vườn', 'ngủ trong gầm bàn'], 0, 'Đoạn văn nói Mướp nằm sưởi nắng trên hiên nhà.', { passage: 'Nhà em có một chú mèo tên là Mướp. Bộ lông của Mướp vàng óng như tia nắng. Mỗi buổi sáng, Mướp nằm sưởi nắng trên hiên nhà. Khi em đi học về, Mướp chạy ra cửa, kêu "meo meo" như chào em.' }),
                MC('Khi em đi học về, Mướp làm gì?', ['chạy ra cửa chào em', 'nằm ngủ', 'bỏ đi đâu mất'], 0, 'Mướp chạy ra cửa kêu meo meo như chào em.', { passage: 'Nhà em có một chú mèo tên là Mướp. Bộ lông của Mướp vàng óng như tia nắng. Mỗi buổi sáng, Mướp nằm sưởi nắng trên hiên nhà. Khi em đi học về, Mướp chạy ra cửa, kêu "meo meo" như chào em.' }),
                TF('Mướp là con chó.', false, 'Đoạn văn nói về chú mèo Mướp.', { passage: 'Nhà em có một chú mèo tên là Mướp. Bộ lông của Mướp vàng óng như tia nắng. Mỗi buổi sáng, Mướp nằm sưởi nắng trên hiên nhà. Khi em đi học về, Mướp chạy ra cửa, kêu "meo meo" như chào em.' })
              ]
            },
            {
              title: 'Vườn rau của bà',
              summary: 'Đọc hiểu đoạn văn về vườn rau.',
              content: [
                PASSAGE('Sau nhà bà có một vườn rau nhỏ. Bà trồng cải xanh, cà chua và mấy luống hành. Sáng nào bà cũng tưới nước cho rau. Những lá cải xanh mướt dưới nắng sớm. Em thích nhất là được hái cà chua chín đỏ cùng bà.'),
                C('Bé đọc đoạn văn và trả lời câu hỏi về vườn rau của bà.'),
                E('Từ chỉ màu sắc: xanh mướt, chín đỏ.')
              ],
              questions: [
                MC('Bà trồng những loại rau gì?', ['cải xanh, cà chua, hành', 'bắp cải, cà rốt, khoai', 'lúa, ngô, đậu'], 0, 'Đoạn văn nói bà trồng cải xanh, cà chua và mấy luống hành.', { passage: 'Sau nhà bà có một vườn rau nhỏ. Bà trồng cải xanh, cà chua và mấy luống hành. Sáng nào bà cũng tưới nước cho rau. Những lá cải xanh mướt dưới nắng sớm. Em thích nhất là được hái cà chua chín đỏ cùng bà.' }),
                MC('Bà tưới nước cho rau khi nào?', ['sáng nào cũng tưới', 'chiều nào cũng tưới', 'chỉ tưới cuối tuần'], 0, 'Đoạn văn nói sáng nào bà cũng tưới nước cho rau.', { passage: 'Sau nhà bà có một vườn rau nhỏ. Bà trồng cải xanh, cà chua và mấy luống hành. Sáng nào bà cũng tưới nước cho rau. Những lá cải xanh mướt dưới nắng sớm. Em thích nhất là được hái cà chua chín đỏ cùng bà.' }),
                MC('Em thích nhất điều gì?', ['được hái cà chua cùng bà', 'được tưới rau một mình', 'được bán rau'], 0, 'Câu cuối cho biết em thích được hái cà chua chín đỏ cùng bà.', { passage: 'Sau nhà bà có một vườn rau nhỏ. Bà trồng cải xanh, cà chua và mấy luống hành. Sáng nào bà cũng tưới nước cho rau. Những lá cải xanh mướt dưới nắng sớm. Em thích nhất là được hái cà chua chín đỏ cùng bà.' }),
                TF('Vườn rau ở sau nhà bà.', true, 'Câu đầu tiên cho biết vườn rau ở sau nhà bà.', { passage: 'Sau nhà bà có một vườn rau nhỏ. Bà trồng cải xanh, cà chua và mấy luống hành. Sáng nào bà cũng tưới nước cho rau. Những lá cải xanh mướt dưới nắng sớm. Em thích nhất là được hái cà chua chín đỏ cùng bà.' })
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 2 – HK2 ================= */
    {
      grade: 2, subject: 'tiengviet', semester: 2,
      topics: [
        {
          title: 'Luyện từ và câu', icon: '✏️',
          description: 'Từ trái nghĩa và dấu câu.',
          lessons: [
            {
              title: 'Từ trái nghĩa',
              summary: 'Tìm từ có nghĩa ngược lại.',
              content: [
                C('Từ trái nghĩa là những từ có nghĩa ngược nhau.'),
                E('Ví dụ', 'cao – thấp, nóng – lạnh, vui – buồn.'),
                TIP('Bé có thể dùng cặp từ trái nghĩa để câu văn sinh động hơn.')
              ],
              questions: [
                MATCH('Nối các cặp từ trái nghĩa.', [['cao', 'thấp'], ['nóng', 'lạnh'], ['vui', 'buồn']], 'Cao – thấp; nóng – lạnh; vui – buồn là các cặp từ trái nghĩa.'),
                MC('Từ trái nghĩa với "mạnh" là:', ['yếu', 'khỏe', 'to'], 0, 'Mạnh trái nghĩa với yếu.'),
                FILL('Từ trái nghĩa với "đen" là __', 'trắng', 'Đen và trắng là hai màu trái ngược.'),
                MC('Cặp từ nào là từ trái nghĩa?', ['nhanh – chậm', 'nhanh – vội', 'chậm – từ từ'], 0, 'Nhanh và chậm có nghĩa trái ngược nhau.')
              ]
            },
            {
              title: 'Dấu chấm, dấu phẩy, dấu chấm hỏi',
              summary: 'Dùng đúng ba loại dấu câu quen thuộc.',
              content: [
                C('Dấu chấm kết thúc câu kể. Dấu chấm hỏi kết thúc câu hỏi. Dấu phẩy ngăn cách các từ, các ý.'),
                E('Ví dụ', 'Bạn có khỏe không? → câu hỏi. Em đi học. → câu kể.'),
                LIST(['Câu kể: Bầu trời xanh.', 'Câu hỏi: Bạn tên là gì?', 'Ngăn cách: Em thích đọc sách, vẽ tranh, hát.'])
              ],
              questions: [
                MC('Cuối câu kể dùng dấu gì?', ['dấu chấm', 'dấu chấm hỏi', 'dấu phẩy'], 0, 'Câu kể kết thúc bằng dấu chấm.'),
                FILL('Điền dấu thích hợp: "Bạn có khỏe không__"', ['?', 'dấu chấm hỏi'], 'Đây là câu hỏi nên dùng dấu chấm hỏi.'),
                TF('Dấu phẩy ngăn cách các từ cùng loại trong câu.', true, 'Dấu phẩy giúp câu rõ ràng hơn.'),
                MC('Câu nào là câu hỏi?', ['Mẹ đang nấu cơm.', 'Mẹ đang làm gì?', 'Mẹ nấu cơm rất ngon.'], 1, 'Câu có dấu chấm hỏi và hỏi thông tin là câu hỏi.')
              ]
            }
          ]
        },
        {
          title: 'Đọc hiểu và viết đoạn', icon: '📚',
          description: 'Đọc đoạn văn và sắp xếp câu thành đoạn.',
          lessons: [
            {
              title: 'Cây phượng',
              summary: 'Đọc hiểu đoạn văn tả cây phượng.',
              content: [
                PASSAGE('Sân trường em có một cây phượng già. Mùa hè, phượng nở đỏ rực như một chiếc ô khổng lồ. Tiếng ve kêu râm ran trong vòm lá. Dưới gốc phượng, chúng em chơi nhảy dây, đọc truyện. Cây phượng là người bạn thân thiết của cả lớp.'),
                C('Bé đọc đoạn văn, chú ý hình ảnh so sánh và hoạt động của các bạn.'),
                TIP('Hình ảnh "đỏ rực như một chiếc ô khổng lồ" tả hoa phượng nở rất nhiều.')
              ],
              questions: [
                MC('Hoa phượng nở màu gì?', ['đỏ rực', 'vàng tươi', 'tím biếc'], 0, 'Đoạn văn nói phượng nở đỏ rực.', { passage: 'Sân trường em có một cây phượng già. Mùa hè, phượng nở đỏ rực như một chiếc ô khổng lồ. Tiếng ve kêu râm ran trong vòm lá. Dưới gốc phượng, chúng em chơi nhảy dây, đọc truyện. Cây phượng là người bạn thân thiết của cả lớp.' }),
                MC('Tiếng gì kêu trong vòm lá?', ['tiếng ve', 'tiếng chim', 'tiếng gió'], 0, 'Đoạn văn có câu: Tiếng ve kêu râm ran trong vòm lá.', { passage: 'Sân trường em có một cây phượng già. Mùa hè, phượng nở đỏ rực như một chiếc ô khổng lồ. Tiếng ve kêu râm ran trong vòm lá. Dưới gốc phượng, chúng em chơi nhảy dây, đọc truyện. Cây phượng là người bạn thân thiết của cả lớp.' }),
                MC('Dưới gốc phượng, các bạn làm gì?', ['chơi nhảy dây, đọc truyện', 'học bài', 'tưới cây'], 0, 'Đoạn văn nói dưới gốc phượng chúng em chơi nhảy dây, đọc truyện.', { passage: 'Sân trường em có một cây phượng già. Mùa hè, phượng nở đỏ rực như một chiếc ô khổng lồ. Tiếng ve kêu râm ran trong vòm lá. Dưới gốc phượng, chúng em chơi nhảy dây, đọc truyện. Cây phượng là người bạn thân thiết của cả lớp.' }),
                TF('Cây phượng ở sân trường.', true, 'Câu đầu tiên cho biết cây phượng ở sân trường.', { passage: 'Sân trường em có một cây phượng già. Mùa hè, phượng nở đỏ rực như một chiếc ô khổng lồ. Tiếng ve kêu râm ran trong vòm lá. Dưới gốc phượng, chúng em chơi nhảy dây, đọc truyện. Cây phượng là người bạn thân thiết của cả lớp.' })
              ]
            },
            {
              title: 'Sắp xếp câu thành đoạn văn',
              summary: 'Sắp xếp các câu theo thứ tự hợp lí.',
              content: [
                C('Một đoạn văn gồm nhiều câu liên kết với nhau, sắp xếp theo thứ tự hợp lí.'),
                E('Ví dụ', 'Câu mở đầu giới thiệu sự việc, các câu sau kể tiếp diễn biến.'),
                TIP('Bé đọc các câu và tìm câu mở đầu, câu kết thúc trước.')
              ],
              questions: [
                ORDER('Sắp xếp các câu thành đoạn văn hợp lí.', ['Sáng sớm, em cùng bố ra vườn.', 'Bố tưới nước cho luống rau.', 'Em nhổ cỏ giúp bố.', 'Hai bố con vui vẻ trở về nhà.'], 'Đoạn văn nên bắt đầu buổi sáng ra vườn, sau đó tưới rau, nhổ cỏ rồi trở về nhà.'),
                MC('Câu nào nên mở đầu đoạn văn?', ['Sáng sớm, em cùng bố ra vườn.', 'Hai bố con vui vẻ trở về nhà.', 'Em nhổ cỏ giúp bố.'], 0, 'Câu giới thiệu thời gian, sự việc nên đứng đầu.'),
                TF('Các câu trong đoạn văn cần được sắp xếp theo thứ tự hợp lí.', true, 'Đoạn văn cần mạch lạc, dễ hiểu.'),
                FILL('Đoạn văn gồm nhiều câu được sắp xếp theo thứ tự __', ['hợp lí', 'logic', 'hợp lý'], 'Các câu cần theo thứ tự hợp lí để đoạn văn rõ nghĩa.')
              ]
            }
          ]
        }
      ]
    }
  ]);
})();
