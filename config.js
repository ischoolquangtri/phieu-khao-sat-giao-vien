/**
 * CẤU HÌNH PHIẾU KHẢO SÁT ĐÁNH GIÁ GIÁO VIÊN
 * -------------------------------------------------------------------------
 * File này được TỰ ĐỘNG GHI bởi trang admin.html (qua Google Apps Script) mỗi khi
 * bấm "Lưu & đồng bộ GitHub". Ảnh giáo viên nằm trong thư mục images/.
 * Nếu sửa tay, hãy giữ nguyên định dạng JSON (khóa và chuỗi trong dấu nháy kép).
 */

window.SURVEY_CONFIG = {
  "configVersion": 5,
  "configRevision": 1797299933496,
  "school": {
    "name": "Trường Hội nhập Quốc tế iSchool Quảng Trị",
    "badge": "Khảo sát chất lượng giáo dục",
    "title": "PHIẾU KHẢO SÁT ĐỘ HÀI LÒNG CỦA PHỤ HUYNH VỀ GIÁO VIÊN",
    "term": "HKI • NĂM HỌC 2026-2027",
    "logoText": "iS",
    "logoUrl": "",
    "privacyNote": "Phiếu khảo sát hoàn toàn ẩn danh. Hệ thống không tự động thu thập tên hay email của Quý phụ huynh trừ khi Quý phụ huynh chủ động cung cấp.",
    "welcomeParagraphs": [
      "Trường Hội nhập Quốc tế iSchool Quảng Trị chân thành cảm ơn Quý phụ huynh đã tin tưởng lựa chọn iSchool để đồng hành cùng Quý phụ huynh trong việc chăm sóc và giáo dục con trẻ.",
      "Bên cạnh vai trò rất lớn của trường học, gia đình cũng có tầm ảnh hưởng nhất định đến sự nghiệp giáo dục thế hệ trẻ. Vì vậy, nhà trường thực hiện bảng khảo sát độ hài lòng của phụ huynh học sinh về giáo viên đứng lớp nhằm cải thiện và nâng cao hơn nữa chất lượng chăm sóc và giáo dục trẻ.",
      "Nhà trường kính mong Quý phụ huynh dành ít phút thời gian quý báu để hoàn thành phiếu khảo sát này. Chân thành cảm ơn Quý phụ huynh và kính chúc Quý phụ huynh sức khỏe, thành công!"
    ],
    "thankYouTitle": "Xin chân thành cảm ơn Quý phụ huynh!",
    "thankYouMessage": "Ý kiến đóng góp quý báu của Quý phụ huynh đã được ghi nhận. Đây là động lực để nhà trường và đội ngũ giáo viên ngày càng hoàn thiện chất lượng chăm sóc và giảng dạy.",
    "className": "LỚP SUNSHINE 1"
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
          "assignments": [
            {
              "teacherId": "sunshine-1-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "sunshine-1-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "sunshine-1-gv-3",
              "role": "Nhân Viên Bảo Mẫu ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139180281",
              "role": "GV Bộ môn Tiếng Anh ",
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
          "assignments": [
            {
              "teacherId": "sunny-3-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "sunny-3-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139180281",
              "role": "GV Bộ môn Tiếng Anh ",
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
          "assignments": [
            {
              "teacherId": "nursery-1-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "nursery-1-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "nursery-1-gv-3",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139450567",
              "role": "GV Bộ môn Tiếng Anh ",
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
          "assignments": [
            {
              "teacherId": "kindy-3-1-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "kindy-3-1-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139450567",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm Nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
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
          "assignments": [
            {
              "teacherId": "kindy-3-2-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "kindy-3-2-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139450567",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm Nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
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
          "assignments": [
            {
              "teacherId": "kindy-4-1-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "kindy-4-1-gv-2",
              "role": "GV Chủ nhiệm ",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797141114606",
              "role": "GV Chủ Nhiệm ",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139180281",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm Nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149450230",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic ",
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
          "assignments": [
            {
              "teacherId": "kindy-4-2-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "kindy-4-2-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797151124831",
              "role": "GV Chủ Nhiệm ",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139180281",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm Nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149450230",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic ",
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
          "assignments": [
            {
              "teacherId": "kindy-5-1-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "kindy-5-1-gv-2",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797153091027",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139180281",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic ",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "kindy-5-2",
          "name": "LỚP KINDY 5.2",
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
          "assignments": [
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797153091027",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxln02x5pb65",
              "role": "GV Chủ Nhiệm ",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-mxln2gtbk5bh",
              "role": "GV Chủ Nhiệm ",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxlnalzrhqcw",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            }
          ]
        }
      ]
    },
    {
      "id": "tieu-hoc",
      "name": "Tiểu học",
      "classes": [
        {
          "id": "lop-1a",
          "name": "LỚP 4B",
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
          "assignments": [
            {
              "teacherId": "gv-mxmk5s9ae2o6",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797153091027",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmnc747f6iy",
              "role": "GV Bộ môn Âm nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-4a-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-4",
              "role": "GV Tin/AI",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmna1ld725e",
              "role": "GV Giáo dục cảm xúc",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-2",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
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
              "Phối hợp  Phụ huynh nhắc nhở học sinh rèn luyện ý thức gọn gàng, ngăn nắp, lễ phép."
            ]
          },
          "assignments": [
            {
              "teacherId": "lop-2a-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-3",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-2",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmna1ld725e",
              "role": "GV Bộ môn GDCX",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmnc747f6iy",
              "role": "GV Bộ môn Âm Nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-4",
              "role": "GV Tin/AI",
              "criteriaType": "subject",
              "required": true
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
          "assignments": [
            {
              "teacherId": "lop-3a-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-2",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Tiếng Anh NNN",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxlnalzrhqcw",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmna1ld725e",
              "role": "GV Bộ môn GDCX",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-4",
              "role": "GV Tin học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-3",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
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
          "assignments": [
            {
              "teacherId": "lop-3b-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "lop-3b-gv-2",
              "role": "GV Bộ môn",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-3b-gv-3",
              "role": "GV Bộ môn",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-3b-gv-4",
              "role": "GV Bộ môn",
              "criteriaType": "subject",
              "required": true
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
          "assignments": [
            {
              "teacherId": "gv-mxmk5s9ae2o6",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-1797153091027",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmnc747f6iy",
              "role": "GV Âm nhạc",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-2",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-2",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-4",
              "role": "GV Tin/AI",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-3",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmna1ld725e",
              "role": "GV Bộ môn GDCX",
              "criteriaType": "subject",
              "required": true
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
          "assignments": [
            {
              "teacherId": "lop-5a-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-mxlnalzrhqcw",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-2",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-4",
              "role": "GV Tin/AI",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-2",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-3",
              "role": "GV Tiểu học",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-mxmna1ld725e",
              "role": "GV Bộ môn GDCX",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm nhạc ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139403550",
              "role": "GV Bộ môn",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            }
          ]
        },
        {
          "id": "tieu-hoc-lop-1797213386747",
          "name": "Lớp 1A",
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
          "assignments": [
            {
              "teacherId": "lop-1a-gv-1",
              "role": "GV Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "lop-2a-gv-2",
              "role": "GV Phó Chủ nhiệm",
              "criteriaType": "homeroom",
              "required": true
            },
            {
              "teacherId": "gv-mxmna1ld725e",
              "role": "GV Bộ môn GDCX",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-3",
              "role": "GV Tiếng Trung",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149277588",
              "role": "GV Bộ môn Thể Dục",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139664802",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797149273447",
              "role": "GV Bộ môn Aerobic",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-2",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797153091027",
              "role": "GV Bộ môn Tiếng Anh ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797140376738",
              "role": "GV Bộ môn Thể Dục ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139652355",
              "role": "GV Bộ môn Mỹ Thuật ",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "lop-1a-gv-4",
              "role": "GV Tin/AI",
              "criteriaType": "subject",
              "required": true
            },
            {
              "teacherId": "gv-1797139655858",
              "role": "GV Bộ môn Âm nhạc ",
              "criteriaType": "subject",
              "required": true
            }
          ]
        }
      ]
    }
  ],
  "feedbackQuestion": {
    "label": "Góp ý cụ thể của Quý phụ huynh để nâng cao chất lượng chăm sóc và giáo dục tại Trường (nếu có):",
    "placeholder": "Chia sẻ thêm cảm nhận, đề xuất hoặc lời nhắn gửi đến nhà trường và các thầy cô...",
    "required": false
  },
  "configUpdatedBy": "Trà Giang",
  "configUpdatedAt": "2026-12-15T01:58:53.496Z",
  "teacherDirectory": [
    {
      "id": "sunshine-1-gv-1",
      "name": "Nguyễn Thị Thảo ",
      "phone": "0345041590",
      "avatarUrl": "images/gv-c6b276b0acbc.jpg"
    },
    {
      "id": "sunshine-1-gv-2",
      "name": "Nguyễn Thị Dạ Hương ",
      "phone": "0989116518",
      "avatarUrl": "images/gv-b0ef6b8d628c.jpg"
    },
    {
      "id": "sunshine-1-gv-3",
      "name": "Dương Thị Minh Thủy ",
      "phone": "0915043957",
      "avatarUrl": "images/gv-02bf73e980e6.jpg"
    },
    {
      "id": "gv-1797139180281",
      "name": "Phan Thị Quỳnh Trang",
      "phone": "0947086355",
      "avatarUrl": "images/gv-478514687ac7.jpg"
    },
    {
      "id": "sunny-3-gv-1",
      "name": "Trần Thị Tuyết Trinh",
      "phone": "",
      "avatarUrl": "images/gv-1a46d193a889.jpg"
    },
    {
      "id": "sunny-3-gv-2",
      "name": "Trần Thị Hồng Diễm",
      "phone": "",
      "avatarUrl": "images/gv-2412e1a03927.jpg"
    },
    {
      "id": "gv-1797149273447",
      "name": "Đỗ  Thị Huyền",
      "phone": "",
      "avatarUrl": "images/gv-e1bd2967b950.jpg"
    },
    {
      "id": "gv-1797149277588",
      "name": "Trần Văn Khang ",
      "phone": "",
      "avatarUrl": "images/gv-bcd3c45d51b9.jpg"
    },
    {
      "id": "nursery-1-gv-1",
      "name": "Trần Thị Mỹ Tâm ",
      "phone": "",
      "avatarUrl": "images/gv-bb7ea19d24ee.jpg"
    },
    {
      "id": "nursery-1-gv-2",
      "name": "Nguyễn Thị Thu Xây ",
      "phone": "0914143203",
      "avatarUrl": "images/gv-074af84826a4.jpg"
    },
    {
      "id": "nursery-1-gv-3",
      "name": "Cao Thị Kim Ngân ",
      "phone": "0369360148",
      "avatarUrl": "images/gv-cf84f7ba028a.jpg"
    },
    {
      "id": "gv-1797139403550",
      "name": "Villanueva Mel Calirner",
      "phone": "0396.925.174",
      "avatarUrl": "images/gv-fba307f1df9f.jpg"
    },
    {
      "id": "gv-1797139450567",
      "name": "Đào Tiên ",
      "phone": "",
      "avatarUrl": "images/gv-be172a1071cd.jpg"
    },
    {
      "id": "kindy-3-1-gv-1",
      "name": "Nguyễn Thị Hương Chi ",
      "phone": "",
      "avatarUrl": "images/gv-983086531374.jpg"
    },
    {
      "id": "kindy-3-1-gv-2",
      "name": "Ngô Thị Thúy ",
      "phone": "",
      "avatarUrl": "images/gv-4fed4375d968.jpg"
    },
    {
      "id": "gv-1797139652355",
      "name": "Trần Thị Hoàng Yến ",
      "phone": "0915034016",
      "avatarUrl": "images/gv-02b31aed5733.jpg"
    },
    {
      "id": "gv-1797139655858",
      "name": "Nguyễn Thế Vũ ",
      "phone": "0889.900.332",
      "avatarUrl": "images/gv-f31504d0d067.jpg"
    },
    {
      "id": "gv-1797139664802",
      "name": "Phạm Chí Thanh ",
      "phone": "0935784767",
      "avatarUrl": "images/gv-46df6ba27b2e.jpg"
    },
    {
      "id": "kindy-3-2-gv-1",
      "name": "Nguyễn Thái Khánh Hoàng ",
      "phone": "0947241468",
      "avatarUrl": "images/gv-f180ec751af3.jpg"
    },
    {
      "id": "kindy-3-2-gv-2",
      "name": "Hồ Thị Chinh ",
      "phone": "",
      "avatarUrl": "images/gv-63ec11d6822d.jpg"
    },
    {
      "id": "gv-1797140376738",
      "name": "Lê Ngọc Tuấn ",
      "phone": "0981368845",
      "avatarUrl": "images/gv-8b95bfcd0466.jpg"
    },
    {
      "id": "kindy-4-1-gv-1",
      "name": "Võ Thị Thu Hồng ",
      "phone": "",
      "avatarUrl": "images/gv-bdf4091a50f7.jpg"
    },
    {
      "id": "kindy-4-1-gv-2",
      "name": "Nguyễn Thị Hoài Thương ",
      "phone": "0763.606.484",
      "avatarUrl": "images/gv-45344c583dc7.jpg"
    },
    {
      "id": "gv-1797141114606",
      "name": "Nguyễn Thị Hằng Mơ",
      "phone": "",
      "avatarUrl": "images/gv-1a4f8b39d4bc.jpg"
    },
    {
      "id": "gv-1797149450230",
      "name": "Trần Quang Nghĩa",
      "phone": "0935.414.246",
      "avatarUrl": "images/gv-ccdbf12a98dc.jpg"
    },
    {
      "id": "kindy-4-2-gv-1",
      "name": "Cao Thị Thủy",
      "phone": "0384.423.737",
      "avatarUrl": "images/gv-b88c88f757e4.jpg"
    },
    {
      "id": "kindy-4-2-gv-2",
      "name": "Hoàng Thị Diệu hảo ",
      "phone": "",
      "avatarUrl": "images/gv-8acacf70c27e.jpg"
    },
    {
      "id": "gv-1797151124831",
      "name": "Trần Thị Nguyên Hoa ",
      "phone": "",
      "avatarUrl": "images/gv-8a721ff49f17.jpg"
    },
    {
      "id": "kindy-5-1-gv-1",
      "name": "Lê Thị Thu Hoài ",
      "phone": "",
      "avatarUrl": "images/gv-323021dc2f32.jpg"
    },
    {
      "id": "kindy-5-1-gv-2",
      "name": "Lê Thị Ngọc Châu ",
      "phone": "",
      "avatarUrl": "images/gv-2e4a436ad089.jpg"
    },
    {
      "id": "gv-1797153091027",
      "name": "Amy Ruiz",
      "phone": "",
      "avatarUrl": "images/gv-17ee39323602.jpg"
    },
    {
      "id": "lop-1a-gv-1",
      "name": "Nguyễn Thị Hoàng Diệu ",
      "phone": "",
      "avatarUrl": "images/gv-b74959cfc012.jpg"
    },
    {
      "id": "lop-1a-gv-2",
      "name": "Trần Bảo Ngọc ",
      "phone": "",
      "avatarUrl": "images/gv-869e8da0381a.jpg"
    },
    {
      "id": "lop-1a-gv-3",
      "name": "Lương Thị Minh Phương ",
      "phone": "",
      "avatarUrl": "images/gv-5b6bd2141ad4.jpg"
    },
    {
      "id": "lop-1a-gv-4",
      "name": "Trần Ngọc Khánh Quỳnh",
      "phone": "",
      "avatarUrl": "images/gv-929a70f75b46.jpg"
    },
    {
      "id": "lop-2a-gv-1",
      "name": "Trần Thị Huyền",
      "phone": "",
      "avatarUrl": "images/gv-3df05eb0c770.jpg"
    },
    {
      "id": "lop-2a-gv-2",
      "name": "Trần Thị Quỳnh",
      "phone": "",
      "avatarUrl": "images/gv-b75f0a50315d.jpg"
    },
    {
      "id": "lop-2a-gv-3",
      "name": "Trần Thị  Thanh Bình",
      "phone": "",
      "avatarUrl": "images/gv-af7b50579e14.jpg"
    },
    {
      "id": "lop-3a-gv-1",
      "name": "Võ Thị Thuý Hương",
      "phone": "",
      "avatarUrl": "images/gv-9e89d91189f4.jpg"
    },
    {
      "id": "lop-3a-gv-2",
      "name": "GV Bộ môn 1 - 3A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-3a-gv-3",
      "name": "GV Bộ môn 2 - 3A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-3a-gv-4",
      "name": "GV Bộ môn 3 - 3A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-3b-gv-1",
      "name": "GV Chủ nhiệm - 3B",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-3b-gv-2",
      "name": "GV Bộ môn 1 - 3B",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-3b-gv-3",
      "name": "GV Bộ môn 2 - 3B",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-3b-gv-4",
      "name": "GV Bộ môn 3 - 3B",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-4a-gv-1",
      "name": "Hoàng Thị Ngọc Nhung",
      "phone": "",
      "avatarUrl": "images/gv-8474ee119ffe.jpg"
    },
    {
      "id": "lop-4a-gv-2",
      "name": "GV Bộ môn 1 - 4A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-4a-gv-3",
      "name": "GV Bộ môn 2 - 4A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-4a-gv-4",
      "name": "GV Bộ môn 3 - 4A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-5a-gv-1",
      "name": "Phạm Thị  Lệ Quyên",
      "phone": "",
      "avatarUrl": "images/gv-4c5c3fc76f02.jpg"
    },
    {
      "id": "lop-5a-gv-2",
      "name": "GV Bộ môn 1 - 5A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-5a-gv-3",
      "name": "GV Bộ môn 2 - 5A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "lop-5a-gv-4",
      "name": "GV Bộ môn 3 - 5A",
      "phone": "",
      "avatarUrl": ""
    },
    {
      "id": "gv-mxln02x5pb65",
      "name": "Phan Thị Thùy Trang ",
      "phone": "",
      "avatarUrl": "images/gv-58d4ef14c9d0.jpg"
    },
    {
      "id": "gv-mxln2gtbk5bh",
      "name": "Nguyễn Thị Thúy Hiền ",
      "phone": "",
      "avatarUrl": "images/gv-3a9fe0964c19.jpg"
    },
    {
      "id": "gv-mxlnalzrhqcw",
      "name": "Lê Cảnh Thúy Phương ",
      "phone": "",
      "avatarUrl": "images/gv-67e7f9d9e6a9.jpg"
    },
    {
      "id": "gv-mxmk5s9ae2o6",
      "name": "Hoàng Thị Loan",
      "phone": "",
      "avatarUrl": "images/gv-83c236c29f48.jpg"
    },
    {
      "id": "gv-mxmlge44ig5a",
      "name": "Phạm Thị Lệ Quyên",
      "phone": "",
      "avatarUrl": "images/gv-4c5c3fc76f02.jpg"
    },
    {
      "id": "gv-mxmna1ld725e",
      "name": "Nguyễn Thị Thùy Linh ",
      "phone": "",
      "avatarUrl": "images/gv-5ad447b1c6b4.jpg"
    },
    {
      "id": "gv-mxmnc747f6iy",
      "name": "Nguyễn Văn Thuấn ",
      "phone": "",
      "avatarUrl": "images/gv-d96d05b0cd2b.jpg"
    }
  ]
};
