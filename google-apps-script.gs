/**
 * GOOGLE APPS SCRIPT - NHẬN DỮ LIỆU PHIẾU KHẢO SÁT VÀO GOOGLE SHEETS
 * -------------------------------------------------------------------------
 * Hướng dẫn cài đặt:
 * 1. Tạo một Google Sheets mới (https://sheets.new).
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa mã mặc định và dán toàn bộ nội dung file này vào, sau đó Lưu (Ctrl+S).
 * 4. Bấm Triển khai (Deploy) -> Triển khai mới (New deployment).
 *    - Loại (Select type): Ứng dụng web (Web app)
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 5. Bấm Triển khai, cấp quyền cho script, rồi copy URL Web App.
 * 6. Dán URL đó vào `submission.webhookUrl` trong file `config.js` rồi push lên GitHub.
 */

function doPost(e) {
  // Yêu cầu lưu cấu hình từ trang admin -> đồng bộ lên GitHub.
  // Xử lý TRƯỚC khi giành khóa script để không làm nghẽn phụ huynh đang nộp phiếu.
  var rawBody = e && e.postData && e.postData.contents;
  if (rawBody && rawBody.indexOf("saveConfig") !== -1) {
    var adminPayload = null;
    try { adminPayload = JSON.parse(rawBody); } catch (parseErr) { adminPayload = null; }
    if (adminPayload && adminPayload.action === "saveConfig") {
      return handleSaveConfig_(adminPayload);
    }
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body" });
    }

    var payload = JSON.parse(e.postData.contents);
    var SPREADSHEET_ID = "1BmMUisBHUQpkP2ftLt6e5OfWHccfY0UH5B8StNdMDec";
    var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);

    var submittedDate = payload.submittedAt ? new Date(payload.submittedAt) : new Date();
    var formattedTime = Utilities.formatDate(submittedDate, "Asia/Ho_Chi_Minh", "yyyy-MM-dd HH:mm:ss");
    var submissionId = Utilities.getUuid().slice(0, 8);
    var teachers = Array.isArray(payload.teachers) ? payload.teachers : [];

    // 1. Ghi vào sheet "ThongKeTieuChi" (sẽ tự động tổng hợp lại ở bước cuối)
    // 2. Ghi vào sheet "ChiTietPhieu" (mỗi giáo viên trong 1 lượt nộp = 1 dòng, các cột TC 1..TC n; mỗi lớp có thể có số câu hỏi khác nhau nên số cột TC tự mở rộng)
    var detailWideSheet = getOrCreateSheet(ss, "ChiTietPhieu", function (sheet) {
      var headers = [
        "Mã lượt",
        "Thời gian nộp",
        "Lớp",
        "Học kỳ",
        "Vai trò",
        "Giáo viên",
        "TC 1",
        "TC 2",
        "TC 3",
        "TC 4",
        "TC 5",
        "TC 6",
        "TC 7",
        "TC 8",
        "TC 9",
        "TC 10",
        "Góp ý phụ huynh"
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    });

    var neededCriteria = 10;
    for (var nIdx = 0; nIdx < teachers.length; nIdx++) {
      var nScores = Array.isArray(teachers[nIdx].scores) ? teachers[nIdx].scores : [];
      if (nScores.length > neededCriteria) neededCriteria = nScores.length;
    }
    var criteriaCols = ensureCriteriaColumns(detailWideSheet, neededCriteria);

    var wideRows = [];
    for (var wIdx = 0; wIdx < teachers.length; wIdx++) {
      var wt = teachers[wIdx];
      var wScores = Array.isArray(wt.scores) ? wt.scores : [];
      var wideRow = [
        submissionId,
        formattedTime,
        payload.className || "",
        payload.term || "",
        wt.role || "",
        wt.name || ""
      ];
      for (var cIdx = 0; cIdx < criteriaCols; cIdx++) {
        wideRow.push(wScores[cIdx] && wScores[cIdx].score !== undefined ? wScores[cIdx].score : "");
      }
      wideRow.push(payload.feedback || "");
      wideRows.push(wideRow);
    }

    if (wideRows.length > 0) {
      detailWideSheet
        .getRange(detailWideSheet.getLastRow() + 1, 1, wideRows.length, wideRows[0].length)
        .setValues(wideRows);
    }

    // 3. Ghi vào sheet "TongHop" (giữ tương thích cho biểu đồ trên admin.html)
    // Mỗi giáo viên là 1 cột "Tên (Vai trò)"; cột mới được thêm trước cột "Góp ý phụ huynh",
    // nên nhiều lớp với danh sách giáo viên khác nhau vẫn ghi đúng cột.
    var summarySheet = getOrCreateSheet(ss, "TongHop", function (sheet) {
      var headers = ["Mã lượt", "Thời gian nộp", "Trường", "Lớp", "Học kỳ", "Góp ý phụ huynh"];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    });

    var summaryHeaders = summarySheet.getRange(1, 1, 1, summarySheet.getLastColumn()).getValues()[0];
    for (var hIdx = 0; hIdx < teachers.length; hIdx++) {
      var teacherHeader = teachers[hIdx].name + " (" + teachers[hIdx].role + ")";
      if (summaryHeaders.indexOf(teacherHeader) === -1) {
        var feedbackCol = summaryHeaders.length; // cột cuối = Góp ý phụ huynh
        summarySheet.insertColumnBefore(feedbackCol);
        summarySheet.getRange(1, feedbackCol).setValue(teacherHeader).setFontWeight("bold");
        summaryHeaders.splice(summaryHeaders.length - 1, 0, teacherHeader);
      }
    }

    var summaryRow = [];
    for (var sc = 0; sc < summaryHeaders.length; sc++) {
      summaryRow.push("");
    }
    summaryRow[0] = submissionId;
    summaryRow[1] = formattedTime;
    summaryRow[2] = payload.school || "";
    summaryRow[3] = payload.className || "";
    summaryRow[4] = payload.term || "";
    for (var i = 0; i < teachers.length; i++) {
      var colIdx = summaryHeaders.indexOf(teachers[i].name + " (" + teachers[i].role + ")");
      if (colIdx !== -1) summaryRow[colIdx] = teachers[i].averageScore;
    }
    summaryRow[summaryHeaders.length - 1] = payload.feedback || "";
    summarySheet.appendRow(summaryRow);

    // 4. Ghi vào sheet "ChiTiet" (dữ liệu thô từng tiêu chí của từng giáo viên)
    var detailSheet = getOrCreateSheet(ss, "ChiTiet", function (sheet) {
      var headers = [
        "Mã lượt",
        "Thời gian nộp",
        "Lớp",
        "Học kỳ",
        "Vai trò",
        "Giáo viên",
        "STT tiêu chí",
        "Nội dung tiêu chí",
        "Điểm",
        "Góp ý phụ huynh"
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    });

    var detailRows = [];
    for (var tIdx = 0; tIdx < teachers.length; tIdx++) {
      var t = teachers[tIdx];
      var scores = Array.isArray(t.scores) ? t.scores : [];
      for (var sIdx = 0; sIdx < scores.length; sIdx++) {
        detailRows.push([
          submissionId,
          formattedTime,
          payload.className || "",
          payload.term || "",
          t.role || "",
          t.name || "",
          sIdx + 1,
          scores[sIdx].criterion || "",
          scores[sIdx].score,
          payload.feedback || ""
        ]);
      }
    }

    if (detailRows.length > 0) {
      detailSheet
        .getRange(detailSheet.getLastRow() + 1, 1, detailRows.length, detailRows[0].length)
        .setValues(detailRows);
    }

    // 5. Cập nhật bảng thống kê theo từng mức điểm & từng tiêu chí của mỗi giáo viên.
    // Chỉ cộng thêm phiếu mới vào bảng thống kê (nhỏ, không phình theo số phiếu) thay vì quét lại toàn bộ sheet ChiTiet.
    // Phiếu đã được lưu ở trên nên nếu bước này lỗi cũng không làm hỏng phiếu của phụ huynh.
    try {
      updateStatsIncremental_(ss, detailRows);
    } catch (statsErr) {
      try {
        rebuildStatsSheet(ss);
      } catch (ignore) {}
    }

    return jsonResponse({ ok: true, submissionId: submissionId });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  // ?action=getConfig -> cấu hình mới nhất đang nằm trên GitHub (config.js), dùng cho trang admin
  if (e && e.parameter && e.parameter.action === "getConfig") {
    return handleGetConfig_();
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById("1BmMUisBHUQpkP2ftLt6e5OfWHccfY0UH5B8StNdMDec");

  // ?action=criteria -> thống kê chi tiết từng tiêu chí của từng giáo viên (đọc từ sheet "ChiTiet")
  if (e && e.parameter && e.parameter.action === "criteria") {
    return jsonResponse({ ok: true, items: collectCriteriaStats(ss) });
  }

  var sheet = ss.getSheetByName("TongHop");
  if (!sheet || sheet.getLastRow() <= 1) {
    return jsonResponse({ ok: true, rows: [] });
  }

  var values = sheet.getDataRange().getValues();
  var headers = values[0];
  var rows = [];

  for (var r = 1; r < values.length; r++) {
    var row = values[r];
    var rawTime = row[1];
    var submittedAt = rawTime instanceof Date
      ? Utilities.formatDate(rawTime, "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss")
      : String(rawTime || "");

    var scores = {};
    for (var c = 5; c < headers.length - 1; c++) {
      var teacherName = String(headers[c] || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
      var val = row[c];
      if (teacherName && val !== "" && val !== null && !isNaN(Number(val))) {
        scores[teacherName] = Number(val);
      }
    }

    rows.push({
      submittedAt: submittedAt,
      className: String(row[3] || ""),
      term: String(row[4] || ""),
      scores: scores,
      feedback: String(row[headers.length - 1] || "")
    });
  }

  return jsonResponse({ ok: true, rows: rows });
}

function capNhatThongKeThuCong() {
  var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById("1BmMUisBHUQpkP2ftLt6e5OfWHccfY0UH5B8StNdMDec");
  rebuildStatsSheet(ss);
}

// Tổng hợp sheet "ChiTiet" thành danh sách: mỗi phần tử = 1 tiêu chí của 1 giáo viên trong 1 lớp
// {className, role, teacher, order, criterion, total, sum, dist: {"10": n, "9": n, ...}}
function collectCriteriaStats(ss) {
  var detailSheet = ss.getSheetByName("ChiTiet");
  if (!detailSheet || detailSheet.getLastRow() <= 1) {
    return [];
  }

  var values = detailSheet.getDataRange().getValues();
  var colHeaders = values[0];
  var idxClass = colHeaders.indexOf("Lớp");
  var idxRole = colHeaders.indexOf("Vai trò");
  var idxTeacher = colHeaders.indexOf("Giáo viên");
  var idxOrder = colHeaders.indexOf("STT tiêu chí");
  var idxCriterion = colHeaders.indexOf("Nội dung tiêu chí");
  var idxScore = colHeaders.indexOf("Điểm");

  if (idxTeacher === -1 || idxOrder === -1 || idxScore === -1) {
    return [];
  }

  var map = {};
  var orderedKeys = [];

  for (var r = 1; r < values.length; r++) {
    var row = values[r];
    var className = idxClass !== -1 ? String(row[idxClass] || "").trim() : "";
    var role = idxRole !== -1 ? String(row[idxRole] || "").trim() : "";
    var teacher = String(row[idxTeacher] || "").trim();
    var order = Number(row[idxOrder]);
    var criterion = idxCriterion !== -1 ? String(row[idxCriterion] || "").trim() : "";
    var score = Number(row[idxScore]);

    if (!teacher || isNaN(order)) {
      continue;
    }

    // Cùng lớp + cùng giáo viên + cùng nội dung câu hỏi thì gộp; nếu sửa câu hỏi thì tách dòng mới
    var key = className + "||" + teacher + "||" + (criterion || ("#" + order));
    if (!map[key]) {
      map[key] = {
        className: className,
        role: role,
        teacher: teacher,
        order: order,
        criterion: criterion,
        total: 0,
        sum: 0,
        dist: {}
      };
      orderedKeys.push(key);
    }

    var entry = map[key];
    if (!isNaN(score) && row[idxScore] !== "") {
      entry.total += 1;
      entry.sum += score;
      entry.dist[String(score)] = (entry.dist[String(score)] || 0) + 1;
    }
  }

  var result = [];
  for (var i = 0; i < orderedKeys.length; i++) {
    result.push(map[orderedKeys[i]]);
  }
  return result;
}

var STATS_HEADERS = [
  "Lớp",
  "Vai trò",
  "Giáo viên",
  "STT",
  "Nội dung tiêu chí",
  "Tổng lượt",
  "10đ (Hoàn toàn hài lòng)",
  "9đ (Hài lòng)",
  "8đ (Bình thường)",
  "7đ (Không hài lòng)",
  "0đ (Hoàn toàn không hài lòng)"
];
// Cột đếm theo mức điểm trong bảng thống kê (chỉ số bắt đầu từ 0)
var STATS_SCORE_COLUMN = { "10": 6, "9": 7, "8": 8, "7": 9, "0": 10 };

function statsKey_(className, teacher, criterion, order) {
  var c = String(criterion || "").trim();
  return String(className || "").trim() + "||" + String(teacher || "").trim() + "||" + (c || "#" + order);
}

// Cộng các dòng chi tiết của MỘT phiếu mới vào sheet "ThongKeTieuChi" (kết quả giống hệt rebuildStatsSheet).
// detailRows: [mã lượt, thời gian, lớp, học kỳ, vai trò, giáo viên, STT, tiêu chí, điểm, góp ý]
function updateStatsIncremental_(ss, detailRows) {
  if (!detailRows || detailRows.length === 0) return;
  var sheet = ss.getSheetByName("ThongKeTieuChi");
  var headerOk = false;
  if (sheet && sheet.getLastRow() >= 1) {
    var head = sheet.getRange(1, 1, 1, STATS_HEADERS.length).getValues()[0];
    headerOk = head[0] === STATS_HEADERS[0] && head[STATS_HEADERS.length - 1] === STATS_HEADERS[STATS_HEADERS.length - 1];
  }
  if (!headerOk) {
    // Chưa có bảng thống kê (hoặc bị xóa/đổi cấu trúc): dựng lại một lần từ ChiTiet (đã gồm phiếu vừa ghi)
    rebuildStatsSheet(ss);
    return;
  }

  var last = sheet.getLastRow();
  var rows = last > 1 ? sheet.getRange(2, 1, last - 1, STATS_HEADERS.length).getValues() : [];
  var index = {};
  for (var i = 0; i < rows.length; i++) {
    index[statsKey_(rows[i][0], rows[i][2], rows[i][4], rows[i][3])] = i;
  }

  detailRows.forEach(function (d) {
    var teacher = String(d[5] || "").trim();
    var order = Number(d[6]);
    if (!teacher || isNaN(order)) return;
    var className = String(d[2] || "").trim();
    var criterion = String(d[7] || "").trim();
    var key = statsKey_(className, teacher, criterion, order);
    if (index[key] === undefined) {
      rows.push([className, String(d[4] || "").trim(), teacher, order, criterion, 0, 0, 0, 0, 0, 0]);
      index[key] = rows.length - 1;
    }
    var row = rows[index[key]];
    var score = Number(d[8]);
    if (!isNaN(score) && d[8] !== "") {
      row[5] = Number(row[5]) + 1;
      var col = STATS_SCORE_COLUMN[String(score)];
      if (col) row[col] = Number(row[col]) + 1;
    }
  });

  sheet.getRange(2, 1, rows.length, STATS_HEADERS.length).setValues(rows);
}

function rebuildStatsSheet(ss) {
  var statsSheet = getOrCreateSheet(ss, "ThongKeTieuChi");
  statsSheet.clearContents();

  var headers = STATS_HEADERS;
  statsSheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  statsSheet.setFrozenRows(1);

  var items = collectCriteriaStats(ss);
  if (items.length === 0) {
    return;
  }

  var outRows = [];
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    outRows.push([
      item.className,
      item.role,
      item.teacher,
      item.order,
      item.criterion,
      item.total,
      item.dist["10"] || 0,
      item.dist["9"] || 0,
      item.dist["8"] || 0,
      item.dist["7"] || 0,
      item.dist["0"] || 0
    ]);
  }

  statsSheet.getRange(2, 1, outRows.length, headers.length).setValues(outRows);
}

// Đảm bảo sheet ChiTietPhieu có đủ cột "TC 1".."TC n" (chèn thêm trước cột "Góp ý phụ huynh").
// Trả về tổng số cột TC hiện có.
function ensureCriteriaColumns(sheet, needed) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var tcCount = 0;
  for (var i = 0; i < headers.length; i++) {
    if (/^TC \d+$/.test(String(headers[i]))) tcCount++;
  }
  if (tcCount >= needed) return tcCount;

  var feedbackCol = headers.length; // cột cuối = Góp ý phụ huynh
  sheet.insertColumnsBefore(feedbackCol, needed - tcCount);
  for (var k = tcCount + 1; k <= needed; k++) {
    sheet.getRange(1, 6 + k).setValue("TC " + k).setFontWeight("bold");
  }
  return needed;
}

function getOrCreateSheet(ss, name, onCreate) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (onCreate) {
      onCreate(sheet);
    }
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}


