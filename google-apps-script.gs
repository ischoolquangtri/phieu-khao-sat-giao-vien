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

    // 5. Cập nhật bảng thống kê theo từng mức điểm & từng tiêu chí của mỗi giáo viên
    rebuildStatsSheet(ss);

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

function rebuildStatsSheet(ss) {
  var statsSheet = getOrCreateSheet(ss, "ThongKeTieuChi");
  statsSheet.clearContents();

  var headers = [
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

function checkAdminPassword_(st, password) {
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
    return jsonResponse({ ok: true, revision: Number(cfg.configRevision) || 0, config: cfg });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

// POST {action:"saveConfig", password, editor, baseRevision, force, config, photos:[{path,dataUrl}]}
function handleSaveConfig_(payload) {
  try {
    var st = ghSettings_();
    if (!st.token || st.passwords.length === 0) return setupError_();

    var authFail = checkAdminPassword_(st, payload.password);
    if (authFail) return jsonResponse(authFail);

    var newCfg = payload.config;
    if (!newCfg || typeof newCfg !== "object" || !newCfg.school || !Array.isArray(newCfg.gradeLevels) || newCfg.gradeLevels.length === 0) {
      return jsonResponse({ ok: false, code: "invalid", error: "Cấu hình gửi lên không hợp lệ (thiếu thông tin trường hoặc danh sách khối/lớp)." });
    }
    var hasClass = newCfg.gradeLevels.some(function (g) { return g && Array.isArray(g.classes) && g.classes.length > 0; });
    if (!hasClass) {
      return jsonResponse({ ok: false, code: "invalid", error: "Cấu hình phải có ít nhất 1 lớp." });
    }
    if (JSON.stringify(newCfg).indexOf("data:image") !== -1) {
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

    var editor = sanitizeEditorName_(payload.editor);

    // Đọc trạng thái hiện tại trên GitHub
    var ref = ghFetch_(st, "GET", "/git/ref/heads/" + st.branch);
    var headSha = ref.object.sha;
    var headCommit = ghFetch_(st, "GET", "/git/commits/" + headSha);
    var baseTreeSha = headCommit.tree.sha;
    var currentCfg = readRepoConfig_(st, headSha);
    var currentRevision = Number(currentCfg.configRevision) || 0;
    var baseRevision = Number(payload.baseRevision) || 0;

    if (!payload.force && baseRevision !== currentRevision) {
      return jsonResponse({
        ok: false,
        code: "conflict",
        error: "Có người khác vừa lưu thay đổi mới hơn.",
        revision: currentRevision,
        updatedBy: currentCfg.configUpdatedBy || "",
        updatedAt: currentCfg.configUpdatedAt || ""
      });
    }

    var tree = ghFetch_(st, "GET", "/git/trees/" + baseTreeSha + "?recursive=1");
    var existing = {};
    (tree.tree || []).forEach(function (t) { existing[t.path] = true; });

    var newPhotoFiles = photoFiles.filter(function (f) { return !existing[f.path]; });
    var unchanged =
      newPhotoFiles.length === 0 &&
      JSON.stringify(stripMeta_(currentCfg)) === JSON.stringify(stripMeta_(newCfg));
    if (unchanged) {
      return jsonResponse({ ok: true, unchanged: true, revision: currentRevision, config: currentCfg });
    }

    var nowMs = Date.now();
    newCfg.configRevision = nowMs;
    newCfg.configUpdatedBy = editor;
    newCfg.configUpdatedAt = new Date(nowMs).toISOString();
    var configText = buildConfigJs_(newCfg);

    var entries = [];
    newPhotoFiles.forEach(function (f) {
      var blob = ghFetch_(st, "POST", "/git/blobs", { content: f.base64, encoding: "base64" });
      entries.push({ path: f.path, mode: "100644", type: "blob", sha: blob.sha });
    });
    var cfgBlob = ghFetch_(st, "POST", "/git/blobs", {
      content: Utilities.base64Encode(configText, Utilities.Charset.UTF_8),
      encoding: "base64"
    });
    entries.push({ path: CONFIG_PATH, mode: "100644", type: "blob", sha: cfgBlob.sha });

    // Xóa ảnh giáo viên cũ không còn được dùng (chỉ các ảnh images/gv-* mà bản cũ từng tham chiếu)
    var oldRefs = JSON.stringify(currentCfg).match(/images\/gv-[A-Za-z0-9._-]+/g) || [];
    var newText = JSON.stringify(newCfg);
    var removed = {};
    oldRefs.forEach(function (p) {
      if (!removed[p] && existing[p] && newText.indexOf(p) === -1) {
        removed[p] = true;
        entries.push({ path: p, mode: "100644", type: "blob", sha: null });
      }
    });

    var newTree = ghFetch_(st, "POST", "/git/trees", { base_tree: baseTreeSha, tree: entries });
    var message = "Cập nhật cấu hình từ trang admin (" + editor + ")";
    var commit = ghFetch_(st, "POST", "/git/commits", { message: message, tree: newTree.sha, parents: [headSha] });
    try {
      ghFetch_(st, "PATCH", "/git/refs/heads/" + st.branch, { sha: commit.sha, force: false });
    } catch (refErr) {
      if (refErr.status === 422 || refErr.status === 409) {
        return jsonResponse({ ok: false, code: "conflict", error: "Có người khác vừa lưu cùng lúc. Vui lòng tải lại bản mới nhất rồi lưu lại.", revision: currentRevision, updatedBy: "", updatedAt: "" });
      }
      throw refErr;
    }

    return jsonResponse({
      ok: true,
      revision: nowMs,
      config: newCfg,
      commitSha: commit.sha,
      commitUrl: "https://github.com/" + st.owner + "/" + st.repo + "/commit/" + commit.sha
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
