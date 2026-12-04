/* Chương trình lớp 4 – Toán & Tiếng Việt, HK1 + HK2 */
(function () {
  'use strict';
  const { C, E, TIP, LIST, PASSAGE, MC, TF, FILL, MATCH, ORDER } = window.HCM.curriculum.u;

  window.HCM.curriculum.addUnits([
    /* ================= TOÁN LỚP 4 – HK1 ================= */
    {
      grade: 4, subject: 'toan', semester: 1,
      topics: [
        {
          title: 'Số tự nhiên đến triệu', icon: '🔢',
          description: 'Hàng, lớp và bốn phép tính với số lớn.',
          lessons: [
            {
              title: 'Hàng và lớp',
              summary: 'Đọc, viết số đến hàng triệu.',
              content: [
                C('Các số tự nhiên được chia thành các lớp: lớp đơn vị, lớp nghìn, lớp triệu. Mỗi lớp gồm ba hàng.'),
                E('Ví dụ', 'Số 3.045.270: lớp triệu có số 3, lớp nghìn có 045, lớp đơn vị có 270.'),
                TIP('Khi đọc số, đọc từng lớp kèm tên lớp: triệu, nghìn, đơn vị.')
              ],
              questions: [
                MC('Trong số 3.045.270, chữ số 3 thuộc hàng nào?', ['hàng triệu', 'hàng trăm nghìn', 'hàng nghìn'], 0, 'Số 3 đứng đầu, thuộc lớp triệu nên ở hàng triệu.'),
                FILL('Số gồm 2 triệu, 5 trăm nghìn, 7 nghìn, 1 chục là số __', ['2507010', '2.507.010', '2 507 010'], 'Viết lần lượt các hàng: 2.507.010.'),
                MC('Lớp nghìn gồm những hàng nào?', ['trăm nghìn, chục nghìn, nghìn', 'trăm, chục, đơn vị', 'triệu, trăm nghìn, chục nghìn'], 0, 'Mỗi lớp gồm ba hàng, lớp nghìn gồm trăm nghìn, chục nghìn, nghìn.'),
                TF('Số 1.000.000 đọc là một triệu.', true, '1.000.000 là một triệu.')
              ]
            },
            {
              title: 'Cộng, trừ số lớn',
              summary: 'Cộng trừ các số đến hàng triệu.',
              content: [
                C('Đặt tính thẳng hàng theo lớp, cộng trừ từ phải sang trái.'),
                E('Ví dụ', '345.678 + 254.322 = 600.000.'),
                TIP('Kiểm tra kết quả bằng phép tính ngược.')
              ],
              questions: [
                FILL('345.678 + 254.322 = __', ['600000', '600.000', '600 000'], 'Hai số cộng lại tròn 600.000.'),
                FILL('800.000 − 234.567 = __', ['565433', '565.433', '565 433'], '800.000 − 234.567 = 565.433.'),
                MC('1.000.000 − 250.000 = ?', ['650.000', '750.000', '850.000'], 1, '1.000.000 − 250.000 = 750.000.'),
                MC('Thư viện có 125.400 quyển sách, nhập thêm 75.600 quyển. Có tất cả bao nhiêu quyển?', ['191.000', '201.000', '211.000'], 1, '125.400 + 75.600 = 201.000 quyển.')
              ]
            },
            {
              title: 'Nhân, chia số lớn',
              summary: 'Nhân chia số có nhiều chữ số.',
              content: [
                C('Nhân từ phải sang trái, chia từ trái sang phải.'),
                E('Ví dụ', '1.234 × 5 = 6.170; 6.480 : 4 = 1.620.'),
                TIP('Với phép chia, ước lượng thương ở từng bước để tính nhanh.')
              ],
              questions: [
                FILL('1.234 × 5 = __', ['6170', '6.170', '6 170'], '1.234 × 5 = 6.170.'),
                FILL('6.480 : 4 = __', ['1620', '1.620', '1 620'], '6.480 : 4 = 1.620.'),
                MC('213 × 6 = ?', ['1.178', '1.278', '1.378'], 1, '213 × 6 = 1.278.'),
                MC('Một xưởng sản xuất 1.250 chiếc bánh mỗi ngày. 4 ngày xưởng làm được bao nhiêu chiếc?', ['4.000', '5.000', '6.000'], 1, '1.250 × 4 = 5.000 chiếc bánh.')
              ]
            }
          ]
        },
        {
          title: 'Dấu hiệu chia hết và hình học', icon: '➗',
          description: 'Nhận biết chia hết và hai đường thẳng đặc biệt.',
          lessons: [
            {
              title: 'Dấu hiệu chia hết cho 2, 3, 5, 9',
              summary: 'Dùng dấu hiệu để nhận biết nhanh.',
              content: [
                C('Số chia hết cho 2 có chữ số tận cùng là 0, 2, 4, 6, 8. Số chia hết cho 5 có tận cùng là 0 hoặc 5.'),
                E('Ví dụ', '46 chia hết cho 2; 35 chia hết cho 5; 18 chia hết cho 3 và 9.'),
                TIP('Số chia hết cho 9 thì luôn chia hết cho 3, nhưng số chia hết cho 3 chưa chắc chia hết cho 9.')
              ],
              questions: [
                MC('Số nào chia hết cho 2?', ['35', '46', '79'], 1, '46 có tận cùng là 6 nên chia hết cho 2.'),
                FILL('Số nhỏ nhất có hai chữ số chia hết cho cả 3 và 5 là __', '15', '15 chia hết cho 3 (1 + 5 = 6) và có tận cùng là 5.'),
                TF('Số chia hết cho 9 thì chia hết cho 3.', true, '9 = 3 × 3 nên chia hết cho 9 thì chia hết cho 3.'),
                MATCH('Nối số với dấu hiệu chia hết phù hợp.', [['120', 'chia hết cho 2 và 5'], ['135', 'chia hết cho 3 và 5'], ['162', 'chia hết cho 2 và 3']], '120 tận cùng 0; 135 có 1+3+5=9 và tận cùng 5; 162 có 1+6+2=9 và tận cùng 2.')
              ]
            },
            {
              title: 'Góc và hai đường thẳng',
              summary: 'Góc vuông, góc bẹt, đường vuông góc, song song.',
              content: [
                C('Hai đường thẳng vuông góc cắt nhau tạo thành 4 góc vuông. Hai đường thẳng song song không bao giờ cắt nhau.'),
                E('Ví dụ', 'Hai cạnh của quyển vở vuông góc với nhau; hai thanh ray tàu hỏa song song.'),
                LIST(['Góc vuông = 90°.', 'Góc bẹt = 180°.', 'Góc nhọn < 90°, góc tù > 90°.'])
              ],
              questions: [
                MC('Hai đường thẳng vuông góc tạo thành mấy góc vuông?', ['2', '4', '1'], 1, 'Hai đường thẳng vuông góc cắt nhau tạo 4 góc vuông.'),
                TF('Hai đường thẳng song song không bao giờ cắt nhau.', true, 'Đó là định nghĩa hai đường thẳng song song.'),
                MC('Góc bẹt bằng bao nhiêu độ?', ['90°', '180°', '360°'], 1, 'Góc bẹt bằng 180°.'),
                MC('Góc nhỏ hơn 90° gọi là:', ['góc nhọn', 'góc tù', 'góc bẹt'], 0, 'Góc nhọn bé hơn góc vuông (90°).')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TOÁN LỚP 4 – HK2 ================= */
    {
      grade: 4, subject: 'toan', semester: 2,
      topics: [
        {
          title: 'Phân số', icon: '🍕',
          description: 'Khái niệm phân số và bốn phép tính với phân số.',
          lessons: [
            {
              title: 'Khái niệm phân số',
              summary: 'Đọc, viết và rút gọn phân số.',
              content: [
                C('Phân số gồm tử số và mẫu số. Mẫu số cho biết chia thành mấy phần bằng nhau, tử số cho biết lấy mấy phần.'),
                E('Ví dụ', '3/5 là lấy 3 phần trong 5 phần bằng nhau.'),
                TIP('Rút gọn phân số: chia cả tử và mẫu cho cùng một số lớn hơn 1.')
              ],
              questions: [
                MC('Phân số chỉ 3 phần trong 5 phần bằng nhau là:', ['3/5', '5/3', '3/2'], 0, 'Tử số 3, mẫu số 5 nên là 3/5.'),
                FILL('Rút gọn phân số 6/8 ta được __', ['3/4'], 'Chia cả tử và mẫu cho 2: 6/8 = 3/4.'),
                TF('2/3 = 4/6.', true, 'Nhân cả tử và mẫu của 2/3 với 2 được 4/6.'),
                MC('Phân số nào bằng 1/2?', ['2/4', '2/3', '3/5'], 0, '2/4 rút gọn là 1/2.')
              ]
            },
            {
              title: 'Cộng, trừ phân số',
              summary: 'Cộng trừ phân số cùng mẫu.',
              content: [
                C('Muốn cộng hoặc trừ hai phân số cùng mẫu, ta cộng/trừ tử số và giữ nguyên mẫu số.'),
                E('Ví dụ', '1/5 + 2/5 = 3/5; 7/8 − 3/8 = 4/8 = 1/2.'),
                TIP('Kết quả nên được rút gọn nếu có thể.')
              ],
              questions: [
                FILL('1/5 + 2/5 = __', ['3/5'], 'Cộng tử số: 1 + 2 = 3, giữ mẫu 5.'),
                FILL('7/8 − 3/8 = __', ['4/8', '1/2'], '7 − 3 = 4, được 4/8, rút gọn là 1/2.'),
                MC('2/7 + 3/7 = ?', ['5/7', '5/14', '6/7'], 0, 'Cộng tử số 2 + 3 = 5, giữ mẫu 7.'),
                TF('1/4 + 1/4 = 1/2.', true, '1/4 + 1/4 = 2/4 = 1/2.')
              ]
            },
            {
              title: 'Nhân, chia phân số',
              summary: 'Nhân chia phân số với phân số và số tự nhiên.',
              content: [
                C('Nhân hai phân số: nhân tử với tử, mẫu với mẫu. Chia hai phân số: nhân phân số thứ nhất với phân số thứ hai đảo ngược.'),
                E('Ví dụ', '2/3 × 3/4 = 6/12 = 1/2. 1/2 : 1/4 = 1/2 × 4/1 = 2.'),
                TIP('Rút gọn trước khi nhân để tính nhanh hơn.')
              ],
              questions: [
                FILL('2/3 × 3/4 = __', ['6/12', '1/2'], '2×3=6; 3×4=12, rút gọn 1/2.'),
                FILL('1/2 : 1/4 = __', '2', '1/2 × 4/1 = 4/2 = 2.'),
                MC('3/5 × 5 = ?', ['3', '15/5', '3/25'], 0, '3/5 × 5 = 15/5 = 3.'),
                MC('2/3 : 2 = ?', ['1/3', '4/3', '2/6'], 0, '2/3 : 2 = 2/3 × 1/2 = 2/6 = 1/3.')
              ]
            }
          ]
        },
        {
          title: 'Hình học và đo lường', icon: '📏',
          description: 'Diện tích hình bình hành, hình thoi và đơn vị đo.',
          lessons: [
            {
              title: 'Diện tích hình bình hành, hình thoi',
              summary: 'Áp dụng công thức tính diện tích.',
              content: [
                C('Diện tích hình bình hành = độ dài đáy × chiều cao. Diện tích hình thoi = tích hai đường chéo : 2.'),
                E('Ví dụ', 'Hình bình hành đáy 8 cm, cao 5 cm có diện tích 40 cm².'),
                TIP('Chiều cao phải vuông góc với đáy.')
              ],
              questions: [
                FILL('Hình bình hành có đáy 8 cm, chiều cao 5 cm. Diện tích là __ cm².', '40', '8 × 5 = 40 cm².'),
                FILL('Hình thoi có hai đường chéo 6 cm và 8 cm. Diện tích là __ cm².', '24', '6 × 8 : 2 = 24 cm².'),
                MC('Công thức tính diện tích hình bình hành là:', ['đáy × chiều cao', 'đáy × chiều cao : 2', 'tổng hai đáy × cao : 2'], 0, 'Diện tích hình bình hành bằng đáy nhân chiều cao.'),
                TF('Diện tích hình thoi bằng tích hai đường chéo chia 2.', true, 'Đây là công thức tính diện tích hình thoi.')
              ]
            },
            {
              title: 'Đo khối lượng, thời gian',
              summary: 'Đổi đơn vị đo khối lượng và thời gian.',
              content: [
                C('1 tấn = 10 tạ = 1.000 kg; 1 tạ = 100 kg. 1 giờ = 60 phút; 1 thế kỷ = 100 năm.'),
                E('Ví dụ', '2 giờ 15 phút = 2 × 60 + 15 = 135 phút.'),
                LIST(['5 tạ = 500 kg', '3 tấn = 3.000 kg'])
              ],
              questions: [
                FILL('5 tạ = __ kg', '500', '1 tạ = 100 kg nên 5 tạ = 500 kg.'),
                FILL('2 giờ 15 phút = __ phút', '135', '2 giờ = 120 phút, thêm 15 phút được 135 phút.'),
                MC('3 tấn bằng bao nhiêu ki-lô-gam?', ['300 kg', '3.000 kg', '30.000 kg'], 1, '1 tấn = 1.000 kg nên 3 tấn = 3.000 kg.'),
                TF('1 thế kỷ = 100 năm.', true, 'Một thế kỷ kéo dài 100 năm.')
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 4 – HK1 ================= */
    {
      grade: 4, subject: 'tiengviet', semester: 1,
      topics: [
        {
          title: 'Từ và cấu tạo từ', icon: '🧩',
          description: 'Từ đơn, từ ghép, từ láy và các từ loại.',
          lessons: [
            {
              title: 'Từ đơn, từ ghép, từ láy',
              summary: 'Phân biệt ba loại từ theo cấu tạo.',
              content: [
                C('Từ đơn chỉ có một tiếng. Từ ghép gồm hai tiếng trở lên có nghĩa. Từ láy có phần âm được lặp lại.'),
                E('Ví dụ', 'nhà (từ đơn) – học sinh (từ ghép) – xinh xắn (từ láy).'),
                TIP('Từ láy thường gợi tả hình ảnh, âm thanh hoặc cảm xúc.')
              ],
              questions: [
                MC('Từ "long lanh" là:', ['từ láy', 'từ ghép', 'từ đơn'], 0, '"Long lanh" có âm được lặp lại nên là từ láy.'),
                MATCH('Nối từ với loại từ phù hợp.', [['nhà', 'từ đơn'], ['học sinh', 'từ ghép'], ['xinh xắn', 'từ láy']], 'Nhà là từ đơn; học sinh là từ ghép; xinh xắn là từ láy.'),
                FILL('Từ láy trong câu "Cánh đồng mênh mông" là __', 'mênh mông', '"Mênh mông" có âm được lặp lại tạo nhạc điệu.'),
                MC('Từ nào là từ ghép?', ['bàn ghế', 'từ từ', 'lung linh'], 0, 'Bàn ghế gồm hai tiếng có nghĩa ghép lại.')
              ]
            },
            {
              title: 'Danh từ, động từ, tính từ',
              summary: 'Nhận biết các từ loại cơ bản.',
              content: [
                C('Danh từ chỉ sự vật, hiện tượng. Động từ chỉ hoạt động, trạng thái. Tính từ chỉ đặc điểm, tính chất.'),
                E('Ví dụ', 'bàn (danh từ) – chạy (động từ) – xinh (tính từ).'),
                LIST(['Danh từ: học sinh, bầu trời, niềm vui.', 'Động từ: đi, học, suy nghĩ.', 'Tính từ: đẹp, cao, chăm chỉ.'])
              ],
              questions: [
                MC('Từ "chạy" là:', ['động từ', 'danh từ', 'tính từ'], 0, 'Chạy chỉ hoạt động nên là động từ.'),
                MC('Từ nào là danh từ?', ['quyển sách', 'đọc', 'chăm chỉ'], 0, 'Quyển sách chỉ sự vật nên là danh từ.'),
                FILL('Trong câu "Bông hoa thơm ngát", tính từ là __', 'thơm ngát', '"Thơm ngát" chỉ đặc điểm mùi hương.'),
                MATCH('Nối từ với từ loại đúng.', [['bàn', 'danh từ'], ['chạy', 'động từ'], ['xinh', 'tính từ']], 'Bàn là danh từ; chạy là động từ; xinh là tính từ.')
              ]
            }
          ]
        },
        {
          title: 'Đọc hiểu', icon: '📖',
          description: 'Đọc đoạn văn tả cảnh và tả người.',
          lessons: [
            {
              title: 'Cánh đồng lúa',
              summary: 'Đọc hiểu đoạn văn tả cánh đồng.',
              content: [
                PASSAGE('Quê ngoại em có cánh đồng lúa rộng mênh mông. Mùa lúa chín, cả cánh đồng như khoác tấm áo vàng óng. Hương lúa thơm dịu lan tỏa trong gió chiều. Những chú chim sẻ sà xuống nhặt thóc rơi. Em cùng ông đi thăm đồng, lòng rộn ràng niềm vui.'),
                C('Bé đọc đoạn văn, chú ý các hình ảnh so sánh và từ ngữ gợi tả.'),
                TIP('Hình ảnh "khoác tấm áo vàng óng" là biện pháp nhân hóa kết hợp so sánh.')
              ],
              questions: [
                MC('Cánh đồng lúa ở đâu?', ['quê ngoại', 'quê nội', 'sau trường'], 0, 'Câu đầu tiên nói quê ngoại em có cánh đồng lúa.', { passage: 'Quê ngoại em có cánh đồng lúa rộng mênh mông. Mùa lúa chín, cả cánh đồng như khoác tấm áo vàng óng. Hương lúa thơm dịu lan tỏa trong gió chiều. Những chú chim sẻ sà xuống nhặt thóc rơi. Em cùng ông đi thăm đồng, lòng rộn ràng niềm vui.' }),
                MC('Mùa lúa chín, cánh đồng có màu gì?', ['vàng óng', 'xanh mướt', 'đỏ rực'], 0, 'Đoạn văn nói cánh đồng như khoác tấm áo vàng óng.', { passage: 'Quê ngoại em có cánh đồng lúa rộng mênh mông. Mùa lúa chín, cả cánh đồng như khoác tấm áo vàng óng. Hương lúa thơm dịu lan tỏa trong gió chiều. Những chú chim sẻ sà xuống nhặt thóc rơi. Em cùng ông đi thăm đồng, lòng rộn ràng niềm vui.' }),
                MC('Hương lúa thế nào?', ['thơm dịu', 'hăng nồng', 'không có mùi'], 0, 'Đoạn văn nói hương lúa thơm dịu lan tỏa trong gió chiều.', { passage: 'Quê ngoại em có cánh đồng lúa rộng mênh mông. Mùa lúa chín, cả cánh đồng như khoác tấm áo vàng óng. Hương lúa thơm dịu lan tỏa trong gió chiều. Những chú chim sẻ sà xuống nhặt thóc rơi. Em cùng ông đi thăm đồng, lòng rộn ràng niềm vui.' }),
                MC('Em đi thăm đồng cùng ai?', ['ông', 'bố', 'bạn'], 0, 'Đoạn văn nói em cùng ông đi thăm đồng.', { passage: 'Quê ngoại em có cánh đồng lúa rộng mênh mông. Mùa lúa chín, cả cánh đồng như khoác tấm áo vàng óng. Hương lúa thơm dịu lan tỏa trong gió chiều. Những chú chim sẻ sà xuống nhặt thóc rơi. Em cùng ông đi thăm đồng, lòng rộn ràng niềm vui.' })
              ]
            },
            {
              title: 'Người bạn nhỏ',
              summary: 'Đọc hiểu đoạn văn tả người bạn.',
              content: [
                PASSAGE('Trong lớp em có một người bạn nhỏ tên là Hà. Hà nhỏ con nhưng rất nhanh nhẹn. Mỗi giờ ra chơi, Hà thường kể chuyện cười cho cả nhóm nghe. Có lần em bị ốm, Hà đến thăm và chép bài giúp em. Em rất quý người bạn nhỏ ấy.'),
                C('Bé đọc đoạn văn và tìm hiểu về bạn Hà.'),
                E('Từ "nhanh nhẹn" là tính từ chỉ đặc điểm của Hà.')
              ],
              questions: [
                MC('Hà là người như thế nào?', ['nhỏ con nhưng nhanh nhẹn', 'cao lớn và chậm chạp', 'hay buồn'], 0, 'Đoạn văn nói Hà nhỏ con nhưng rất nhanh nhẹn.', { passage: 'Trong lớp em có một người bạn nhỏ tên là Hà. Hà nhỏ con nhưng rất nhanh nhẹn. Mỗi giờ ra chơi, Hà thường kể chuyện cười cho cả nhóm nghe. Có lần em bị ốm, Hà đến thăm và chép bài giúp em. Em rất quý người bạn nhỏ ấy.' }),
                MC('Giờ ra chơi, Hà thường làm gì?', ['kể chuyện cười cho cả nhóm nghe', 'chơi bóng rổ', 'đọc sách một mình'], 0, 'Đoạn văn nói Hà thường kể chuyện cười cho cả nhóm nghe.', { passage: 'Trong lớp em có một người bạn nhỏ tên là Hà. Hà nhỏ con nhưng rất nhanh nhẹn. Mỗi giờ ra chơi, Hà thường kể chuyện cười cho cả nhóm nghe. Có lần em bị ốm, Hà đến thăm và chép bài giúp em. Em rất quý người bạn nhỏ ấy.' }),
                MC('Khi em bị ốm, Hà đã làm gì?', ['đến thăm và chép bài giúp em', 'không đến thăm', 'rủ em đi chơi'], 0, 'Đoạn văn nói Hà đến thăm và chép bài giúp em.', { passage: 'Trong lớp em có một người bạn nhỏ tên là Hà. Hà nhỏ con nhưng rất nhanh nhẹn. Mỗi giờ ra chơi, Hà thường kể chuyện cười cho cả nhóm nghe. Có lần em bị ốm, Hà đến thăm và chép bài giúp em. Em rất quý người bạn nhỏ ấy.' }),
                TF('Em rất quý bạn Hà.', true, 'Câu cuối đoạn văn cho biết điều đó.', { passage: 'Trong lớp em có một người bạn nhỏ tên là Hà. Hà nhỏ con nhưng rất nhanh nhẹn. Mỗi giờ ra chơi, Hà thường kể chuyện cười cho cả nhóm nghe. Có lần em bị ốm, Hà đến thăm và chép bài giúp em. Em rất quý người bạn nhỏ ấy.' })
              ]
            }
          ]
        }
      ]
    },

    /* ================= TIẾNG VIỆT LỚP 4 – HK2 ================= */
    {
      grade: 4, subject: 'tiengviet', semester: 2,
      topics: [
        {
          title: 'Câu và trạng ngữ', icon: '✏️',
          description: 'Các kiểu câu và thành phần trạng ngữ.',
          lessons: [
            {
              title: 'Các kiểu câu',
              summary: 'Phân biệt Ai làm gì?, Ai thế nào?, Ai là gì?',
              content: [
                C('Câu "Ai làm gì?" nêu hoạt động. Câu "Ai thế nào?" nêu đặc điểm, trạng thái. Câu "Ai là gì?" giới thiệu, nhận định.'),
                E('Ví dụ', 'Em quét nhà. (Ai làm gì?) – Trời rất lạnh. (Ai thế nào?) – Minh là lớp trưởng. (Ai là gì?)'),
                TIP('Tìm bộ phận trả lời cho câu hỏi Ai? và Làm gì?/Thế nào?/Là gì? để xác định kiểu câu.')
              ],
              questions: [
                MATCH('Nối câu với kiểu câu phù hợp.', [['Em quét nhà.', 'Ai làm gì?'], ['Trời rất lạnh.', 'Ai thế nào?'], ['Minh là lớp trưởng.', 'Ai là gì?']], 'Em quét nhà nêu hoạt động; trời rất lạnh nêu trạng thái; Minh là lớp trưởng giới thiệu.'),
                MC('Câu "Trời hôm nay rất đẹp." thuộc kiểu câu nào?', ['Ai thế nào?', 'Ai làm gì?', 'Ai là gì?'], 0, 'Câu nêu đặc điểm của trời nên thuộc kiểu Ai thế nào?'),
                FILL('Câu hỏi thường kết thúc bằng dấu __', ['?', 'chấm hỏi', 'dấu chấm hỏi'], 'Câu hỏi kết thúc bằng dấu chấm hỏi.'),
                MC('Câu nào là câu khiến?', ['Em hãy giữ trật tự.', 'Em đang học bài.', 'Em là học sinh.'], 0, 'Câu có từ "hãy" yêu cầu làm việc gì đó.')
              ]
            },
            {
              title: 'Trạng ngữ',
              summary: 'Nhận biết trạng ngữ chỉ thời gian, nơi chốn.',
              content: [
                C('Trạng ngữ bổ sung ý nghĩa về thời gian, nơi chốn, nguyên nhân, mục đích cho câu.'),
                E('Ví dụ', 'Buổi sáng, em đi học. → "Buổi sáng" là trạng ngữ chỉ thời gian.'),
                TIP('Trạng ngữ có thể đứng đầu, giữa hoặc cuối câu, thường ngăn cách bằng dấu phẩy.')
              ],
              questions: [
                MC('Trạng ngữ trong câu "Buổi sáng, em đi học." là:', ['Buổi sáng', 'em', 'đi học'], 0, '"Buổi sáng" bổ sung thời gian cho câu.'),
                FILL('Trạng ngữ chỉ thời gian thường trả lời cho câu hỏi __', ['Khi nào', 'Bao giờ', 'khi nào', 'bao giờ'], 'Trạng ngữ chỉ thời gian trả lời câu hỏi Khi nào? Bao giờ?'),
                TF('Trạng ngữ có thể đứng đầu, giữa hoặc cuối câu.', true, 'Trạng ngữ linh hoạt vị trí trong câu.'),
                MC('Trạng ngữ trong câu "Trong vườn, hoa nở rộ." chỉ gì?', ['nơi chốn', 'thời gian', 'nguyên nhân'], 0, '"Trong vườn" chỉ nơi chốn.')
              ]
            }
          ]
        },
        {
          title: 'Đọc hiểu và cảm thụ', icon: '📚',
          description: 'Đọc đoạn văn tả biển và sắp xếp câu.',
          lessons: [
            {
              title: 'Biển buổi sáng',
              summary: 'Đọc hiểu đoạn văn tả cảnh biển.',
              content: [
                PASSAGE('Buổi sáng, biển xanh biếc như tấm gương khổng lồ. Những con sóng nhẹ nhàng vỗ vào bờ cát trắng. Đàn hải âu chao liệng trên mặt nước. Xa xa, những con thuyền nhỏ ra khơi đánh cá. Em đứng trên bờ, hít căng lồng ngực làn gió mặn mòi của biển.'),
                C('Bé đọc đoạn văn và cảm nhận vẻ đẹp của biển buổi sáng.'),
                TIP('Hình ảnh so sánh "như tấm gương khổng lồ" gợi tả mặt biển phẳng lặng, sáng trong.')
              ],
              questions: [
                MC('Buổi sáng, biển có màu gì?', ['xanh biếc', 'đỏ rực', 'vàng óng'], 0, 'Câu đầu nói biển xanh biếc như tấm gương khổng lồ.', { passage: 'Buổi sáng, biển xanh biếc như tấm gương khổng lồ. Những con sóng nhẹ nhàng vỗ vào bờ cát trắng. Đàn hải âu chao liệng trên mặt nước. Xa xa, những con thuyền nhỏ ra khơi đánh cá. Em đứng trên bờ, hít căng lồng ngực làn gió mặn mòi của biển.' }),
                MC('Những con sóng làm gì?', ['nhẹ nhàng vỗ vào bờ cát trắng', 'cuộn dữ dội', 'đóng băng'], 0, 'Đoạn văn nói sóng nhẹ nhàng vỗ vào bờ cát trắng.', { passage: 'Buổi sáng, biển xanh biếc như tấm gương khổng lồ. Những con sóng nhẹ nhàng vỗ vào bờ cát trắng. Đàn hải âu chao liệng trên mặt nước. Xa xa, những con thuyền nhỏ ra khơi đánh cá. Em đứng trên bờ, hít căng lồng ngực làn gió mặn mòi của biển.' }),
                MC('Đàn hải âu làm gì?', ['chao liệng trên mặt nước', 'đậu trên bờ cát', 'bay vào rừng'], 0, 'Đoạn văn nói đàn hải âu chao liệng trên mặt nước.', { passage: 'Buổi sáng, biển xanh biếc như tấm gương khổng lồ. Những con sóng nhẹ nhàng vỗ vào bờ cát trắng. Đàn hải âu chao liệng trên mặt nước. Xa xa, những con thuyền nhỏ ra khơi đánh cá. Em đứng trên bờ, hít căng lồng ngực làn gió mặn mòi của biển.' }),
                MC('Những con thuyền nhỏ làm gì?', ['ra khơi đánh cá', 'nằm trên bờ', 'chở khách du lịch'], 0, 'Đoạn văn nói những con thuyền nhỏ ra khơi đánh cá.', { passage: 'Buổi sáng, biển xanh biếc như tấm gương khổng lồ. Những con sóng nhẹ nhàng vỗ vào bờ cát trắng. Đàn hải âu chao liệng trên mặt nước. Xa xa, những con thuyền nhỏ ra khơi đánh cá. Em đứng trên bờ, hít căng lồng ngực làn gió mặn mòi của biển.' })
              ]
            },
            {
              title: 'Sắp xếp và viết đoạn',
              summary: 'Sắp xếp câu thành đoạn văn mạch lạc.',
              content: [
                C('Sắp xếp các câu theo trình tự sự việc để tạo đoạn văn mạch lạc.'),
                E('Mở đầu nêu thời gian, sự việc; các câu sau kể tiếp; câu cuối nêu kết quả hoặc cảm xúc.'),
                TIP('Đọc lại đoạn văn sau khi sắp xếp để kiểm tra tính liên kết.')
              ],
              questions: [
                ORDER('Sắp xếp các câu thành đoạn văn hợp lí.', ['Sáng chủ nhật, em cùng bố trồng cây.', 'Bố đào hố, em đặt cây con vào.', 'Hai bố con lấp đất và tưới nước.', 'Cây nhỏ đứng thẳng, xanh tươi trong nắng.'], 'Trình tự: ra vườn, đào hố trồng cây, lấp đất tưới nước, ngắm cây.'),
                MC('Câu nào nên mở đầu đoạn văn?', ['Sáng chủ nhật, em cùng bố trồng cây.', 'Hai bố con lấp đất và tưới nước.', 'Cây nhỏ đứng thẳng, xanh tươi trong nắng.'], 0, 'Câu nêu thời gian và sự việc nên đứng đầu.'),
                TF('Đoạn văn cần các câu liên kết với nhau.', true, 'Các câu cần liên kết để đoạn văn mạch lạc.'),
                FILL('Câu cuối đoạn văn thường nêu kết quả hoặc __', ['cảm xúc', 'cảm nghĩ', 'suy nghĩ'], 'Câu cuối thường nêu kết quả hoặc cảm xúc.')
              ]
            }
          ]
        }
      ]
    }
  ]);
})();