// =========================================================================
// ĐỒNG BỘ CẤU HÌNH (GIÁO VIÊN, ẢNH, CÂU HỎI...) TỪ TRANG ADMIN LÊN GITHUB
// -------------------------------------------------------------------------
// Cần khai báo trong: Project Settings (bánh răng) -> Script properties
//   GITHUB_TOKEN     (bắt buộc) Fine-grained token, quyền Contents: Read and write cho repo
//   ADMIN_PASSWORDS  (bắt buộc) mật khẩu quản trị; nhiều mật khẩu cách nhau bằng dấu phẩy
//   GITHUB_OWNER     (tùy chọn) mặc định: ischoolquangtri
//   GITHUB_REPO      (tùy chọn) mặc định: phieu-khao-sat-giao-vien
//   GITHUB_BRANCH    (tùy chọn) mặc định: main
// =========================================================================

var CONFIG_PATH = "config.js";
var CONFIG_META_KEYS = ["configRevision", "configUpdatedBy", "configUpdatedAt"];
var MAX_PHOTOS_PER_SAVE = 60;
var MAX_PHOTO_BASE64_CHARS = 1000000; // ~750KB mỗi ảnh sau khi nén ở trình duyệt

function ghSettings_() {
  var props = PropertiesService.getScriptProperties();
  var pwRaw = String(props.getProperty("ADMIN_PASSWORDS") || "");
  var passwords = [];
  pwRaw.split(",").forEach(function (x) {
    x = x.trim();
    if (x) passwords.push(x);
  });
  return {
    token: String(props.getProperty("GITHUB_TOKEN") || "").trim(),
    owner: String(props.getProperty("GITHUB_OWNER") || "ischoolquangtri").trim(),
    repo: String(props.getProperty("GITHUB_REPO") || "phieu-khao-sat-giao-vien").trim(),
    branch: String(props.getProperty("GITHUB_BRANCH") || "main").trim(),
    passwords: passwords
  };
}

