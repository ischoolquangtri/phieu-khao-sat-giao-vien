/**
 * CẤU HÌNH PHIẾU KHẢO SÁT ĐÁNH GIÁ GIÁO VIÊN
 * -------------------------------------------------------------------------
 * File này được TỰ ĐỘNG GHI bởi trang admin.html (qua Google Apps Script) mỗi khi
 * bấm "Lưu & đồng bộ GitHub". Ảnh giáo viên nằm trong thư mục images/.
 * Nếu sửa tay, hãy giữ nguyên định dạng JSON (khóa và chuỗi trong dấu nháy kép).
 */

window.SURVEY_CONFIG = {
  "configVersion": 4,
  "configRevision": 1797153352562,
  "school": {
    "name": "Trường Hội nhập Quốc tế iSchool Quảng Trị",
    "badge": "Khảo sát chất lượng giáo dục",
    "title": "PHIẾU KHẢO SÁT ĐỘ HÀI LÒNG CỦA PHỤ HUYNH VỀ GIÁO VIÊN",
    "className": "LỚP SUNSHINE 1",
    "term": "HKI • NĂM HỌC 2026-2027",
    "logoText": "iS",
    "logoUrl": "",
    "privacyNote": "Phiếu khảo sát hoàn toàn ẩn danh. Hệ thống không tự động thu thập tên hay email của Quý phụ huynh trừ khi Quý phụ huynh chủ động cung cấp.",
    "welcomeParagraphs": [
      "Hệ thống trường Hội nhập Quốc tế iSchool chân thành cảm ơn Quý phụ huynh đã tin tưởng lựa chọn iSchool được đồng hành cùng quý vị trong việc chăm sóc và giáo dục con trẻ.",
      "Bên cạnh vai trò rất lớn của trường học, gia đình cũng có tầm hưởng nhất định đến sự nghiệp giáo dục thế hệ trẻ. Vì vậy, nhà trường thực hiện bảng khảo sát độ hài lòng của phụ huynh học sinh về giáo viên đứng lớp nhằm cải thiện và nâng cao hơn nữa chất lượng chăm sóc và giáo dục trẻ.",
      "Nhà trường kính mong Quý phụ huynh dành ít phút thời gian quý báu để hoàn thành phiếu khảo sát này. Chân thành cảm ơn Quý phụ huynh và kính chúc Quý phụ huynh sức khỏe, thành công!"
    ],
    "thankYouTitle": "Xin chân thành cảm ơn Quý phụ huynh!",
    "thankYouMessage": "Ý kiến đóng góp quý báu của Quý phụ huynh đã được ghi nhận. Đây là động lực để nhà trường và đội ngũ giáo viên ngày càng hoàn thiện chất lượng chăm sóc và giảng dạy."
  },
  "submission": {
    "webhookUrl": "https://script.google.com/macros/s/AKfycbzHLhEl1dQijY_kDxTRr-6S-9t1pApe6ZZWnsGYMwzzHCK1sQS4PrryK1Zn-1TeGb-TnQ/exec"
  },
  "ratingScale": [
    {
      "value": 10,
      "label": "Hoàn toàn hài lòng",
      "shortLabel": "10đ",
      "color": "emerald"
    },
    {
      "value": 9,
      "label": "Hài lòng",
      "shortLabel": "9đ",
      "color": "teal"
    },
    {
      "value": 8,
      "label": "Bình thường",
      "shortLabel": "8đ",
      "color": "amber"
    },
    {
      "value": 7,
      "label": "Không hài lòng",
      "shortLabel": "7đ",
      "color": "orange"
    },
    {
      "value": 0,
      "label": "Hoàn toàn không hài lòng",
      "shortLabel": "0đ",
      "color": "rose"
    }
  ],
  "criteriaSets": {
    "homeroom": [
      "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
      "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
      "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
      "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
      "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
      "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
      "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
      "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
      "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
      "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
    ],
    "subject": [
      "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
      "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
      "Tạo mối quan hệ thân thiện giữa thầy và trò.",
      "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
      "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
      "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
      "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
      "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
      "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
      "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
    ]
  },
  "defaultGradeLevelId": "mam-non",
  "defaultClassId": "kindy-5-2",
  "gradeLevels": [
    {
      "id": "mam-non",
      "name": "Mầm non",
      "classes": [
        {
          "id": "sunshine-1",
          "name": "LỚP SUNSHINE 1",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "sunshine-1-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Nguyễn Thị Thảo ",
              "phone": "0345041590",
              "avatarUrl": "images/gv-c6b276b0acbc.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "sunshine-1-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Nguyễn Thị Dạ Hương ",
              "phone": "0989116518",
              "avatarUrl": "images/gv-b0ef6b8d628c.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "sunshine-1-gv-3",
              "role": "Nhân Viên Bảo Mẫu ",
              "name": "Dương Thị Minh Thủy ",
              "phone": "0915043957",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797139180281",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Phan Thị Quỳnh Trang",
              "phone": "0947086355",
              "avatarUrl": "images/gv-478514687ac7.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "sunny-3",
          "name": "LỚP SUNNY 3",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "sunny-3-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Trần Thị Tuyết Trinh",
              "phone": "",
              "avatarUrl": "images/gv-1a46d193a889.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "sunny-3-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Trần Thị Hồng Diễm",
              "phone": "",
              "avatarUrl": "images/gv-2412e1a03927.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "name": "Đỗ Huyền",
              "phone": "",
              "avatarUrl": "images/gv-e1bd2967b950.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục ",
              "name": "Trần Văn Khang ",
              "phone": "",
              "avatarUrl": "images/gv-bcd3c45d51b9.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "nursery-1",
          "name": "LỚP NURSERY 1",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "nursery-1-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Trần Thị Mỹ Tâm ",
              "phone": "",
              "avatarUrl": "images/gv-bb7ea19d24ee.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "nursery-1-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Nguyễn Thị Thu Xây ",
              "phone": "0914143203",
              "avatarUrl": "images/gv-074af84826a4.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "nursery-1-gv-3",
              "role": "GV Chủ nhiệm",
              "name": "Cao Thị Kim Ngân ",
              "phone": "0369360148",
              "avatarUrl": "images/gv-cf84f7ba028a.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Villanueva Mel Calirner",
              "phone": "",
              "avatarUrl": "images/gv-fba307f1df9f.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797139450567",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Đào Tiên ",
              "phone": "",
              "avatarUrl": "images/gv-be172a1071cd.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-3-1",
          "name": "LỚP KINDY 3.1",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "kindy-3-1-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Nguyễn Thị Hương Chi ",
              "phone": "",
              "avatarUrl": "images/gv-983086531374.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "kindy-3-1-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Ngô Thị Thúy ",
              "phone": "",
              "avatarUrl": "images/gv-4fed4375d968.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797139642418",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Villanueva Mel Calirner",
              "phone": "",
              "avatarUrl": "images/gv-fba307f1df9f.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797139645655",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Đào Tiên ",
              "phone": "",
              "avatarUrl": "images/gv-be172a1071cd.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "name": "Trần Thị Hoàng Yến ",
              "phone": "0915034016",
              "avatarUrl": "images/gv-02b31aed5733.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797139655858",
              "role": "GV Bộ môn Âm Nhạc ",
              "name": "Nguyễn Thế Vũ ",
              "phone": "",
              "avatarUrl": "images/gv-f31504d0d067.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797139661012",
              "role": "GV Bộ môn Aerobic ",
              "name": "Đỗ Huyền ",
              "phone": "",
              "avatarUrl": "images/gv-e1bd2967b950.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "name": "Phạm Chí Thanh ",
              "phone": "0935784767",
              "avatarUrl": "images/gv-46df6ba27b2e.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-3-2",
          "name": "LỚP KINDY 3.2",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "kindy-3-2-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Nguyễn Thái Khánh Hoàng ",
              "phone": "0947241468",
              "avatarUrl": "images/gv-f180ec751af3.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "kindy-3-2-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Hồ Thị Chinh ",
              "phone": "",
              "avatarUrl": "images/gv-63ec11d6822d.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797140359569",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Villanueva Mel Calirner",
              "phone": "",
              "avatarUrl": "images/gv-fba307f1df9f.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797140362362",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Đào Tiên ",
              "phone": "",
              "avatarUrl": "images/gv-be172a1071cd.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797140365554",
              "role": "GV Bộ môn Âm Nhạc ",
              "name": "Nguyễn Thế Vũ ",
              "phone": "",
              "avatarUrl": "images/gv-f31504d0d067.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797140371419",
              "role": "GV Bộ môn Aerobic ",
              "name": "Đỗ Huyền ",
              "phone": "",
              "avatarUrl": "images/gv-e1bd2967b950.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "name": "Lê Ngọc Tuấn ",
              "phone": "0981368845",
              "avatarUrl": "images/gv-8b95bfcd0466.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797140383844",
              "role": "GV Bộ môn Mỹ Thuật ",
              "name": "Trần Thị Hoàng Yến ",
              "phone": "0915034016",
              "avatarUrl": "images/gv-02b31aed5733.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-4-1",
          "name": "LỚP KINDY 4.1",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "kindy-4-1-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Võ Thị Thu Hồng ",
              "phone": "",
              "avatarUrl": "images/gv-bdf4091a50f7.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "kindy-4-1-gv-2",
              "role": "GV Chủ nhiệm ",
              "name": "Nguyễn Thị Hoài Thương ",
              "phone": "",
              "avatarUrl": "images/gv-45344c583dc7.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797141114606",
              "role": "GV Chủ Nhiệm ",
              "name": "Nguyễn Thị Hằng Mơ",
              "phone": "",
              "avatarUrl": "images/gv-1a4f8b39d4bc.jpg",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "id": "gv-1797141116877",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Villanueva Mel Calirner",
              "phone": "",
              "avatarUrl": "images/gv-fba307f1df9f.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797141120013",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Phan Thị Quỳnh Trang ",
              "phone": "0947086355",
              "avatarUrl": "images/gv-478514687ac7.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797141125222",
              "role": "GV Bộ môn Âm Nhạc ",
              "name": "Nguyễn Thế Vũ ",
              "phone": "",
              "avatarUrl": "images/gv-f31504d0d067.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797141128902",
              "role": "GV Bộ môn Mỹ Thuật ",
              "name": "Trần Thị Hoàng Yến",
              "phone": "",
              "avatarUrl": "images/gv-02b31aed5733.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797149442578",
              "role": "GV Bộ môn Aerobic ",
              "name": "Đỗ  Thị Huyền ",
              "phone": "",
              "avatarUrl": "images/gv-e1bd2967b950.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797149450230",
              "role": "GV Bộ môn Thể Dục ",
              "name": "Trần Quang Nghĩa",
              "phone": "",
              "avatarUrl": "images/gv-ccdbf12a98dc.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-4-2",
          "name": "LỚP KINDY 4.2",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "kindy-4-2-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Cao Thị Thủy",
              "phone": "",
              "avatarUrl": "images/gv-b88c88f757e4.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "kindy-4-2-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Hoàng Thị Diệu hảo ",
              "phone": "",
              "avatarUrl": "images/gv-8acacf70c27e.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797151124831",
              "role": "GV Chủ Nhiệm ",
              "name": "Trần Thị Nguyên Hoa ",
              "phone": "",
              "avatarUrl": "images/gv-8a721ff49f17.jpg",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "id": "gv-1797151127863",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Villanueva Mel Calirner",
              "phone": "",
              "avatarUrl": "images/gv-fba307f1df9f.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797151131676",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Phan Thị Quỳnh Trang",
              "phone": "",
              "avatarUrl": "images/gv-478514687ac7.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797151135136",
              "role": "GV Bộ môn Aerobic ",
              "name": "Đỗ Thị Huyền ",
              "phone": "",
              "avatarUrl": "images/gv-e1bd2967b950.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797151138563",
              "role": "GV Bộ môn Âm Nhạc ",
              "name": "Nguyễn Thế Vũ ",
              "phone": "",
              "avatarUrl": "images/gv-f31504d0d067.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797151142268",
              "role": "GV Bộ môn Mỹ Thuật ",
              "name": "Trần Thị Hoàng Yến ",
              "phone": "",
              "avatarUrl": "images/gv-02b31aed5733.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797151146791",
              "role": "GV Bộ môn Thể Dục ",
              "name": "Trần Quang Nghĩa ",
              "phone": "",
              "avatarUrl": "images/gv-ccdbf12a98dc.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-5-1",
          "name": "LỚP KINDY 5.1",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "kindy-5-1-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Lê Thị Thu Hoài ",
              "phone": "",
              "avatarUrl": "images/gv-323021dc2f32.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "kindy-5-1-gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Lê Thị Ngọc Châu ",
              "phone": "",
              "avatarUrl": "images/gv-2e4a436ad089.jpg",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "gv-1797153091027",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Amy Ruiz",
              "phone": "",
              "avatarUrl": "images/gv-17ee39323602.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797153094309",
              "role": "GV Bộ môn Tiếng Anh ",
              "name": "Phan Thị Quỳnh Trang",
              "phone": "",
              "avatarUrl": "images/gv-478514687ac7.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797153098504",
              "role": "GV Bộ môn Âm nhạc ",
              "name": "Nguyễn Thế Vũ ",
              "phone": "",
              "avatarUrl": "images/gv-f31504d0d067.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797153101187",
              "role": "GV Bộ môn Mỹ Thuật ",
              "name": "Trần Thị Hoàng Yến ",
              "phone": "",
              "avatarUrl": "images/gv-02b31aed5733.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797153106345",
              "role": "GV Bộ môn Aerobic ",
              "name": "Đỗ Thị Huyền ",
              "phone": "",
              "avatarUrl": "images/gv-e1bd2967b950.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-1797153112209",
              "role": "GV Bộ môn Thể Dục ",
              "name": "Phạm Chí Thanh ",
              "phone": "",
              "avatarUrl": "images/gv-46df6ba27b2e.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-5-2",
          "name": "LỚP KINDY 5.2",
          "teachers": [
            {
              "id": "gv-1",
              "role": "GV Chủ nhiệm",
              "name": "Nguyễn Thị Hoài Thương",
              "phone": "0763.606.484",
              "avatarUrl": "images/gv-1.jpg",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "id": "gv-2",
              "role": "GV Chủ nhiệm",
              "name": "Cao Thị Thủy",
              "phone": "0384.423.737",
              "avatarUrl": "images/gv-2.jpg",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "id": "gv-3",
              "role": "GVBM Tiếng Anh",
              "name": "Đoàn Lệ Thủy",
              "phone": "0702.466.440",
              "avatarUrl": "images/gv-3.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-4",
              "role": "GV Tiếng Anh Nước Ngoài",
              "name": "Villanueva Mel Calirner",
              "phone": "0396.925.174",
              "avatarUrl": "images/gv-4.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-5",
              "role": "GV Mỹ thuật",
              "name": "Lê Tiến Duật",
              "phone": "0935.128.767",
              "avatarUrl": "images/gv-5.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-6",
              "role": "GV Thể dục",
              "name": "Phạm Chí Thanh",
              "phone": "0935.784.767",
              "avatarUrl": "images/gv-6.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-7",
              "role": "GV Thể dục",
              "name": "Trần Quang Nghĩa",
              "phone": "0935.414.246",
              "avatarUrl": "images/gv-7.jpg",
              "criteriaType": "subject",
              "required": true
            },
            {
              "id": "gv-8",
              "role": "GV Âm nhạc",
              "name": "Nguyễn Thế Vũ",
              "phone": "0889.900.332",
              "avatarUrl": "images/gv-8.jpg",
              "criteriaType": "subject",
              "required": true
            }
          ],
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          }
        }
      ]
    },
    {
      "id": "tieu-hoc",
      "name": "Tiểu học",
      "classes": [
        {
          "id": "lop-1a",
          "name": "LỚP 1A",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "lop-1a-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "GV Chủ nhiệm - 1A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-1a-gv-2",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 1 - 1A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-1a-gv-3",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 2 - 1A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-1a-gv-4",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 3 - 1A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            }
          ]
        },
        {
          "id": "lop-2a",
          "name": "LỚP 2A",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "lop-2a-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "GV Chủ nhiệm - 2A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-2a-gv-2",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 1 - 2A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-2a-gv-3",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 2 - 2A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-2a-gv-4",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 3 - 2A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            }
          ]
        },
        {
          "id": "lop-3a",
          "name": "LỚP 3A",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "lop-3a-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "GV Chủ nhiệm - 3A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-3a-gv-2",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 1 - 3A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-3a-gv-3",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 2 - 3A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-3a-gv-4",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 3 - 3A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            }
          ]
        },
        {
          "id": "lop-3b",
          "name": "LỚP 3B",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "lop-3b-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "GV Chủ nhiệm - 3B",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-3b-gv-2",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 1 - 3B",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-3b-gv-3",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 2 - 3B",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-3b-gv-4",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 3 - 3B",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            }
          ]
        },
        {
          "id": "lop-4a",
          "name": "LỚP 4A",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "lop-4a-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "GV Chủ nhiệm - 4A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-4a-gv-2",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 1 - 4A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-4a-gv-3",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 2 - 4A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-4a-gv-4",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 3 - 4A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            }
          ]
        },
        {
          "id": "lop-5a",
          "name": "LỚP 5A",
          "criteria": {
            "homeroom": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng; đồng thời tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Tổ chức tốt giờ ăn, giờ ngủ khiến học sinh ăn ngon miệng, ngủ sâu giấc, vệ sinh cá nhân tốt.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Tổ chức cho học sinh tham gia chương trình tham quan dã ngoại đầy đủ, có hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Học sinh ra về đầu tóc, đồ dùng sắp xếp gọn gàng; duy trì kỹ năng chào thầy cô giáo (trước khi ra về) và quý bậc ông, bà, bố, mẹ (khi đến đón trẻ)."
            ],
            "subject": [
              "Gần gũi, tôn trọng, trung thực và hợp tác với phụ huynh trong công tác giáo dục học sinh suốt cả năm học.",
              "Giao tiếp, ứng xử với học sinh một cách mẫu mực, ân cần, tình cảm, tôn trọng, công bằng.",
              "Tạo mối quan hệ thân thiện giữa thầy và trò.",
              "Môi trường giáo dục thân thiện, luôn sáng tạo, học sinh ham học, yêu thích trường, lớp.",
              "Tổ chức các hoạt động học tập trong lớp, ngoài trời đa dạng, phong phú, luôn tạo hứng khởi cho các em trong quá trình học (PH cảm nhận qua HS).",
              "Giáo viên áp dụng công nghệ thông tin vào giảng dạy và học tập một cách có hiệu quả (PH cảm nhận qua học sinh).",
              "Quan tâm đến sự tiến bộ trong học tập và rèn luyện nhân cách của học sinh.",
              "Phối hợp GVCN tổ chức cho học sinh tham gia chương trình ngoại khóa hiệu quả.",
              "Khen ngợi, khích lệ các hoạt động tích cực của học sinh dưới nhiều hình thức (PH cảm nhận qua HS).",
              "Phối hợp GVCN nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "teachers": [
            {
              "id": "lop-5a-gv-1",
              "role": "GV Chủ nhiệm",
              "name": "GV Chủ nhiệm - 5A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "homeroom",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-5a-gv-2",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 1 - 5A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-5a-gv-3",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 2 - 5A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            },
            {
              "id": "lop-5a-gv-4",
              "role": "GV Bộ môn",
              "name": "GV Bộ môn 3 - 5A",
              "phone": "",
              "avatarUrl": "",
              "criteriaType": "subject",
              "required": true,
              "avatar": ""
            }
          ]
        }
      ]
    }
  ],
  "teachers": [
    {
      "id": "sunshine-1-gv-1",
      "role": "GV Chủ nhiệm",
      "name": "Nguyễn Thị Thảo ",
      "phone": "0345041590",
      "avatarUrl": "images/gv-c6b276b0acbc.jpg",
      "criteriaType": "homeroom",
      "required": true,
      "avatar": ""
    },
    {
      "id": "sunshine-1-gv-2",
      "role": "GV Chủ nhiệm",
      "name": "Nguyễn Thị Dạ Hương ",
      "phone": "0989116518",
      "avatarUrl": "images/gv-b0ef6b8d628c.jpg",
      "criteriaType": "homeroom",
      "required": true,
      "avatar": ""
    },
    {
      "id": "sunshine-1-gv-3",
      "role": "Nhân Viên Bảo Mẫu ",
      "name": "Dương Thị Minh Thủy ",
      "phone": "0915043957",
      "avatarUrl": "",
      "criteriaType": "subject",
      "required": true,
      "avatar": ""
    },
    {
      "id": "gv-1797139180281",
      "role": "GV Bộ môn Tiếng Anh ",
      "name": "Phan Thị Quỳnh Trang",
      "phone": "0947086355",
      "avatarUrl": "images/gv-478514687ac7.jpg",
      "criteriaType": "subject",
      "required": true
    }
  ],
  "feedbackQuestion": {
    "label": "Góp ý cụ thể của Quý phụ huynh để nâng cao chất lượng chăm sóc và giáo dục tại Trường (nếu có):",
    "placeholder": "Chia sẻ thêm cảm nhận, đề xuất hoặc lời nhắn gửi đến nhà trường và các thầy cô...",
    "required": false
  },
  "configUpdatedBy": "Trà Giang",
  "configUpdatedAt": "2026-12-13T09:15:52.562Z"
};
