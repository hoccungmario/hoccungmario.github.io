/* Chương trình lớp 3 – Toán & Tiếng Việt, HK1 + HK2 */
(function () {
  'use strict';
  const { C, E, TIP, LIST, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;

  window.HCM.curriculum.addUnits([
    /* ================= TOÁN LỚP 3 – HK1 ================= */
    {
      grade: 3, subject: 'toan', semester: 1,
      topics: [
        {
          title: 'Số đến 100.000', icon: '🔢',
          description: 'Đọc, viết, so sánh và tính với số có nhiều chữ số.',
          lessons: [
            {
              title: 'Đọc, viết, so sánh số',
              summary: 'Nắm hàng nghìn, hàng chục nghìn.',
              content: [
                C('Các số đến 100.000 gồm hàng chục nghìn, hàng nghìn, hàng trăm, hàng chục, hàng đơn vị.'),
                E('Ví dụ', '12.345 đọc là "mười hai nghìn ba trăm bốn mươi lăm".'),
                TIP('Khi so sánh, bé so sánh từ hàng lớn nhất. Số có nhiều chữ số hơn thì lớn hơn.')
              ],
              questions: [
                MC('Số 12.345 đọc là:', ['Mười hai nghìn ba trăm bốn mươi lăm', 'Mười hai nghìn ba trăm bốn lăm', 'Một hai nghìn ba trăm bốn mươi lăm'], 0, 'Đọc lần lượt từ hàng chục nghìn đến hàng đơn vị.'),
                FILL('Số liền sau của 9.999 là __', ['10000', '10.000', '10 000'], 'Thêm 1 vào 9.999 được 10.000.'),
                ORDER('Sắp xếp các số từ bé đến lớn.', ['2.405', '2.450', '2.540'], 'So sánh: 2.405 < 2.450 < 2.540.'),
                TF('9.999 bé hơn 10.000.', true, '10.000 lớn hơn 9.999 vì có thêm hàng chục nghìn.')
              ]
            },
            {
              title: 'Cộng, trừ số có ba chữ số',
              summary: 'Cộng trừ có nhớ với số có ba chữ số.',
              content: [
                C('Đặt tính thẳng hàng rồi thực hiện từ phải sang trái, nhớ khi cần.'),
                E('Ví dụ', '345 + 278: 5 + 8 = 13 viết 3 nhớ 1; 4 + 7 + 1 = 12 viết 2 nhớ 1; 3 + 2 + 1 = 6. Kết quả 623.'),
                LIST(['512 − 146 = 366', '805 − 467 = 338'])
              ],
              questions: [
                FILL('345 + 278 = __', '623', 'Cộng từ phải sang trái, có nhớ: kết quả 623.'),
                FILL('512 − 146 = __', '366', '2 không trừ được 6, mượn 1: 12 − 6 = 6; 0 không trừ được 4, mượn 1: 10 − 4 = 6; 4 − 1 = 3.'),
                MC('805 − 467 = ?', ['338', '348', '428'], 0, '805 − 467 = 338.'),
                MC('Thư viện có 1.250 quyển sách, nhập thêm 375 quyển. Có tất cả bao nhiêu quyển?', ['1.525', '1.625', '1.725'], 1, '1.250 + 375 = 1.625 quyển sách.')
              ]
            }
          ]
        },
        {
          title: 'Nhân, chia ngoài bảng', icon: '✖️',
          description: 'Bảng nhân 6–9 và nhân chia số có nhiều chữ số.',
          lessons: [
            {
              title: 'Bảng nhân 6, 7, 8, 9',
              summary: 'Học thuộc các bảng nhân lớn.',
              content: [
                C('Bé học thuộc bảng nhân từ 6 đến 9 để tính nhanh hơn.'),
                E('Ví dụ', '7 × 8 = 56; 9 × 6 = 54.'),
                TIP('Bảng nhân 9 có mẹo: 9 × n = 10 × n − n.')
              ],
              questions: [
                FILL('7 × 8 = __', '56', '7 × 8 = 56.'),
                FILL('9 × 6 = __', '54', '9 × 6 = 54.'),
                MC('6 × 7 = ?', ['36', '42', '48'], 1, '6 × 7 = 42.'),
                MC('Mỗi hộp có 8 chiếc bút chì. 7 hộp có bao nhiêu chiếc?', ['48', '54', '56'], 2, '8 × 7 = 56 chiếc bút chì.')
              ]
            },
            {
              title: 'Nhân số có 2, 3 chữ số với số có 1 chữ số',
              summary: 'Thực hiện phép nhân có nhớ.',
              content: [
                C('Nhân từ phải sang trái, mỗi lần nhân xong cộng phần nhớ.'),
                E('Ví dụ', '214 × 2: 4 × 2 = 8; 1 × 2 = 2; 2 × 2 = 4. Kết quả 428.'),
                TIP('Kiểm tra lại bằng cách cộng các tích nhỏ nếu cần.')
              ],
              questions: [
                FILL('23 × 3 = __', '69', '3 × 3 = 9; 2 × 3 = 6. Kết quả 69.'),
                FILL('214 × 2 = __', '428', 'Nhân từng chữ số với 2: 428.'),
                MC('213 × 3 = ?', ['539', '639', '739'], 1, '213 × 3 = 639.'),
                MC('Mỗi ngày Lan đọc 15 trang sách. 4 ngày Lan đọc được bao nhiêu trang?', ['45', '60', '75'], 1, '15 × 4 = 60 trang.')
              ]
            },
            {
              title: 'Chia số có 2, 3 chữ số cho số có 1 chữ số',
              summary: 'Chia hết và chia có dư.',
              content: [
                C('Chia từ trái sang phải, mỗi bước chia rồi hạ chữ số tiếp theo.'),
                E('Ví dụ', '84 : 4 = 21 vì 21 × 4 = 84.'),
                TIP('Nếu còn dư, số dư luôn bé hơn số chia.')
              ],
              questions: [
                FILL('84 : 4 = __', '21', '21 × 4 = 84 nên 84 : 4 = 21.'),
                FILL('96 : 3 = __', '32', '32 × 3 = 96.'),
                FILL('486 : 2 = __', '243', '486 : 2 = 243.'),
                MC('Có 72 quả cam chia đều vào 6 rổ. Mỗi rổ có bao nhiêu quả?', ['10', '12', '14'], 1, '72 : 6 = 12 quả cam.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TOÁN LỚP 3 – HK2 ================= */
    {
      grade: 3, subject: 'toan', semester: 2,
      topics: [
        {
          title: 'Hình học và đo lường', icon: '📐',
          description: 'Chu vi, diện tích hình chữ nhật và hình vuông.',
          lessons: [
            {
              title: 'Chu vi hình chữ nhật, hình vuông',
              summary: 'Tính chu vi bằng công thức.',
              content: [
                C('Chu vi hình chữ nhật bằng (chiều dài + chiều rộng) × 2. Chu vi hình vuông bằng cạnh × 4.'),
                E('Ví dụ', 'Hình chữ nhật dài 8 cm, rộng 5 cm có chu vi (8 + 5) × 2 = 26 cm.'),
                TIP('Chu vi là độ dài đường bao quanh hình, đơn vị đo như cm, dm, m.')
              ],
              questions: [
                FILL('Hình chữ nhật dài 8 cm, rộng 5 cm có chu vi __ cm.', '26', '(8 + 5) × 2 = 26 cm.'),
                MC('Hình vuông cạnh 6 cm có chu vi là:', ['18 cm', '24 cm', '36 cm'], 1, '6 × 4 = 24 cm.'),
                MC('Sân hình chữ nhật dài 10 m, rộng 6 m. Chu vi sân là:', ['16 m', '32 m', '60 m'], 1, '(10 + 6) × 2 = 32 m.'),
                TF('Hình vuông cạnh 3 cm có chu vi 12 cm.', true, '3 × 4 = 12 cm.')
              ]
            },
            {
              title: 'Diện tích hình chữ nhật, hình vuông',
              summary: 'Tính diện tích bằng công thức.',
              content: [
                C('Diện tích hình chữ nhật bằng chiều dài × chiều rộng. Diện tích hình vuông bằng cạnh × cạnh.'),
                E('Ví dụ', 'Hình chữ nhật 8 cm × 5 cm có diện tích 40 cm².'),
                TIP('Diện tích dùng đơn vị xăng-ti-mét vuông (cm²), mét vuông (m²)…')
              ],
              questions: [
                FILL('Hình chữ nhật dài 8 cm, rộng 5 cm có diện tích __ cm².', '40', '8 × 5 = 40 cm².'),
                MC('Hình vuông cạnh 5 cm có diện tích là:', ['10 cm²', '25 cm²', '20 cm²'], 1, '5 × 5 = 25 cm².'),
                TF('Diện tích hình vuông cạnh 4 cm là 16 cm².', true, '4 × 4 = 16 cm².'),
                MC('Một tấm bìa hình chữ nhật dài 9 cm, rộng 6 cm. Diện tích là:', ['15 cm²', '54 cm²', '30 cm²'], 1, '9 × 6 = 54 cm².')
              ]
            }
          ]
        },
        {
          title: 'Bài toán và tiền Việt Nam', icon: '🛒',
          description: 'Gấp lên, giảm đi và tính tiền.',
          lessons: [
            {
              title: 'Gấp lên, giảm đi',
              summary: 'Phân biệt gấp lên và giảm đi một số lần.',
              content: [
                C('Gấp lên một số lần ta nhân với số lần đó. Giảm đi một số lần ta chia cho số lần đó.'),
                E('Ví dụ', '6 gấp lên 4 lần là 6 × 4 = 24. 20 giảm đi 4 lần là 20 : 4 = 5.'),
                TIP('Đọc kỹ đề để phân biệt "gấp" và "giảm".')
              ],
              questions: [
                MC('6 gấp lên 4 lần là:', ['10', '24', '2'], 1, '6 × 4 = 24.'),
                FILL('20 giảm đi 4 lần là __', '5', '20 : 4 = 5.'),
                MC('Có 8 bông hoa, gấp lên 3 lần được bao nhiêu bông?', ['11', '24', '5'], 1, '8 × 3 = 24 bông hoa.'),
                FILL('35 giảm đi 5 lần là __', '7', '35 : 5 = 7.')
              ]
            },
            {
              title: 'Tiền Việt Nam',
              summary: 'Tính tiền khi mua hàng.',
              content: [
                C('Bé biết các mệnh giá tiền và cách tính tiền thừa khi mua hàng.'),
                E('Ví dụ', 'Mua 3 gói bánh giá 5.000 đồng/gói hết 15.000 đồng.'),
                LIST(['50.000 − 27.000 = 23.000 đồng', '100.000 − 50.000 = 50.000 đồng'])
              ],
              questions: [
                MC('50.000 đồng − 27.000 đồng = ?', ['23.000 đồng', '33.000 đồng', '27.000 đồng'], 0, '50.000 − 27.000 = 23.000 đồng.'),
                FILL('Mua 3 gói bánh, mỗi gói 5.000 đồng. Hết __ đồng.', ['15000', '15.000', '15 000'], '5.000 × 3 = 15.000 đồng.'),
                MC('Mẹ có 100.000 đồng, mua 2 hộp sữa giá 25.000 đồng/hộp. Mẹ còn bao nhiêu?', ['25.000 đồng', '50.000 đồng', '75.000 đồng'], 1, '2 × 25.000 = 50.000; 100.000 − 50.000 = 50.000 đồng.'),
                MC('Tờ 50.000 đồng đổi được mấy tờ 10.000 đồng?', ['4 tờ', '5 tờ', '6 tờ'], 1, '50.000 : 10.000 = 5 tờ.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 3 – HK1 ================= */
    {
      grade: 3, subject: 'tiengviet', semester: 1,
      topics: [
        {
          title: 'Từ ngữ và biện pháp tu từ', icon: '🎨',
          description: 'Học biện pháp so sánh và nhân hóa.',
          lessons: [
            {
              title: 'So sánh',
              summary: 'Nhận biết hình ảnh so sánh trong câu.',
              content: [
                C('So sánh là đối chiếu hai sự vật có nét giống nhau, thường dùng từ "như", "là", "tựa".'),
                E('Ví dụ', 'Mặt trăng tròn như cái đĩa. → so sánh mặt trăng với cái đĩa.'),
                TIP('Hình ảnh so sánh giúp câu văn sinh động, dễ hình dung.')
              ],
              questions: [
                MC('Câu nào có hình ảnh so sánh?', ['Mặt trăng tròn như cái đĩa.', 'Mặt trăng rất sáng.', 'Em nhìn mặt trăng.'], 0, 'Câu có từ "như" so sánh mặt trăng với cái đĩa.'),
                MATCH('Nối sự vật với hình ảnh so sánh phù hợp.', [['nhanh', 'như sóc'], ['trắng', 'như tuyết'], ['hiền', 'như mèo']], 'Nhanh như sóc; trắng như tuyết; hiền như mèo là các so sánh quen thuộc.'),
                FILL('Điền từ so sánh thích hợp: "Bạn Lan hát hay __ chim hót."', 'như', 'Từ "như" dùng để so sánh.'),
                TF('Trong câu "Đôi mắt bé sáng như sao", đôi mắt được so sánh với ngôi sao.', true, 'Từ "như" nối đôi mắt với sao.')
              ]
            },
            {
              title: 'Nhân hóa',
              summary: 'Gọi, tả vật như con người.',
              content: [
                C('Nhân hóa là gọi hoặc tả con vật, đồ vật, cây cối bằng những từ dùng để gọi, tả con người.'),
                E('Ví dụ', 'Chị gió chăm chỉ quét lá. → gió được gọi là "chị", biết "quét lá" như người.'),
                TIP('Dấu hiệu nhân hóa: dùng từ chỉ người (ông, bà, chị, anh…) để gọi vật.')
              ],
              questions: [
                MC('Câu nào dùng biện pháp nhân hóa?', ['Chị gió chăm chỉ quét lá.', 'Gió thổi rất mạnh.', 'Lá rụng nhiều.'], 0, 'Gió được gọi là "chị" và biết "quét lá" như con người.'),
                TF('Gọi con vật bằng từ chỉ người là một cách nhân hóa.', true, 'Đó là dấu hiệu của nhân hóa.'),
                MC('Từ nào cho thấy "ông mặt trời" được nhân hóa?', ['ông', 'mặt', 'trời'], 0, 'Từ "ông" là từ chỉ người dùng để gọi mặt trời.'),
                MC('Câu nào KHÔNG dùng nhân hóa?', ['Bông hoa nở đẹp.', 'Cô mây đi chơi.', 'Anh kiến tha mồi.'], 0, 'Câu "Bông hoa nở đẹp" tả bình thường, không gọi hoa như người.')
              ]
            }
          ]
        },
        {
          title: 'Đọc hiểu', icon: '📖',
          description: 'Đọc hai đoạn văn giàu hình ảnh.',
          lessons: [
            {
              title: 'Cây bàng mùa thu',
              summary: 'Đọc hiểu đoạn văn tả cây bàng.',
              content: [
                PASSAGE('Trước cửa lớp em có một cây bàng. Mùa thu, lá bàng chuyển sang màu đỏ ối. Gió thổi, những chiếc lá lìa cành, xoay tròn rồi nhẹ nhàng đáp xuống sân. Chúng em nhặt lá bàng ép vào vở, coi đó là những món quà của mùa thu. Cây bàng như người bạn già hiền lành của lớp em.'),
                C('Bé đọc đoạn văn, chú ý màu sắc, hoạt động và hình ảnh so sánh.'),
                TIP('Từ "đỏ ối" là từ chỉ màu sắc rất gợi tả.')
              ],
              questions: [
                MC('Mùa thu, lá bàng có màu gì?', ['đỏ ối', 'xanh mướt', 'vàng tươi'], 0, 'Đoạn văn nói lá bàng chuyển sang màu đỏ ối.', { passage: 'Trước cửa lớp em có một cây bàng. Mùa thu, lá bàng chuyển sang màu đỏ ối. Gió thổi, những chiếc lá lìa cành, xoay tròn rồi nhẹ nhàng đáp xuống sân. Chúng em nhặt lá bàng ép vào vở, coi đó là những món quà của mùa thu. Cây bàng như người bạn già hiền lành của lớp em.' }),
                MC('Gió thổi, lá bàng thế nào?', ['lìa cành, xoay tròn rồi đáp xuống sân', 'vẫn xanh trên cành', 'bị chim tha đi'], 0, 'Đoạn văn tả lá lìa cành, xoay tròn rồi nhẹ nhàng đáp xuống sân.', { passage: 'Trước cửa lớp em có một cây bàng. Mùa thu, lá bàng chuyển sang màu đỏ ối. Gió thổi, những chiếc lá lìa cành, xoay tròn rồi nhẹ nhàng đáp xuống sân. Chúng em nhặt lá bàng ép vào vở, coi đó là những món quà của mùa thu. Cây bàng như người bạn già hiền lành của lớp em.' }),
                MC('Chúng em làm gì với lá bàng?', ['nhặt lá ép vào vở', 'đốt lá', 'vứt lá đi'], 0, 'Đoạn văn nói chúng em nhặt lá bàng ép vào vở.', { passage: 'Trước cửa lớp em có một cây bàng. Mùa thu, lá bàng chuyển sang màu đỏ ối. Gió thổi, những chiếc lá lìa cành, xoay tròn rồi nhẹ nhàng đáp xuống sân. Chúng em nhặt lá bàng ép vào vở, coi đó là những món quà của mùa thu. Cây bàng như người bạn già hiền lành của lớp em.' }),
                MC('Cây bàng được so sánh với gì?', ['người bạn già hiền lành', 'cái ô khổng lồ', 'chiếc đĩa'], 0, 'Câu cuối so sánh cây bàng như người bạn già hiền lành.', { passage: 'Trước cửa lớp em có một cây bàng. Mùa thu, lá bàng chuyển sang màu đỏ ối. Gió thổi, những chiếc lá lìa cành, xoay tròn rồi nhẹ nhàng đáp xuống sân. Chúng em nhặt lá bàng ép vào vở, coi đó là những món quà của mùa thu. Cây bàng như người bạn già hiền lành của lớp em.' })
              ]
            },
            {
              title: 'Chú ong chăm chỉ',
              summary: 'Đọc hiểu đoạn văn về chú ong.',
              content: [
                PASSAGE('Từ sáng sớm, chú ong đã bay ra vườn. Chú đậu trên từng bông hoa, cần mẫn hút mật. Đôi cánh mỏng rung rinh trong nắng. Ong không chỉ hút mật mà còn giúp hoa thụ phấn. Nhờ có ong, vườn hoa nhà em ngày càng rực rỡ.'),
                C('Bé đọc đoạn văn và tìm hiểu công việc của chú ong.'),
                E('Từ "cần mẫn" nghĩa là siêng năng, chăm chỉ.')
              ],
              questions: [
                MC('Chú ong bay ra vườn khi nào?', ['sáng sớm', 'buổi trưa', 'buổi tối'], 0, 'Câu đầu tiên nói từ sáng sớm ong đã bay ra vườn.', { passage: 'Từ sáng sớm, chú ong đã bay ra vườn. Chú đậu trên từng bông hoa, cần mẫn hút mật. Đôi cánh mỏng rung rinh trong nắng. Ong không chỉ hút mật mà còn giúp hoa thụ phấn. Nhờ có ong, vườn hoa nhà em ngày càng rực rỡ.' }),
                MC('Trên bông hoa, chú ong làm gì?', ['hút mật', 'ngủ', 'xây tổ'], 0, 'Đoạn văn nói chú đậu trên từng bông hoa, cần mẫn hút mật.', { passage: 'Từ sáng sớm, chú ong đã bay ra vườn. Chú đậu trên từng bông hoa, cần mẫn hút mật. Đôi cánh mỏng rung rinh trong nắng. Ong không chỉ hút mật mà còn giúp hoa thụ phấn. Nhờ có ong, vườn hoa nhà em ngày càng rực rỡ.' }),
                MC('Ong còn giúp hoa việc gì?', ['thụ phấn', 'tưới nước', 'bắt sâu'], 0, 'Đoạn văn nói ong giúp hoa thụ phấn.', { passage: 'Từ sáng sớm, chú ong đã bay ra vườn. Chú đậu trên từng bông hoa, cần mẫn hút mật. Đôi cánh mỏng rung rinh trong nắng. Ong không chỉ hút mật mà còn giúp hoa thụ phấn. Nhờ có ong, vườn hoa nhà em ngày càng rực rỡ.' }),
                TF('Nhờ có ong, vườn hoa ngày càng rực rỡ.', true, 'Câu cuối của đoạn văn cho biết điều đó.', { passage: 'Từ sáng sớm, chú ong đã bay ra vườn. Chú đậu trên từng bông hoa, cần mẫn hút mật. Đôi cánh mỏng rung rinh trong nắng. Ong không chỉ hút mật mà còn giúp hoa thụ phấn. Nhờ có ong, vườn hoa nhà em ngày càng rực rỡ.' })
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 3 – HK2 ================= */
    {
      grade: 3, subject: 'tiengviet', semester: 2,
      topics: [
        {
          title: 'Câu và dấu câu', icon: '✏️',
          description: 'Phân loại câu và dùng dấu câu chính xác.',
          lessons: [
            {
              title: 'Câu kể, câu hỏi, câu khiến',
              summary: 'Nhận biết ba kiểu câu thường gặp.',
              content: [
                C('Câu kể kể lại sự việc. Câu hỏi dùng để hỏi. Câu khiến yêu cầu, đề nghị ai đó làm việc gì.'),
                E('Ví dụ', 'Em học bài. (câu kể) – Bạn tên là gì? (câu hỏi) – Em hãy đóng cửa giúp cô. (câu khiến)'),
                TIP('Câu hỏi thường kết thúc bằng dấu chấm hỏi; câu khiến thường có "hãy", "đừng", "nhé".')
              ],
              questions: [
                MC('Câu "Em hãy đóng cửa giúp cô." là câu gì?', ['câu khiến', 'câu hỏi', 'câu kể'], 0, 'Câu có từ "hãy" yêu cầu làm việc gì đó nên là câu khiến.'),
                MATCH('Nối câu với kiểu câu phù hợp.', [['Bạn tên là gì?', 'câu hỏi'], ['Em học bài.', 'câu kể'], ['Con đừng nghịch nữa!', 'câu khiến']], 'Câu hỏi dùng để hỏi; câu kể kể sự việc; câu khiến yêu cầu, đề nghị.'),
                FILL('Điền dấu cuối câu: "Mẹ ơi, mẹ ở đâu__"', ['?', 'dấu chấm hỏi'], 'Đây là câu hỏi nên dùng dấu chấm hỏi.'),
                MC('Câu nào là câu kể?', ['Trời hôm nay rất đẹp.', 'Bạn có khỏe không?', 'Hãy giữ trật tự!'], 0, 'Câu kể thuật lại sự việc, kết thúc bằng dấu chấm.')
              ]
            },
            {
              title: 'Dấu hai chấm, dấu ngoặc kép',
              summary: 'Dùng dấu hai chấm và ngoặc kép đúng cách.',
              content: [
                C('Dấu hai chấm báo hiệu lời nói, lời liệt kê. Dấu ngoặc kép đánh dấu lời nói trực tiếp hoặc từ ngữ đặc biệt.'),
                E('Ví dụ', 'Mẹ bảo: "Con nhớ mang áo mưa."'),
                LIST(['Dấu hai chấm đứng trước lời nói trực tiếp.', 'Dấu ngoặc kép bao quanh lời nói trực tiếp.'])
              ],
              questions: [
                MC('Dấu hai chấm thường dùng để làm gì?', ['báo hiệu lời nói, lời liệt kê', 'kết thúc câu', 'ngăn cách trạng ngữ'], 0, 'Dấu hai chấm báo hiệu phần giải thích, lời nói hoặc liệt kê.'),
                FILL('Điền dấu thích hợp: "Mẹ bảo__ Con nhớ mang áo mưa."', ':', 'Trước lời nói trực tiếp dùng dấu hai chấm.'),
                TF('Dấu ngoặc kép dùng để đánh dấu lời nói trực tiếp.', true, 'Đây là một công dụng của dấu ngoặc kép.'),
                MC('Câu nào dùng dấu ngoặc kép đúng?', ['Mẹ bảo: "Con nhớ mang áo mưa."', 'Mẹ bảo "Con nhớ mang áo mưa".', 'Mẹ bảo: Con nhớ mang "áo mưa".'], 0, 'Lời nói trực tiếp được đặt sau dấu hai chấm và trong ngoặc kép.')
              ]
            }
          ]
        },
        {
          title: 'Đọc hiểu và viết', icon: '📚',
          description: 'Đọc đoạn văn về quê hương và sắp xếp câu.',
          lessons: [
            {
              title: 'Quê hương',
              summary: 'Đọc hiểu đoạn văn tả quê hương.',
              content: [
                PASSAGE('Quê em là một làng nhỏ ven sông. Mỗi buổi chiều, mặt sông lấp lánh như dát bạc. Những hàng tre xanh rì rào trong gió. Trẻ con trong làng thường thả diều trên bờ đê. Em rất yêu quê hương mình.'),
                C('Bé đọc đoạn văn và cảm nhận vẻ đẹp của quê hương.'),
                TIP('Hình ảnh "lấp lánh như dát bạc" gợi tả mặt sông dưới nắng rất đẹp.')
              ],
              questions: [
                MC('Quê em là nơi như thế nào?', ['một làng nhỏ ven sông', 'một thành phố lớn', 'một hòn đảo xa'], 0, 'Câu đầu tiên nói quê em là một làng nhỏ ven sông.', { passage: 'Quê em là một làng nhỏ ven sông. Mỗi buổi chiều, mặt sông lấp lánh như dát bạc. Những hàng tre xanh rì rào trong gió. Trẻ con trong làng thường thả diều trên bờ đê. Em rất yêu quê hương mình.' }),
                MC('Buổi chiều, mặt sông thế nào?', ['lấp lánh như dát bạc', 'đục ngầu', 'đóng băng'], 0, 'Đoạn văn nói mặt sông lấp lánh như dát bạc.', { passage: 'Quê em là một làng nhỏ ven sông. Mỗi buổi chiều, mặt sông lấp lánh như dát bạc. Những hàng tre xanh rì rào trong gió. Trẻ con trong làng thường thả diều trên bờ đê. Em rất yêu quê hương mình.' }),
                MC('Trẻ con trong làng thường làm gì?', ['thả diều trên bờ đê', 'câu cá trên sông', 'hái sen'], 0, 'Đoạn văn nói trẻ con thường thả diều trên bờ đê.', { passage: 'Quê em là một làng nhỏ ven sông. Mỗi buổi chiều, mặt sông lấp lánh như dát bạc. Những hàng tre xanh rì rào trong gió. Trẻ con trong làng thường thả diều trên bờ đê. Em rất yêu quê hương mình.' }),
                TF('Em rất yêu quê hương mình.', true, 'Đây là câu cuối của đoạn văn.', { passage: 'Quê em là một làng nhỏ ven sông. Mỗi buổi chiều, mặt sông lấp lánh như dát bạc. Những hàng tre xanh rì rào trong gió. Trẻ con trong làng thường thả diều trên bờ đê. Em rất yêu quê hương mình.' })
              ]
            },
            {
              title: 'Sắp xếp câu thành đoạn văn',
              summary: 'Sắp xếp câu tả buổi sáng ở quê.',
              content: [
                C('Bé sắp xếp các câu theo trình tự thời gian để tạo thành đoạn văn mạch lạc.'),
                E('Mở đầu là thời gian, sau đó là các sự việc diễn ra, cuối cùng là cảm xúc hoặc kết thúc.'),
                TIP('Tìm các từ nối như "sau đó", "cuối cùng" để xác định thứ tự.')
              ],
              questions: [
                ORDER('Sắp xếp các câu thành đoạn văn hợp lí.', ['Buổi sáng, ông mặt trời từ từ nhô lên sau rặng tre.', 'Những giọt sương long lanh trên lá.', 'Đàn gà trong vườn ríu rít tìm thức ăn.', 'Cả làng quê bừng tỉnh trong ánh nắng sớm.'], 'Trình tự: mặt trời mọc, sương còn đọng, gà tìm ăn, cả làng bừng tỉnh.'),
                MC('Câu nào nên đứng đầu đoạn văn?', ['Buổi sáng, ông mặt trời từ từ nhô lên sau rặng tre.', 'Đàn gà trong vườn ríu rít tìm thức ăn.', 'Cả làng quê bừng tỉnh trong ánh nắng sớm.'], 0, 'Câu giới thiệu thời gian buổi sáng nên đứng đầu.'),
                TF('Đoạn văn cần sắp xếp câu theo trình tự hợp lí.', true, 'Điều này giúp đoạn văn dễ hiểu.'),
                FILL('Trong đoạn văn, câu mở đầu thường giới thiệu __, không gian hoặc sự việc.', ['thời gian', 'thời gian, địa điểm'], 'Câu mở đầu thường giới thiệu thời gian, không gian hoặc sự việc.')
              ]
            }
          ]
        }
      ]
    }
  ]);
})();