function ghFetch_(st, method, path, body, rawAccept) {
  var options = {
    method: method,
    headers: {
      Authorization: "Bearer " + st.token,
      Accept: rawAccept || "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    },
    muteHttpExceptions: true
  };
  if (body) {
    options.contentType = "application/json";
    options.payload = JSON.stringify(body);
  }
  var res = UrlFetchApp.fetch("https://api.github.com/repos/" + st.owner + "/" + st.repo + path, options);
  var code = res.getResponseCode();
  var text = res.getContentText("UTF-8");
  if (code < 200 || code >= 300) {
    var err = new Error("GitHub " + code + " (" + method + " " + path.split("?")[0] + "): " + String(text).slice(0, 300));
    err.status = code;
    throw err;
  }
  return rawAccept ? text : JSON.parse(text);
}

function parseConfigJs_(text) {
  var marker = text.indexOf("window.SURVEY_CONFIG");
  if (marker === -1) throw new Error("config.js trên GitHub không có window.SURVEY_CONFIG");
  var start = text.indexOf("{", marker);
  var end = text.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("Không đọc được nội dung config.js");
  return JSON.parse(text.slice(start, end + 1));
}

function buildConfigJs_(cfg) {
  return (
    "/**\n" +
    " * CẤU HÌNH PHIẾU KHẢO SÁT ĐÁNH GIÁ GIÁO VIÊN\n" +
    " * -------------------------------------------------------------------------\n" +
    " * File này được TỰ ĐỘNG GHI bởi trang admin.html (qua Google Apps Script) mỗi khi\n" +
    " * bấm \"Lưu & đồng bộ GitHub\". Ảnh giáo viên nằm trong thư mục images/.\n" +
    " * Nếu sửa tay, hãy giữ nguyên định dạng JSON (khóa và chuỗi trong dấu nháy kép).\n" +
    " */\n\n" +
    "window.SURVEY_CONFIG = " + JSON.stringify(cfg, null, 2) + ";\n"
  );
}

function readRepoConfig_(st, commitSha) {
  var text = ghFetch_(st, "GET", "/contents/" + CONFIG_PATH + "?ref=" + commitSha, null, "application/vnd.github.raw+json");
  return parseConfigJs_(text);
}

function stripMeta_(cfg) {
  var copy = JSON.parse(JSON.stringify(cfg));
  CONFIG_META_KEYS.forEach(function (k) { delete copy[k]; });
  return copy;
}

function sanitizeEditorName_(name) {
  return String(name || "").replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "Không rõ";
}

function digestHex_(text) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(text), Utilities.Charset.UTF_8);
  return bytes
    .map(function (b) {
      var v = (b < 0 ? b + 256 : b).toString(16);
      return v.length === 1 ? "0" + v : v;
    })
    .join("");
}

