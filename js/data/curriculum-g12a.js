/* Chương trình lớp 1 – Toán & Tiếng Việt, HK1 + HK2 */
(function () {
  'use strict';
  const { C, E, TIP, LIST, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;

  window.HCM.curriculum.addUnits([
    /* ================= TOÁN LỚP 1 – HK1 ================= */
    {
      grade: 1, subject: 'toan', semester: 1,
      topics: [
        {
          title: 'Số và phép đếm', icon: '🔢',
          description: 'Bé làm quen với các số từ 1 đến 10 và cách so sánh.',
          lessons: [
            {
              title: 'Các số từ 1 đến 5',
              summary: 'Đếm, đọc và viết các số từ 1 đến 5.',
              content: [
                C('Bé hãy nhìn quanh mình: một chiếc bút, hai bàn tay, ba quả bóng… Mỗi đồ vật đều gắn với một số.'),
                LIST(['Các số từ 1 đến 5 được viết là: 1, 2, 3, 4, 5.', 'Khi đếm, bé chỉ tay vào từng đồ vật và đọc số theo thứ tự.', 'Số đứng sau lớn hơn số đứng trước.']),
                E('Ví dụ', 'Có 🍎🍎🍎 là 3 quả táo. Bé viết số 3.')
              ],
              questions: [
                MC('Có bao nhiêu quả táo? 🍎🍎🍎', ['2', '3', '4'], 1, 'Bé đếm được 3 quả táo nên chọn số 3.'),
                FILL('Điền số còn thiếu: 1, 2, __, 4, 5', '3', 'Sau số 2 là số 3, trước số 4 là số 3.'),
                MC('Số nào bé hơn 4?', ['5', '2', '4'], 1, 'Số 2 đứng trước số 4 nên bé hơn 4.'),
                ORDER('Sắp xếp các số theo thứ tự từ bé đến lớn.', ['1', '2', '3'], 'Thứ tự đúng là 1, 2, 3.')
              ]
            },
            {
              title: 'Các số từ 6 đến 10',
              summary: 'Đếm thành thạo các số từ 6 đến 10.',
              content: [
                C('Sau số 5 là các số 6, 7, 8, 9, 10. Bé hãy đếm thêm từng ngón tay để nhớ nhé.'),
                E('Ví dụ', 'Có ⭐⭐⭐⭐⭐⭐⭐ là 7 ngôi sao. Bé viết số 7.'),
                TIP('Khi đếm, mỗi đồ vật chỉ đếm một lần. Đếm xong bé đọc số cuối cùng.')
              ],
              questions: [
                MC('Có bao nhiêu ngôi sao? ⭐⭐⭐⭐⭐⭐⭐', ['6', '7', '8'], 1, 'Đếm từ 1 đến 7 được 7 ngôi sao.'),
                FILL('Điền số còn thiếu: 6, 7, 8, __, 10', '9', 'Sau số 8 là số 9.'),
                TF('Số 10 lớn hơn số 9.', true, 'Trên tia số, 10 đứng sau 9 nên 10 lớn hơn 9.'),
                MC('Số nào lớn nhất trong các số 6, 9, 7?', ['6', '7', '9'], 2, 'Số 9 lớn nhất vì đứng sau các số còn lại.')
              ]
            },
            {
              title: 'So sánh các số trong phạm vi 10',
              summary: 'Dùng dấu >, <, = để so sánh hai số.',
              content: [
                C('Để so sánh hai số, bé nhớ: dấu > có miệng rộng quay về số lớn hơn, dấu < quay về số bé hơn.'),
                E('Ví dụ', '7 > 5 vì 7 lớn hơn 5. 4 = 4 vì hai số bằng nhau.'),
                LIST(['7 > 5', '3 < 8', '6 = 6'])
              ],
              questions: [
                MC('Điền dấu thích hợp: 7 __ 5', ['>', '<', '='], 0, '7 lớn hơn 5 nên điền dấu >.'),
                MC('Số lớn nhất trong các số 3, 8, 6 là:', ['3', '6', '8'], 2, '8 lớn hơn 3 và 6 nên là số lớn nhất.'),
                FILL('Số liền sau của 9 là __', '10', 'Đếm thêm 1 từ 9 ta được 10.'),
                MATCH('Nối phép tính với kết quả đúng.', [['2 + 1', '3'], ['4 + 2', '6'], ['5 + 3', '8']], '2 + 1 = 3; 4 + 2 = 6; 5 + 3 = 8.')
              ]
            }
          ]
        },
        {
          title: 'Phép cộng, phép trừ', icon: '➕',
          description: 'Làm quen phép cộng, phép trừ trong phạm vi 10.',
          lessons: [
            {
              title: 'Phép cộng trong phạm vi 5',
              summary: 'Hiểu phép cộng là thêm vào.',
              content: [
                C('Phép cộng là gộp hai nhóm lại với nhau. Dấu cộng viết là +.'),
                E('Ví dụ', 'Có 2 chấm tròn, thêm 1 chấm tròn nữa là 3 chấm tròn. Ta viết: 2 + 1 = 3.'),
                TIP('Bé có thể dùng ngón tay để đếm khi mới học phép cộng.')
              ],
              questions: [
                FILL('2 + 1 = __', '3', '2 thêm 1 là 3.'),
                FILL('3 + 2 = __', '5', '3 thêm 2 là 5.'),
                MC('Lan có 2 cái kẹo, mẹ cho thêm 1 cái. Lan có mấy cái kẹo?', ['2', '3', '4'], 1, '2 + 1 = 3 cái kẹo.'),
                MATCH('Nối phép cộng với kết quả.', [['1 + 1', '2'], ['2 + 3', '5'], ['1 + 2', '3']], '1 + 1 = 2; 2 + 3 = 5; 1 + 2 = 3.')
              ]
            },
            {
              title: 'Phép trừ trong phạm vi 5',
              summary: 'Hiểu phép trừ là bớt đi.',
              content: [
                C('Phép trừ là bớt đi một số đồ vật. Dấu trừ viết là −.'),
                E('Ví dụ', 'Có 5 quả bóng, bay mất 2 quả, còn 3 quả. Ta viết: 5 − 2 = 3.'),
                LIST(['5 − 1 = 4', '5 − 3 = 2', '4 − 2 = 2'])
              ],
              questions: [
                FILL('5 − 2 = __', '3', '5 bớt 2 còn 3.'),
                TF('3 − 3 = 0.', true, 'Lấy hết 3 đồ vật thì không còn đồ vật nào.'),
                MC('Có 4 quả bóng, bay mất 1 quả. Còn lại mấy quả?', ['2', '3', '4'], 1, '4 − 1 = 3 quả bóng.'),
                FILL('4 − 1 = __', '3', '4 bớt 1 còn 3.')
              ]
            },
            {
              title: 'Cộng, trừ trong phạm vi 10',
              summary: 'Tính cộng trừ các số đến 10.',
              content: [
                C('Bé đã biết cộng trừ đến 5. Bây giờ bé làm quen với các phép tính đến 10.'),
                E('Ví dụ', '6 + 3 = 9 và 10 − 4 = 6.'),
                TIP('Có thể đếm tiếp hoặc đếm lùi để tìm kết quả nhanh hơn.')
              ],
              questions: [
                FILL('6 + 3 = __', '9', '6 thêm 3 là 9.'),
                FILL('10 − 4 = __', '6', '10 bớt 4 còn 6.'),
                MC('5 + 4 = ?', ['8', '9', '10'], 1, '5 + 4 = 9.'),
                MC('Có 8 con chim, 3 con bay đi. Còn lại mấy con?', ['4', '5', '6'], 1, '8 − 3 = 5 con chim.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TOÁN LỚP 1 – HK2 ================= */
    {
      grade: 1, subject: 'toan', semester: 2,
      topics: [
        {
          title: 'Các số đến 100', icon: '💯',
          description: 'Nhận biết chục, đơn vị và so sánh các số đến 100.',
          lessons: [
            {
              title: 'Chục và đơn vị',
              summary: 'Hiểu số có hai chữ số gồm chục và đơn vị.',
              content: [
                C('Một chục bằng 10 đơn vị. Số có hai chữ số gồm số chục và số đơn vị.'),
                E('Ví dụ', 'Số 14 gồm 1 chục và 4 đơn vị, vì 10 + 4 = 14.'),
                LIST(['2 chục và 5 đơn vị là 25.', '3 chục và 0 đơn vị là 30.'])
              ],
              questions: [
                MC('Số 14 gồm mấy chục và mấy đơn vị?', ['1 chục và 4 đơn vị', '4 chục và 1 đơn vị', '1 chục và 1 đơn vị'], 0, '14 = 10 + 4 nên có 1 chục và 4 đơn vị.'),
                FILL('2 chục và 5 đơn vị là số __', '25', '2 chục = 20, thêm 5 đơn vị được 25.'),
                MC('Số 30 gồm:', ['3 chục và 0 đơn vị', '0 chục và 3 đơn vị', '3 chục và 3 đơn vị'], 0, '30 = 30 + 0 nên gồm 3 chục và 0 đơn vị.'),
                FILL('1 chục và 8 đơn vị là số __', '18', '10 + 8 = 18.')
              ]
            },
            {
              title: 'So sánh các số đến 100',
              summary: 'So sánh số có hai chữ số.',
              content: [
                C('Khi so sánh hai số có hai chữ số, bé so sánh chữ số hàng chục trước. Nếu hàng chục bằng nhau thì so sánh hàng đơn vị.'),
                E('Ví dụ', '54 > 45 vì 5 chục lớn hơn 4 chục.'),
                TIP('Số có nhiều chữ số hơn thì lớn hơn: 100 > 99.')
              ],
              questions: [
                MC('Số lớn nhất trong các số 45, 54, 49 là:', ['45', '49', '54'], 2, '54 có 5 chục, lớn hơn 4 chục.'),
                TF('68 < 86.', true, '6 chục bé hơn 8 chục nên 68 bé hơn 86.'),
                ORDER('Sắp xếp các số từ bé đến lớn.', ['23', '32', '41'], 'Thứ tự đúng là 23, 32, 41.'),
                FILL('Số liền trước của 50 là __', '49', 'Bớt 1 từ 50 được 49.')
              ]
            }
          ]
        },
        {
          title: 'Cộng, trừ trong phạm vi 100', icon: '➖',
          description: 'Cộng trừ không nhớ và giải bài toán có lời văn.',
          lessons: [
            {
              title: 'Phép cộng không nhớ',
              summary: 'Cộng số có hai chữ số với số có một hoặc hai chữ số.',
              content: [
                C('Khi cộng, bé đặt tính thẳng hàng: hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục.'),
                E('Ví dụ', '23 + 14: 3 + 4 = 7, 2 + 1 = 3, vậy 23 + 14 = 37.'),
                TIP('Cộng từ phải sang trái, bắt đầu từ hàng đơn vị.')
              ],
              questions: [
                FILL('23 + 14 = __', '37', '3 + 4 = 7; 2 + 1 = 3 nên kết quả là 37.'),
                FILL('40 + 25 = __', '65', '40 + 25 = 65.'),
                MC('Có 21 viên bi, thêm 12 viên bi nữa. Có tất cả bao nhiêu viên bi?', ['31', '33', '43'], 1, '21 + 12 = 33 viên bi.'),
                MC('34 + 25 = ?', ['49', '59', '69'], 1, '34 + 25 = 59.')
              ]
            },
            {
              title: 'Phép trừ không nhớ',
              summary: 'Trừ số có hai chữ số.',
              content: [
                C('Khi trừ, bé cũng đặt tính thẳng hàng và trừ từ hàng đơn vị.'),
                E('Ví dụ', '47 − 15: 7 − 5 = 2, 4 − 1 = 3, vậy 47 − 15 = 32.'),
                LIST(['60 − 20 = 40', '35 − 12 = 23'])
              ],
              questions: [
                FILL('47 − 15 = __', '32', '7 − 5 = 2; 4 − 1 = 3 nên 47 − 15 = 32.'),
                FILL('60 − 20 = __', '40', '6 chục bớt 2 chục còn 4 chục.'),
                MC('Có 35 quả cam, bán đi 12 quả. Còn lại bao nhiêu quả?', ['23', '24', '33'], 0, '35 − 12 = 23 quả cam.'),
                TF('56 − 14 = 42.', true, '6 − 4 = 2; 5 − 1 = 4 nên 56 − 14 = 42.')
              ]
            },
            {
              title: 'Bài toán có lời văn',
              summary: 'Đọc đề, tìm phép tính và trả lời.',
              content: [
                C('Bé đọc kỹ đề bài, tìm số đã biết và câu hỏi. Sau đó chọn phép cộng hoặc phép trừ.'),
                E('Ví dụ', 'Có 25 quyển vở, nhập thêm 14 quyển. Hỏi có tất cả bao nhiêu quyển? Ta làm 25 + 14 = 39 quyển.'),
                TIP('Khi đề có chữ "thêm", "tất cả" thường dùng phép cộng. Khi có "bớt", "còn lại" thường dùng phép trừ.')
              ],
              questions: [
                MC('Một cửa hàng có 25 quyển vở, nhập thêm 14 quyển. Hỏi có tất cả bao nhiêu quyển vở?', ['11', '39', '40'], 1, '25 + 14 = 39 quyển vở.'),
                FILL('Lớp 1A có 28 bạn, 4 bạn chuyển đi. Lớp còn __ bạn.', '24', '28 − 4 = 24 bạn.'),
                MATCH('Nối phép tính với kết quả đúng.', [['15 + 4', '19'], ['20 + 7', '27'], ['30 − 10', '20']], '15 + 4 = 19; 20 + 7 = 27; 30 − 10 = 20.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 1 – HK1 ================= */
    {
      grade: 1, subject: 'tiengviet', semester: 1,
      topics: [
        {
          title: 'Chữ cái, âm, vần', icon: '🔤',
          description: 'Bé nhận biết bảng chữ cái, âm đầu và vần.',
          lessons: [
            {
              title: 'Bảng chữ cái',
              summary: 'Nhận biết và sắp xếp các chữ cái tiếng Việt.',
              content: [
                C('Bảng chữ cái tiếng Việt có 29 chữ cái. Bé học đọc và viết từng chữ cái theo thứ tự.'),
                LIST(['Các chữ cái đầu tiên: a, b, c, d, đ, e, ê.', 'Chữ cái là nền tảng để bé ghép thành tiếng, thành từ.', 'Mỗi chữ cái có cách viết hoa và viết thường.']),
                E('Ví dụ', 'Ba chữ cái đầu bảng là a, b, c.')
              ],
              questions: [
                ORDER('Sắp xếp các chữ cái theo đúng thứ tự bảng chữ cái.', ['a', 'b', 'c'], 'Thứ tự đúng là a, b, c.'),
                MC('Chữ cái đứng đầu bảng chữ cái là:', ['a', 'b', 'c'], 0, 'Bảng chữ cái bắt đầu bằng chữ a.'),
                FILL('Điền chữ cái còn thiếu: a, b, __, d', 'c', 'Sau b là c, trước d là c.'),
                MC('Bảng chữ cái tiếng Việt có bao nhiêu chữ cái?', ['24', '29', '30'], 1, 'Bảng chữ cái tiếng Việt có 29 chữ cái.')
              ]
            },
            {
              title: 'Âm đầu và vần',
              summary: 'Tách tiếng thành âm đầu và vần.',
              content: [
                C('Một tiếng thường gồm phần âm đầu và phần vần. Ví dụ tiếng "bà" có âm đầu là b, vần là a.'),
                E('Ví dụ', 'Tiếng "mẹ": âm đầu là m, vần là e.'),
                TIP('Bé đọc chậm từng tiếng để nghe rõ âm đầu và vần.')
              ],
              questions: [
                MC('Tiếng "bà" có âm đầu là gì?', ['b', 'à', 'ba'], 0, 'Âm đầu của tiếng bà là b.'),
                MATCH('Nối tiếng với âm đầu của tiếng đó.', [['mẹ', 'm'], ['bố', 'b'], ['cá', 'c']], 'mẹ bắt đầu bằng m; bố bắt đầu bằng b; cá bắt đầu bằng c.'),
                FILL('Tiếng "hoa" có vần là __', 'oa', 'Tiếng hoa có âm đầu h và vần oa.'),
                MC('Tiếng nào có âm đầu là "l"?', ['lá', 'na', 'má'], 0, 'Tiếng lá có âm đầu là l.')
              ]
            }
          ]
        },
        {
          title: 'Đọc từ và câu ngắn', icon: '📖',
          description: 'Đọc hiểu từ, câu ngắn và tập viết câu.',
          lessons: [
            {
              title: 'Đọc tiếng, từ',
              summary: 'Nhận biết nghĩa của từ quen thuộc.',
              content: [
                C('Từ là đơn vị nhỏ nhất có nghĩa. Bé đọc và hiểu các từ chỉ con vật, đồ vật, cây cối.'),
                E('Ví dụ', 'Con mèo 🐱, quả cam 🍊, bông hoa 🌺.'),
                TIP('Bé có thể chỉ vào hình và đọc tên đồ vật để nhớ từ.')
              ],
              questions: [
                MC('Từ nào dưới đây chỉ con vật?', ['con gà', 'cái bàn', 'quả cam'], 0, 'Con gà là con vật.'),
                FILL('Con vật kêu "gâu gâu" là con __', 'chó', 'Con chó kêu gâu gâu.'),
                MATCH('Nối từ với hình ảnh phù hợp.', [['con mèo', '🐱'], ['quả cam', '🍊'], ['bông hoa', '🌺']], 'Mỗi từ ứng với một hình: mèo 🐱, cam 🍊, hoa 🌺.'),
                MC('Từ nào chỉ đồ dùng học tập?', ['bút chì', 'con thỏ', 'quả táo'], 0, 'Bút chì là đồ dùng học tập.')
              ]
            },
            {
              title: 'Đọc câu ngắn',
              summary: 'Đọc đoạn văn ngắn và trả lời câu hỏi.',
              content: [
                PASSAGE('Bé Na có một con thỏ trắng. Mỗi sáng, bé cho thỏ ăn cà rốt. Thỏ vui vẻ nhảy quanh vườn.'),
                C('Bé đọc to đoạn văn trên, sau đó trả lời các câu hỏi để hiểu nội dung.'),
                TIP('Khi đọc, bé chú ý dấu chấm để ngắt hơi đúng chỗ.')
              ],
              questions: [
                MC('Bé Na có con gì?', ['con thỏ', 'con mèo', 'con gà'], 0, 'Đoạn văn nói bé Na có một con thỏ trắng.', { passage: 'Bé Na có một con thỏ trắng. Mỗi sáng, bé cho thỏ ăn cà rốt. Thỏ vui vẻ nhảy quanh vườn.' }),
                TF('Bé Na cho thỏ ăn cà rốt.', true, 'Đoạn văn có câu: Mỗi sáng, bé cho thỏ ăn cà rốt.', { passage: 'Bé Na có một con thỏ trắng. Mỗi sáng, bé cho thỏ ăn cà rốt. Thỏ vui vẻ nhảy quanh vườn.' }),
                MC('Con thỏ có màu gì?', ['màu trắng', 'màu đen', 'màu nâu'], 0, 'Đoạn văn nói con thỏ trắng.', { passage: 'Bé Na có một con thỏ trắng. Mỗi sáng, bé cho thỏ ăn cà rốt. Thỏ vui vẻ nhảy quanh vườn.' }),
                MC('Thỏ nhảy quanh đâu?', ['quanh vườn', 'quanh nhà', 'quanh trường'], 0, 'Đoạn văn có câu: Thỏ vui vẻ nhảy quanh vườn.', { passage: 'Bé Na có một con thỏ trắng. Mỗi sáng, bé cho thỏ ăn cà rốt. Thỏ vui vẻ nhảy quanh vườn.' })
              ]
            },
            {
              title: 'Tập viết câu',
              summary: 'Viết câu đúng và dùng dấu chấm.',
              content: [
                C('Câu viết hoa chữ cái đầu và kết thúc bằng dấu chấm. Bé ghép các từ thành câu có nghĩa.'),
                E('Ví dụ', 'Em học bài. → chữ E viết hoa, cuối câu có dấu chấm.'),
                TIP('Đọc lại câu sau khi viết để kiểm tra chữ đầu và dấu cuối câu.')
              ],
              questions: [
                MC('Câu nào viết đúng?', ['bé lan đi học.', 'Bé Lan đi học.', 'Bé lan đi Học.'], 1, 'Chữ đầu câu phải viết hoa và cuối câu có dấu chấm.'),
                ORDER('Sắp xếp các từ thành câu đúng.', ['Em', 'học', 'bài'], 'Câu đúng là: Em học bài.'),
                FILL('Câu "Bé Lan đi học" kết thúc bằng dấu gì?', ['dấu chấm', '.'], 'Cuối câu kể dùng dấu chấm.'),
                TF('Chữ cái đầu câu cần viết hoa.', true, 'Đây là quy tắc viết câu.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 1 – HK2 ================= */
    {
      grade: 1, subject: 'tiengviet', semester: 2,
      topics: [
        {
          title: 'Đọc hiểu đoạn văn', icon: '📚',
          description: 'Đọc đoạn văn ngắn về con vật và gia đình.',
          lessons: [
            {
              title: 'Chú gà trống',
              summary: 'Đọc hiểu đoạn văn về chú gà trống.',
              content: [
                PASSAGE('Sáng sớm, chú gà trống đứng trên đống rơm. Chú vươn cổ gáy "ò ó o". Tiếng gáy đánh thức cả xóm nhỏ.'),
                C('Bé đọc đoạn văn rồi trả lời câu hỏi bên dưới.'),
                TIP('Từ "sáng sớm" cho biết thời gian xảy ra câu chuyện.')
              ],
              questions: [
                MC('Chú gà trống đứng ở đâu?', ['trên đống rơm', 'trên mái nhà', 'trong vườn'], 0, 'Đoạn văn nói chú gà trống đứng trên đống rơm.', { passage: 'Sáng sớm, chú gà trống đứng trên đống rơm. Chú vươn cổ gáy "ò ó o". Tiếng gáy đánh thức cả xóm nhỏ.' }),
                MC('Gà trống gáy vào lúc nào?', ['sáng sớm', 'buổi trưa', 'buổi tối'], 0, 'Câu đầu tiên cho biết sáng sớm gà trống gáy.', { passage: 'Sáng sớm, chú gà trống đứng trên đống rơm. Chú vươn cổ gáy "ò ó o". Tiếng gáy đánh thức cả xóm nhỏ.' }),
                MC('Tiếng gáy đánh thức ai?', ['cả xóm nhỏ', 'một mình bé', 'đàn cá'], 0, 'Đoạn văn nói tiếng gáy đánh thức cả xóm nhỏ.', { passage: 'Sáng sớm, chú gà trống đứng trên đống rơm. Chú vươn cổ gáy "ò ó o". Tiếng gáy đánh thức cả xóm nhỏ.' }),
                TF('Gà trống gáy "ò ó o".', true, 'Đoạn văn có câu: Chú vươn cổ gáy "ò ó o".', { passage: 'Sáng sớm, chú gà trống đứng trên đống rơm. Chú vươn cổ gáy "ò ó o". Tiếng gáy đánh thức cả xóm nhỏ.' })
              ]
            },
            {
              title: 'Gia đình bé Mai',
              summary: 'Đọc hiểu đoạn văn về gia đình.',
              content: [
                PASSAGE('Gia đình bé Mai có bốn người: bố, mẹ, bé Mai và em Tí. Buổi tối, cả nhà quây quần bên mâm cơm. Bé Mai kể chuyện trường cho bố mẹ nghe.'),
                C('Bé đọc đoạn văn và tìm thông tin về gia đình bé Mai.'),
                E('Gia đình có 4 người: bố, mẹ, Mai và em Tí.')
              ],
              questions: [
                MC('Gia đình bé Mai có mấy người?', ['ba người', 'bốn người', 'năm người'], 1, 'Đoạn văn kể gia đình có bố, mẹ, bé Mai và em Tí: 4 người.', { passage: 'Gia đình bé Mai có bốn người: bố, mẹ, bé Mai và em Tí. Buổi tối, cả nhà quây quần bên mâm cơm. Bé Mai kể chuyện trường cho bố mẹ nghe.' }),
                FILL('Em trai của bé Mai tên là __', 'Tí', 'Đoạn văn nói em trai tên là Tí.', ),
                MC('Buổi tối, cả nhà làm gì?', ['quây quần bên mâm cơm', 'đi công viên', 'xem phim'], 0, 'Đoạn văn nói buổi tối cả nhà quây quần bên mâm cơm.', { passage: 'Gia đình bé Mai có bốn người: bố, mẹ, bé Mai và em Tí. Buổi tối, cả nhà quây quần bên mâm cơm. Bé Mai kể chuyện trường cho bố mẹ nghe.' }),
                TF('Bé Mai kể chuyện trường cho bố mẹ nghe.', true, 'Câu cuối đoạn văn cho biết điều đó.', { passage: 'Gia đình bé Mai có bốn người: bố, mẹ, bé Mai và em Tí. Buổi tối, cả nhà quây quần bên mâm cơm. Bé Mai kể chuyện trường cho bố mẹ nghe.' })
              ]
            }
          ]
        },
        {
          title: 'Luyện từ và câu', icon: '✏️',
          description: 'Nhận biết từ chỉ sự vật và dùng dấu câu.',
          lessons: [
            {
              title: 'Từ chỉ sự vật',
              summary: 'Tìm từ chỉ người, đồ vật, con vật.',
              content: [
                C('Từ chỉ sự vật là từ gọi tên người, đồ vật, con vật, cây cối.'),
                E('Ví dụ', 'Mẹ, cái ghế, con mèo, cây bàng đều là từ chỉ sự vật.'),
                TIP('Bé hỏi "Cái gì?" hoặc "Con gì?" để tìm từ chỉ sự vật.')
              ],
              questions: [
                MC('Từ nào chỉ sự vật?', ['cái ghế', 'chạy', 'đẹp'], 0, 'Cái ghế là đồ vật nên là từ chỉ sự vật.'),
                MATCH('Nối từ với nhóm phù hợp.', [['bút', 'đồ dùng học tập'], ['cam', 'quả'], ['ghế', 'đồ dùng trong nhà']], 'Bút là đồ dùng học tập; cam là quả; ghế là đồ dùng trong nhà.'),
                FILL('Trong câu "Mẹ nấu cơm", từ chỉ người là __', ['Mẹ', 'mẹ'], 'Mẹ là từ chỉ người trong câu.'),
                MC('Từ nào chỉ con vật?', ['con vịt', 'quyển sách', 'bông hoa'], 0, 'Con vịt là con vật.')
              ]
            },
            {
              title: 'Dấu chấm, dấu phẩy',
              summary: 'Dùng dấu chấm và dấu phẩy đúng chỗ.',
              content: [
                C('Dấu chấm dùng để kết thúc câu kể. Dấu phẩy dùng để ngăn cách các từ, các ý trong câu.'),
                E('Ví dụ', 'Em thích táo, cam, chuối. → dấu phẩy ngăn cách các loại quả.'),
                TIP('Cuối câu kể luôn có dấu chấm.')
              ],
              questions: [
                MC('Cuối câu hỏi dùng dấu gì?', ['dấu chấm hỏi', 'dấu chấm', 'dấu phẩy'], 0, 'Câu hỏi kết thúc bằng dấu chấm hỏi.'),
                TF('Dấu phẩy dùng để ngăn cách các từ, các ý trong câu.', true, 'Đó là công dụng của dấu phẩy.'),
                FILL('Điền dấu câu vào cuối: "Hôm nay trời đẹp__"', ['.', 'dấu chấm'], 'Đây là câu kể nên kết thúc bằng dấu chấm.'),
                MC('Câu nào dùng dấu phẩy đúng?', ['Bé thích táo, cam, chuối.', 'Bé thích, táo cam chuối.', 'Bé thích táo cam, chuối'], 0, 'Dấu phẩy ngăn cách các loại quả trong câu.')
              ]
            },
            {
              title: 'Điền từ còn thiếu',
              summary: 'Chọn từ phù hợp để hoàn thành câu.',
              content: [
                C('Bé đọc câu và chọn từ thích hợp để câu có nghĩa.'),
                E('Ví dụ', 'Mùa xuân hoa đào nở. → từ cần điền là "xuân".'),
                TIP('Bé đọc cả câu sau khi điền để kiểm tra câu có nghĩa không.')
              ],
              questions: [
                FILL('Mùa __ hoa đào nở.', 'xuân', 'Hoa đào nở vào mùa xuân.'),
                MC('Từ còn thiếu: "Con chim __ trên cành."', ['hót', 'bơi', 'chạy'], 0, 'Chim hót trên cành.'),
                ORDER('Sắp xếp các từ thành câu.', ['Em', 'yêu', 'mẹ'], 'Câu đúng là: Em yêu mẹ.'),
                MC('Điền từ thích hợp: "Bé __ răng mỗi tối."', ['đánh', 'ăn', 'ngủ'], 0, 'Bé đánh răng mỗi tối.')
              ]
            }
          ]
        }
      ]
    }
  ]);
})();