// Sau khi nhập đúng mật khẩu, trang admin nhận một mã phiên (6 giờ). Có mã phiên còn hiệu lực thì không bị chặn bởi
// bộ đếm "sai mật khẩu", nên người lạ cố tình nhập sai nhiều lần cũng không khóa được quản trị viên đang làm việc.
// Mã phiên gắn với mật khẩu: xóa mật khẩu khỏi ADMIN_PASSWORDS thì mã phiên của mật khẩu đó vô hiệu ngay.
function issueAdminToken_(st, password) {
  var token = Utilities.getUuid();
  CacheService.getScriptCache().put("admin_tok_" + token, digestHex_(password), 21600);
  return token;
}

function adminTokenValid_(st, token) {
  if (!token || !/^[0-9a-fA-F-]{36}$/.test(String(token))) return false;
  var stored = CacheService.getScriptCache().get("admin_tok_" + token);
  if (!stored) return false;
  return st.passwords.some(function (pw) { return digestHex_(pw) === stored; });
}

function checkAdminPassword_(st, password, authToken) {
  if (adminTokenValid_(st, authToken)) return null;
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get("admin_auth_fails") || 0);
  if (fails >= 10) {
    return { ok: false, code: "locked", error: "Nhập sai mật khẩu quá nhiều lần. Vui lòng thử lại sau 10 phút." };
  }
  if (st.passwords.indexOf(String(password || "")) === -1) {
    cache.put("admin_auth_fails", String(fails + 1), 600);
    return { ok: false, code: "auth", error: "Sai mật khẩu quản trị." };
  }
  if (fails > 0) cache.remove("admin_auth_fails");
  return null;
}

function setupError_() {
  return jsonResponse({
    ok: false,
    code: "setup",
    error: "Apps Script chưa được cấu hình GITHUB_TOKEN và ADMIN_PASSWORDS (Project Settings -> Script properties)."
  });
}

// GET ?action=getConfig
function handleGetConfig_() {
  try {
    var st = ghSettings_();
    if (!st.token) return setupError_();
    var ref = ghFetch_(st, "GET", "/git/ref/heads/" + st.branch);
    var cfg = readRepoConfig_(st, ref.object.sha);
    return jsonResponse({ ok: true, revision: Number(cfg.configRevision) || 0, config: cfg, mergeSupported: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

// =========================================================================
// GỘP THAY ĐỔI KHI NHIỀU NGƯỜI CÙNG CHỈNH SỬA (gộp 3 chiều)
// -------------------------------------------------------------------------
// Trang admin gửi lên 2 bản: `base` (bản người dùng đã mở để sửa) và `config` (bản sau khi sửa).
// Phần người dùng thực sự sửa = chỗ khác nhau giữa `base` và `config`.
// Máy chủ chỉ áp dụng đúng phần đó lên bản MỚI NHẤT đang nằm trên GitHub, nên thay đổi của
// người lưu trước (kể cả dùng chung tài khoản, mở trình chỉnh sửa ở thời điểm khác nhau) KHÔNG bị mất.
//
// Quy tắc, áp dụng cho từng trường / từng phần tử (nhận diện bằng `id` hoặc `teacherId`):
//  - Chỉ người này sửa            -> lấy bản của người này.
//  - Chỉ người khác sửa           -> giữ bản của người khác.
//  - Cùng sửa 2 trường khác nhau  -> giữ cả hai.
//  - Cùng sửa MỘT trường, khác giá trị -> trường đó lấy bản người đang lưu và báo trong `notes`.
//  - Thêm mới ở cả hai bên        -> giữ cả hai (danh sách câu hỏi cùng độ dài được gộp theo từng dòng).
//  - Xóa một phần tử              -> phần tử đó bị xóa (và báo nếu bên kia vừa sửa nó).
// =========================================================================

var MAX_SAVE_ATTEMPTS = 4;
var MERGE_ID_KEYS = ["id", "teacherId"];

function isPlainObject_(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function cloneJson_(v) {
  return v === undefined ? undefined : JSON.parse(JSON.stringify(v));
}

function deepEqual_(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  var aIsArr = Array.isArray(a);
  if (aIsArr !== Array.isArray(b)) return false;
  var i;
  if (aIsArr) {
    if (a.length !== b.length) return false;
    for (i = 0; i < a.length; i++) {
      if (!deepEqual_(a[i], b[i])) return false;
    }
    return true;
  }
  var ak = Object.keys(a);
  if (ak.length !== Object.keys(b).length) return false;
  for (i = 0; i < ak.length; i++) {
    if (!Object.prototype.hasOwnProperty.call(b, ak[i]) || !deepEqual_(a[ak[i]], b[ak[i]])) return false;
  }
  return true;
}

// Tìm khóa định danh chung (id / teacherId) nếu cả 3 mảng đều là mảng đối tượng có khóa đó, không trùng.
function detectIdKey_(base, mine, cur) {
  var lists = [base || [], mine || [], cur || []];
  for (var k = 0; k < MERGE_ID_KEYS.length; k++) {
    var key = MERGE_ID_KEYS[k];
    var ok = true;
    var anyItem = false;
    for (var l = 0; l < lists.length && ok; l++) {
      var seen = {};
      for (var i = 0; i < lists[l].length; i++) {
        var item = lists[l][i];
        anyItem = true;
        if (!isPlainObject_(item) || typeof item[key] !== "string" || !item[key] || seen[item[key]]) {
          ok = false;
          break;
        }
        seen[item[key]] = true;
      }
    }
    if (ok && anyItem) return key;
  }
  return null;
}

function indexByKey_(list, key) {
  var map = {};
  (list || []).forEach(function (item) { map[item[key]] = item; });
  return map;
}

function idsByKey_(list, key) {
  return (list || []).map(function (item) { return item[key]; });
}

// Chèn `id` vào `order` ngay sau phần tử đứng trước nó trong `source` (nếu có); phần tử cuối thì thêm vào cuối.
function insertByNeighbour_(order, id, source, index) {
  if (index === source.length - 1) {
    order.push(id);
    return;
  }
  for (var j = index - 1; j >= 0; j--) {
    var pos = order.indexOf(source[j]);
    if (pos !== -1) {
      order.splice(pos + 1, 0, id);
      return;
    }
  }
  order.unshift(id);
}

function itemLabel_(item, key, ctx) {
  var o = item || {};
  var label = o.name || o.title;
  if (!label && key === "teacherId") label = ctx.teacherNames[o.teacherId];
  return String(label || o[key] || "?").replace(/\s+/g, " ").trim().slice(0, 60);
}

function addNote_(ctx, kind, path) {
  ctx.notes.push({ kind: kind, path: path.join(" › ") });
}

function mergeValue_(base, mine, cur, path, ctx) {
  if (deepEqual_(mine, base)) return cloneJson_(cur); // người dùng không đụng tới trường này
  if (deepEqual_(cur, base)) return cloneJson_(mine); // chỉ người dùng sửa
  if (deepEqual_(mine, cur)) return cloneJson_(cur); // hai bên sửa giống hệt nhau

  if (isPlainObject_(mine) && isPlainObject_(cur)) {
    return mergeObjects_(isPlainObject_(base) ? base : undefined, mine, cur, path, ctx);
  }

  if (Array.isArray(mine) && Array.isArray(cur)) {
    var baseArr = Array.isArray(base) ? base : undefined;
    var key = detectIdKey_(baseArr, mine, cur);
    if (key) return mergeKeyedArray_(key, baseArr, mine, cur, path, ctx);
    var byLine = mergeSameLengthLists_(baseArr, mine, cur, path, ctx);
    if (byLine) return byLine;
  }

  // Cùng sửa một trường với hai giá trị khác nhau: lấy bản của người đang lưu cho riêng trường này.
  addNote_(ctx, "conflict", path);
  return cloneJson_(mine);
}

function mergeObjects_(base, mine, cur, path, ctx) {
  var keys = [];
  var seen = {};
  [cur, mine, base || {}].forEach(function (obj) {
    Object.keys(obj).forEach(function (k) {
      if (!seen[k]) {
        seen[k] = true;
        keys.push(k);
      }
    });
  });
  var out = {};
  keys.forEach(function (k) {
    var v = mergeValue_(base ? base[k] : undefined, mine[k], cur[k], path.concat([k]), ctx);
    if (v !== undefined) out[k] = v;
  });
  return out;
}

// Danh sách chuỗi (VD: câu hỏi khảo sát) cùng độ dài ở cả 3 bản: gộp theo từng dòng.
function mergeSameLengthLists_(base, mine, cur, path, ctx) {
  if (!base || base.length !== mine.length || base.length !== cur.length) return null;
  var all = base.concat(mine, cur);
  for (var i = 0; i < all.length; i++) {
    if (all[i] !== null && typeof all[i] === "object") return null;
  }
  var out = [];
  for (var n = 0; n < base.length; n++) {
    out.push(mergeValue_(base[n], mine[n], cur[n], path.concat(["dòng " + (n + 1)]), ctx));
  }
  return out;
}

function mergeKeyedArray_(key, base, mine, cur, path, ctx) {
  var bMap = indexByKey_(base, key);
  var mMap = indexByKey_(mine, key);
  var cMap = indexByKey_(cur, key);
  var bIds = idsByKey_(base, key);
  var mIds = idsByKey_(mine, key);
  var cIds = idsByKey_(cur, key);

  // Người dùng có sắp xếp lại thứ tự không? (so thứ tự các phần tử còn lại giữa bản gốc và bản đã sửa)
  var mineSeq = mIds.filter(function (id) { return bMap[id] !== undefined; });
  var baseSeq = bIds.filter(function (id) { return mMap[id] !== undefined; });
  var reordered = !deepEqual_(mineSeq, baseSeq);

  var order;
  if (reordered) {
    order = mIds.slice();
    cIds.forEach(function (id, i) {
      if (bMap[id] === undefined && mMap[id] === undefined) insertByNeighbour_(order, id, cIds, i);
    });
  } else {
    order = cIds.slice();
    mIds.forEach(function (id, i) {
      if (bMap[id] === undefined && cMap[id] === undefined) insertByNeighbour_(order, id, mIds, i);
    });
  }

  var out = [];
  order.forEach(function (id) {
    var inBase = bMap[id] !== undefined;
    var inMine = mMap[id] !== undefined;
    var inCur = cMap[id] !== undefined;
    var label = itemLabel_(mMap[id] || cMap[id] || bMap[id], key, ctx);
    var itemPath = path.concat([label]);

    if (inMine && inCur) {
      out.push(mergeValue_(bMap[id], mMap[id], cMap[id], itemPath, ctx));
    } else if (inCur) {
      if (!inBase) {
        out.push(cloneJson_(cMap[id])); // người khác vừa thêm
      } else if (!deepEqual_(bMap[id], cMap[id])) {
        addNote_(ctx, "deleted-edited", itemPath); // bạn xóa, nhưng người khác vừa sửa mục này
      } // còn lại: bạn xóa -> bỏ
    } else if (inMine) {
      if (!inBase) {
        out.push(cloneJson_(mMap[id])); // bạn vừa thêm
      } else if (!deepEqual_(bMap[id], mMap[id])) {
        addNote_(ctx, "dropped-edit", itemPath); // người khác đã xóa, thay đổi của bạn ở mục này không áp dụng được
      } // còn lại: người khác xóa -> bỏ
    }
  });
  return out;
}

// Bỏ các trường chỉ sinh ra tự động trước khi gộp (tránh báo "cùng sửa" giả).
function prepForMerge_(cfg) {
  var copy = stripMeta_(cfg);
  if (copy.school) delete copy.school.className;
  return copy;
}

// Sau khi gộp: bỏ phân công trỏ tới giáo viên đã bị xóa, và đồng bộ các trường suy ra.
function fixupMerged_(cfg, ctx, versions) {
  cfg.configVersion = Math.max.apply(null, versions.concat([Number(cfg.configVersion) || 0]));
  if (Array.isArray(cfg.teacherDirectory)) {
    var valid = {};
    cfg.teacherDirectory.forEach(function (t) { valid[t.id] = true; });
    (cfg.gradeLevels || []).forEach(function (g) {
      (g.classes || []).forEach(function (c) {
        if (!Array.isArray(c.assignments)) return;
        c.assignments = c.assignments.filter(function (a) {
          if (a && valid[a.teacherId]) return true;
          addNote_(ctx, "orphan", [g.name || g.id, c.name || c.id, ctx.teacherNames[a && a.teacherId] || (a && a.teacherId) || "?"]);
          return false;
        });
      });
    });
  }
  var firstClass = cfg.gradeLevels && cfg.gradeLevels[0] && cfg.gradeLevels[0].classes && cfg.gradeLevels[0].classes[0];
  if (firstClass && cfg.school) cfg.school.className = firstClass.name;
}

function mergeConfigs_(base, mine, cur) {
  var ctx = { notes: [], teacherNames: {} };
  [base, mine, cur].forEach(function (cfg) {
    (cfg.teacherDirectory || []).forEach(function (t) {
      if (t && t.id && t.name) ctx.teacherNames[t.id] = String(t.name).trim();
    });
  });
  var merged = mergeValue_(prepForMerge_(base), prepForMerge_(mine), prepForMerge_(cur), [], ctx);
  fixupMerged_(merged, ctx, [Number(base.configVersion) || 0, Number(mine.configVersion) || 0, Number(cur.configVersion) || 0]);
  return { config: merged, notes: ctx.notes };
}

// Giữ nguyên thứ tự khóa của file hiện tại (configRevision... nằm đúng chỗ) để commit không bị nhiễu.
function orderLikeCurrent_(cfg, cur) {
  var out = {};
  Object.keys(cur).forEach(function (k) {
    if (Object.prototype.hasOwnProperty.call(cfg, k)) out[k] = cfg[k];
  });
  Object.keys(cfg).forEach(function (k) {
    if (!Object.prototype.hasOwnProperty.call(out, k)) out[k] = cfg[k];
  });
  return out;
}

// Một lần thử lưu: đọc bản mới nhất -> gộp -> commit. Trả về {retry:true} nếu có người vừa đẩy commit xen vào.
function trySaveMerged_(st, args) {
  var ref = ghFetch_(st, "GET", "/git/ref/heads/" + st.branch);
  var headSha = ref.object.sha;
  var headCommit = ghFetch_(st, "GET", "/git/commits/" + headSha);
  var baseTreeSha = headCommit.tree.sha;
  var currentCfg = readRepoConfig_(st, headSha);
  var currentRevision = Number(currentCfg.configRevision) || 0;
  var remoteChanged = currentRevision !== (Number(args.baseRevision) || 0);

  var mergeResult = mergeConfigs_(args.base, args.config, currentCfg);
  var merged = mergeResult.config;
  var remoteInfo = {
    remoteChanged: remoteChanged,
    remoteUpdatedBy: remoteChanged ? currentCfg.configUpdatedBy || "" : "",
    remoteUpdatedAt: remoteChanged ? currentCfg.configUpdatedAt || "" : "",
    notes: mergeResult.notes
  };

  var tree = ghFetch_(st, "GET", "/git/trees/" + baseTreeSha + "?recursive=1");
  var existing = {};
  (tree.tree || []).forEach(function (t) { existing[t.path] = true; });

  var newPhotoFiles = args.photoFiles.filter(function (f) { return !existing[f.path]; });
  var unchanged = newPhotoFiles.length === 0 && deepEqual_(prepForMerge_(currentCfg), prepForMerge_(merged));
  if (unchanged) {
    return {
      response: Object.assign({ ok: true, unchanged: true, merge: true, revision: currentRevision, config: currentCfg }, remoteInfo)
    };
  }

  var nowMs = Date.now();
  merged.configRevision = nowMs;
  merged.configUpdatedBy = args.editor;
  merged.configUpdatedAt = new Date(nowMs).toISOString();
  merged = orderLikeCurrent_(merged, currentCfg);
  var configText = buildConfigJs_(merged);

  var entries = [];
  newPhotoFiles.forEach(function (f) {
    if (!args.blobShas[f.path]) {
      args.blobShas[f.path] = ghFetch_(st, "POST", "/git/blobs", { content: f.base64, encoding: "base64" }).sha;
    }
    entries.push({ path: f.path, mode: "100644", type: "blob", sha: args.blobShas[f.path] });
  });
  var cfgBlob = ghFetch_(st, "POST", "/git/blobs", {
    content: Utilities.base64Encode(configText, Utilities.Charset.UTF_8),
    encoding: "base64"
  });
  entries.push({ path: CONFIG_PATH, mode: "100644", type: "blob", sha: cfgBlob.sha });

  // Xóa ảnh giáo viên cũ không còn được dùng trong bản ĐÃ GỘP (ảnh người khác vừa thêm vẫn được giữ).
  var oldRefs = JSON.stringify(currentCfg).match(/images\/gv-[A-Za-z0-9._-]+/g) || [];
  var newText = JSON.stringify(merged);
  var removed = {};
  oldRefs.forEach(function (p) {
    if (!removed[p] && existing[p] && newText.indexOf(p) === -1) {
      removed[p] = true;
      entries.push({ path: p, mode: "100644", type: "blob", sha: null });
    }
  });

  var newTree = ghFetch_(st, "POST", "/git/trees", { base_tree: baseTreeSha, tree: entries });
  var message = "Cập nhật cấu hình từ trang admin (" + args.editor + ")";
  if (remoteChanged) message += " - đã gộp với thay đổi của " + (currentCfg.configUpdatedBy || "người khác");
  var commit = ghFetch_(st, "POST", "/git/commits", { message: message, tree: newTree.sha, parents: [headSha] });

  try {
    // force:false -> GitHub từ chối nếu có commit mới chen vào giữa chừng; khi đó đọc lại và gộp lại.
    ghFetch_(st, "PATCH", "/git/refs/heads/" + st.branch, { sha: commit.sha, force: false });
  } catch (refErr) {
    if (refErr.status === 422 || refErr.status === 409) return { retry: true };
    throw refErr;
  }

  return {
    response: Object.assign(
      {
        ok: true,
        merge: true,
        revision: nowMs,
        config: merged,
        commitSha: commit.sha,
        commitUrl: "https://github.com/" + st.owner + "/" + st.repo + "/commit/" + commit.sha
      },
      remoteInfo
    )
  };
}

// POST {action:"saveConfig", password, editor, baseRevision, base, config, photos:[{path,dataUrl}]}
function handleSaveConfig_(payload) {
  try {
    var st = ghSettings_();
    if (!st.token || st.passwords.length === 0) return setupError_();

    var authFail = checkAdminPassword_(st, payload.password, payload.authToken);
    if (authFail) return jsonResponse(authFail);
    var authToken = adminTokenValid_(st, payload.authToken) ? String(payload.authToken) : issueAdminToken_(st, payload.password);

    var newCfg = payload.config;
    if (!newCfg || typeof newCfg !== "object" || !newCfg.school || !Array.isArray(newCfg.gradeLevels) || newCfg.gradeLevels.length === 0) {
      return jsonResponse({ ok: false, code: "invalid", error: "Cấu hình gửi lên không hợp lệ (thiếu thông tin trường hoặc danh sách khối/lớp)." });
    }
    var hasClass = newCfg.gradeLevels.some(function (g) { return g && Array.isArray(g.classes) && g.classes.length > 0; });
    if (!hasClass) {
      return jsonResponse({ ok: false, code: "invalid", error: "Cấu hình phải có ít nhất 1 lớp." });
    }
    // Bắt buộc có bản gốc để chỉ áp dụng phần người dùng đã sửa. Không còn chế độ "ghi đè toàn bộ".
    var baseCfg = payload.base;
    if (!baseCfg || typeof baseCfg !== "object" || !baseCfg.school || !Array.isArray(baseCfg.gradeLevels)) {
      return jsonResponse({
        ok: false,
        code: "client_outdated",
        error: "Trang admin đang chạy bản cũ nên chưa thể gộp thay đổi an toàn. Hãy nhấn Ctrl + F5 để tải lại trang rồi lưu lại."
      });
    }
    if (JSON.stringify(newCfg).indexOf("data:image") !== -1 || JSON.stringify(baseCfg).indexOf("data:image") !== -1) {
      return jsonResponse({ ok: false, code: "invalid", error: "Cấu hình còn chứa ảnh dạng base64; ảnh phải được gửi riêng trong mục photos." });
    }

    var photos = Array.isArray(payload.photos) ? payload.photos : [];
    if (photos.length > MAX_PHOTOS_PER_SAVE) {
      return jsonResponse({ ok: false, code: "invalid", error: "Quá nhiều ảnh trong một lần lưu (tối đa " + MAX_PHOTOS_PER_SAVE + ")." });
    }
    var photoFiles = [];
    for (var i = 0; i < photos.length; i++) {
      var ph = photos[i] || {};
      var path = String(ph.path || "");
      var m = /^data:image\/(jpeg|png|webp|gif);base64,([A-Za-z0-9+\/=]+)$/.exec(String(ph.dataUrl || ""));
      if (!/^images\/gv-[A-Za-z0-9._-]+\.(jpg|png|webp|gif)$/.test(path) || !m) {
        return jsonResponse({ ok: false, code: "invalid", error: "Ảnh số " + (i + 1) + " có đường dẫn hoặc định dạng không hợp lệ." });
      }
      if (m[2].length > MAX_PHOTO_BASE64_CHARS) {
        return jsonResponse({ ok: false, code: "invalid", error: "Ảnh số " + (i + 1) + " quá lớn. Hãy chọn ảnh nhỏ hơn." });
      }
      photoFiles.push({ path: path, base64: m[2] });
    }

    var args = {
      editor: sanitizeEditorName_(payload.editor),
      baseRevision: payload.baseRevision,
      base: baseCfg,
      config: newCfg,
      photoFiles: photoFiles,
      blobShas: {}
    };

    for (var attempt = 1; attempt <= MAX_SAVE_ATTEMPTS; attempt++) {
      var result = trySaveMerged_(st, args);
      if (!result.retry) {
        result.response.authToken = authToken;
        return jsonResponse(result.response);
      }
    }
    return jsonResponse({
      ok: false,
      code: "busy",
      error: "Có nhiều người đang lưu cùng lúc nên hệ thống chưa ghi được. Dữ liệu của bạn chưa mất - hãy bấm Lưu lại sau vài giây."
    });
  } catch (err) {
    return jsonResponse({ ok: false, code: "error", error: String(err && err.message ? err.message : err) });
  }
}

// Chạy hàm này MỘT LẦN trong trình soạn thảo Apps Script (chọn hàm -> Chạy) để:
//  - cấp quyền gọi GitHub cho script, và
//  - kiểm tra GITHUB_TOKEN / repo đã đúng chưa. Kết quả xem ở "Nhật ký thực thi".
function kiemTraKetNoiGitHub() {
  var st = ghSettings_();
  Logger.log("Repo: " + st.owner + "/" + st.repo + " (nhánh " + st.branch + ")");
  Logger.log("GITHUB_TOKEN: " + (st.token ? "đã khai báo" : "CHƯA khai báo"));
  Logger.log("ADMIN_PASSWORDS: " + (st.passwords.length ? st.passwords.length + " mật khẩu" : "CHƯA khai báo"));
  if (!st.token) return;
  var ref = ghFetch_(st, "GET", "/git/ref/heads/" + st.branch);
  var cfg = readRepoConfig_(st, ref.object.sha);
  var classes = 0;
  (cfg.gradeLevels || []).forEach(function (g) { classes += (g.classes || []).length; });
  Logger.log("OK: đọc được config.js từ GitHub (" + classes + " lớp, configRevision=" + (cfg.configRevision || 0) + ").");
}
