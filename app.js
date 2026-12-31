(() => {
  "use strict";

  const STORAGE_KEYS = {
    CONFIG: "ischool_survey_custom_config_v1",
    DRAFT: "ischool_survey_draft_answers_v1",
    RESPONSES: "ischool_survey_local_responses_v1",
    SELECTED_CLASS: "ischool_survey_selected_class_v1"
  };

  const DEFAULT_CONFIG = structuredClone(window.SURVEY_CONFIG);

  // ---------------- DANH BẠ GIÁO VIÊN + PHÂN CÔNG VÀO LỚP ----------------
  // Mô hình dữ liệu:
  //   config.teacherDirectory = [{ id, name, phone, avatarUrl }]            (mỗi giáo viên chỉ tạo MỘT lần)
  //   lớp.assignments        = [{ teacherId, role, criteriaType, required }] (chức danh + bộ câu hỏi theo từng lớp)
  //   lớp.teachers           = danh sách đã ghép sẵn lúc chạy (KHÔNG lưu vào config.js) để phần khảo sát/thống kê dùng.
  function normalizeTeacherName(name) {
    return String(name || "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  // Bỏ dấu tiếng Việt + chữ thường, để gõ "ha" vẫn tìm ra "Hà"
  function foldText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function guessCriteriaType(role) {
    return /chủ nhiệm|gvcn/i.test(String(role || "")) ? "homeroom" : "subject";
  }

  function newTeacherId(used) {
    let id;
    do {
      id = "gv-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    } while (used && used.has(id));
    return id;
  }

  // Cấu hình cũ (mỗi lớp tự giữ mảng teachers) -> danh bạ + phân công. Gộp giáo viên trùng tên.
  function migrateToTeacherDirectory(cfg) {
    if (!cfg || !Array.isArray(cfg.gradeLevels)) return cfg;
    if (!Array.isArray(cfg.teacherDirectory)) cfg.teacherDirectory = [];
    const dir = cfg.teacherDirectory;
    const byId = new Map(dir.map((t) => [t.id, t]));
    const byName = new Map();
    dir.forEach((t) => {
      const k = normalizeTeacherName(t.name);
      if (k && !byName.has(k)) byName.set(k, t);
    });

    cfg.gradeLevels.forEach((g) =>
      (g.classes || []).forEach((cls) => {
        if (Array.isArray(cls.assignments)) return;
        const seen = new Set();
        cls.assignments = [];
        (Array.isArray(cls.teachers) ? cls.teachers : []).forEach((t) => {
          if (!t || !String(t.name || "").trim()) return;
          const key = normalizeTeacherName(t.name);
          let entry = byName.get(key);
          if (!entry) {
            const id = t.id && !byId.has(t.id) ? t.id : newTeacherId(byId);
            entry = { id, name: t.name, phone: t.phone || "", avatarUrl: t.avatarUrl || "" };
            dir.push(entry);
            byId.set(id, entry);
            byName.set(key, entry);
          } else {
            if (!entry.phone && t.phone) entry.phone = t.phone;
            if (!entry.avatarUrl && t.avatarUrl) entry.avatarUrl = t.avatarUrl;
          }
          if (seen.has(entry.id)) return; // một giáo viên chỉ có 1 phân công trong mỗi lớp
          seen.add(entry.id);
          cls.assignments.push({
            teacherId: entry.id,
            role: t.role || "",
            criteriaType: t.criteriaType === "homeroom" ? "homeroom" : "subject",
            required: t.required !== false
          });
        });
      })
    );
    return cfg;
  }

  // Ghép phân công + danh bạ thành cls.teachers (cùng định dạng cũ nên mọi nơi khác không phải sửa).
  function resolveClassTeachers(cfg) {
    if (!cfg || !Array.isArray(cfg.gradeLevels)) return cfg;
    const dirMap = new Map((cfg.teacherDirectory || []).map((t) => [t.id, t]));
    cfg.gradeLevels.forEach((g) =>
      (g.classes || []).forEach((cls) => {
        const seen = new Set();
        cls.teachers = (cls.assignments || [])
          .map((a) => {
            const t = a && dirMap.get(a.teacherId);
            if (!t || seen.has(t.id)) return null;
            seen.add(t.id);
            return {
              id: t.id,
              name: t.name,
              phone: t.phone || "",
              avatarUrl: t.avatarUrl || "",
              role: a.role || "",
              criteriaType: a.criteriaType === "homeroom" ? "homeroom" : "subject",
              required: a.required !== false
            };
          })
          .filter(Boolean);
      })
    );
    return cfg;
  }

  function ensureGradeLevels(cfg) {
    const out = ensureGradeLevelsBase(cfg);
    migrateToTeacherDirectory(out);
    resolveClassTeachers(out);
    return out;
  }

  function ensureGradeLevelsBase(cfg) {
    if (!cfg) return structuredClone(DEFAULT_CONFIG);
    if (!Array.isArray(cfg.gradeLevels) || cfg.gradeLevels.length === 0) {
      cfg.gradeLevels = structuredClone(DEFAULT_CONFIG.gradeLevels || []);
      // Migrate legacy teachers/className into first class if needed
      if (cfg.gradeLevels.length > 0 && cfg.gradeLevels[0].classes.length > 0 && Array.isArray(cfg.teachers) && cfg.teachers.length > 0) {
        cfg.gradeLevels[0].classes[0].name = cfg.school?.className || cfg.gradeLevels[0].classes[0].name;
        cfg.gradeLevels[0].classes[0].teachers = structuredClone(cfg.teachers);
      }
    }
    if (!cfg.defaultGradeLevelId && cfg.gradeLevels[0]) {
      cfg.defaultGradeLevelId = cfg.gradeLevels[0].id;
    }
    if (!cfg.defaultClassId && cfg.gradeLevels[0]?.classes?.[0]) {
      cfg.defaultClassId = cfg.gradeLevels[0].classes[0].id;
    }
    return cfg;
  }

  let config = ensureGradeLevels(loadConfig());

  function loadSelectedClassIds() {
    const urlParams = new URLSearchParams(window.location.search);
    const paramGrade = urlParams.get("khoi");
    const paramClass = urlParams.get("lop");

    let saved = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SELECTED_CLASS);
      if (raw) saved = JSON.parse(raw);
    } catch (_) {}

    const gradeId = paramGrade || saved?.gradeId || config.defaultGradeLevelId || config.gradeLevels[0]?.id || "";
    const grade = config.gradeLevels.find((g) => g.id === gradeId) || config.gradeLevels[0];
    const classId = paramClass || saved?.classId || config.defaultClassId || grade?.classes?.[0]?.id || "";
    const cls = grade?.classes?.find((c) => c.id === classId) || grade?.classes?.[0];

    return {
      gradeId: grade ? grade.id : "",
      classId: cls ? cls.id : ""
    };
  }

  const initialSelection = loadSelectedClassIds();

  let state = {
    currentView: "cover", // "cover" | "survey" | "thankyou" | "stats"
    currentStep: 0, // 0..teachers.length-1 = teacher steps, teachers.length = feedback & submit
    selectedGradeId: initialSelection.gradeId,
    selectedClassId: initialSelection.classId,
    answers: loadDraftAnswers(), // { [classId]: { [teacherId]: { [criterionIndex]: number } } } hoặc legacy
    feedback: loadDraftFeedback(),
    lastSubmission: null,
    draftGradeLevels: [],
    draftTeachers: [],
    adminGradeId: "",
    adminClassId: "",
    adminBasePromise: null, // bản gốc (đã chuẩn hóa) lúc người dùng mở/tải lại form - dùng để biết người dùng đã sửa gì
    adminBaseRevision: 0,
    statsGradeFilter: "all",
    statsClassFilter: "all",
    statsTeacherFilter: "all",
    statsSort: "score"
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (saved) {
        const parsed = JSON.parse(saved);
        const savedVersion = Number(parsed && parsed.configVersion) || 0;
        const currentVersion = Number(DEFAULT_CONFIG.configVersion) || 0;
        const savedRevision = Number(parsed && parsed.configRevision) || 0;
        const currentRevision = Number(DEFAULT_CONFIG.configRevision) || 0;
        if (savedVersion < currentVersion || savedRevision <= currentRevision) {
          // config.js (đã đồng bộ từ GitHub) mới hơn hoặc bằng bản lưu trên trình duyệt -> dùng config.js.
          // Bản lưu cục bộ chỉ được ưu tiên trong khoảng 1-2 phút đầu sau khi vừa lưu,
          // lúc GitHub Pages chưa kịp cập nhật config.js.
          localStorage.removeItem(STORAGE_KEYS.CONFIG);
          return structuredClone(DEFAULT_CONFIG);
        }
        if (parsed && parsed.school && (Array.isArray(parsed.gradeLevels) || Array.isArray(parsed.teachers))) {
          if ((!parsed.submission || !parsed.submission.webhookUrl) && DEFAULT_CONFIG.submission?.webhookUrl) {
            parsed.submission = { ...(parsed.submission || {}), webhookUrl: DEFAULT_CONFIG.submission.webhookUrl };
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Không thể đọc cấu hình đã lưu:", e);
    }
    return structuredClone(DEFAULT_CONFIG);
  }

  function getActiveGrade() {
    const grades = config.gradeLevels || [];
    return grades.find((g) => g.id === state.selectedGradeId) || grades[0] || null;
  }

  function getActiveClass() {
    const grade = getActiveGrade();
    if (!grade || !Array.isArray(grade.classes) || grade.classes.length === 0) return null;
    return grade.classes.find((c) => c.id === state.selectedClassId) || grade.classes[0];
  }

  function getActiveTeachers() {
    const cls = getActiveClass();
    if (cls && Array.isArray(cls.teachers)) return cls.teachers;
    return config.teachers || [];
  }

  function getActiveClassName() {
    const cls = getActiveClass();
    return (cls && cls.name) || config.school?.className || "";
  }

  function getActiveGradeName() {
    const grade = getActiveGrade();
    return (grade && grade.name) || "";
  }

  function saveSelectedClass() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SELECTED_CLASS,
        JSON.stringify({ gradeId: state.selectedGradeId, classId: state.selectedClassId })
      );
    } catch (_) {}
  }

  function getClassAnswersMap() {
    const classId = state.selectedClassId || "default";
    if (!state.answers[classId] || typeof state.answers[classId] !== "object") {
      state.answers[classId] = {};
    }
    return state.answers[classId];
  }

  function loadDraftAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DRAFT);
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.answers || {};
      }
    } catch (_) {}
    return {};
  }

  function loadDraftFeedback() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DRAFT);
      if (raw) {
        const parsed = JSON.parse(raw);
        return parsed.feedback || "";
      }
    } catch (_) {}
    return "";
  }

  function saveDraft() {
    try {
      localStorage.setItem(
        STORAGE_KEYS.DRAFT,
        JSON.stringify({ answers: state.answers, feedback: state.feedback })
      );
    } catch (_) {}
  }

  const PLACEHOLDER_AVATAR = "images/teacher-placeholder.svg";

  function renderTeacherAvatarImg(teacher) {
    const src = (teacher && teacher.avatarUrl && teacher.avatarUrl.trim()) || PLACEHOLDER_AVATAR;
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(teacher?.name || "Giáo viên")}" onerror="this.onerror=null;this.src='${PLACEHOLDER_AVATAR}'" />`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Bộ câu hỏi riêng của từng lớp (cls.criteria.homeroom / cls.criteria.subject).
  // Lớp nào chưa có thì dùng bộ câu hỏi chung config.criteriaSets.
  function getCriteriaForClass(cls, criteriaType) {
    const type = criteriaType === "homeroom" ? "homeroom" : "subject";
    const own = cls && cls.criteria;
    if (own && Array.isArray(own[type]) && own[type].length > 0) return own[type];
    if (own && Array.isArray(own.subject) && own.subject.length > 0 && type !== "homeroom") return own.subject;
    const shared = config.criteriaSets || {};
    return shared[type] || shared.subject || [];
  }

  function getCriteriaForTeacher(teacher) {
    return getCriteriaForClass(getActiveClass(), teacher.criteriaType);
  }

  function getTeacherProgress(teacher) {
    const criteria = getCriteriaForTeacher(teacher);
    const classAns = getClassAnswersMap();
    const ans = classAns[teacher.id] || {};
    let answered = 0;
    for (let i = 0; i < criteria.length; i++) {
      if (typeof ans[i] === "number") answered++;
    }
    return { answered, total: criteria.length, complete: answered === criteria.length && criteria.length > 0 };
  }

  function getGlobalProgress() {
    const teachers = getActiveTeachers();
    let answered = 0;
    let total = 0;
    for (const t of teachers) {
      const p = getTeacherProgress(t);
      answered += p.answered;
      total += p.total;
    }
    const percent = total > 0 ? Math.round((answered / total) * 100) : 0;
    return { answered, total, percent };
  }

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function switchView(viewName) {
    if (viewName !== "stats") {
      state.prevViewBeforeStats = viewName;
    }
    state.currentView = viewName;
    $("coverView")?.classList.toggle("active", viewName === "cover");
    $("surveyView")?.classList.toggle("active", viewName === "survey");
    $("thankYouView")?.classList.toggle("active", viewName === "thankyou");
    $("statsView")?.classList.toggle("active", viewName === "stats");
    if ($("globalProgressPill")) {
      $("globalProgressPill").hidden = viewName !== "survey";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderParentClassSelectors() {
    const gradeSelect = $("parentGradeSelect");
    const classSelect = $("parentClassSelect");
    if (!gradeSelect || !classSelect) return;

    const grades = config.gradeLevels || [];
    gradeSelect.innerHTML = grades
      .map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.name)}</option>`)
      .join("");

    const activeGrade = getActiveGrade();
    if (activeGrade) {
      state.selectedGradeId = activeGrade.id;
      gradeSelect.value = activeGrade.id;
    }

    const classes = (activeGrade && activeGrade.classes) || [];
    classSelect.innerHTML = classes
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`)
      .join("");

    const activeClass = getActiveClass();
    if (activeClass) {
      state.selectedClassId = activeClass.id;
      classSelect.value = activeClass.id;
    }
  }

  // Render Topbar & Cover
  function renderHeaderAndCover() {
    const { school } = config;
    const teachers = getActiveTeachers();
    const className = getActiveClassName();
    const gradeName = getActiveGradeName();

    renderParentClassSelectors();

    const logoEl = $("brandLogo");
    if (logoEl) {
      if (school.logoUrl) {
        logoEl.innerHTML = `<img src="${escapeHtml(school.logoUrl)}" alt="Logo" />`;
      } else {
        logoEl.textContent = school.logoText || "iS";
      }
    }

    if ($("topbarSchoolName")) $("topbarSchoolName").textContent = school.name;
    const metaLabel = gradeName ? `${gradeName} • ${className} • ${school.term}` : `${className} • ${school.term}`;
    if ($("topbarMeta")) {
      $("topbarMeta").textContent = document.body.dataset.page === "admin" ? "Trang Quản lý & Thống kê" : metaLabel;
    }

    if ($("coverBadge")) $("coverBadge").textContent = school.badge || "Khảo sát chất lượng";
    if ($("coverTermBadge")) $("coverTermBadge").textContent = `${className} • ${school.term}`;
    if ($("coverTitle")) $("coverTitle").textContent = school.title;
    if ($("coverSchool")) $("coverSchool").textContent = school.name;

    if ($("welcomeLetter")) {
      $("welcomeLetter").innerHTML = (school.welcomeParagraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    if ($("privacyNoteText")) $("privacyNoteText").textContent = school.privacyNote;
    if ($("coverTeacherCount")) $("coverTeacherCount").textContent = `${teachers.length} giáo viên`;

    if ($("coverTeacherChips")) {
      $("coverTeacherChips").innerHTML =
        teachers.length === 0
          ? `<p class="muted-text" style="margin:0;">Lớp này chưa có giáo viên nào. Vui lòng thêm giáo viên trong trang Quản lý.</p>`
          : teachers
              .map((t) => {
                const avatar = renderTeacherAvatarImg(t);
                return `
                  <div class="teacher-chip">
                    <div class="teacher-chip-avatar">${avatar}</div>
                    <div class="teacher-chip-info">
                      <div class="teacher-chip-role">${escapeHtml(t.role)}</div>
                      <div class="teacher-chip-name">${escapeHtml(t.name)}</div>
                    </div>
                  </div>
                `;
              })
              .join("");
    }

    updateGlobalProgressUI();
  }

  function updateGlobalProgressUI() {
    const { answered, total, percent } = getGlobalProgress();
    if ($("globalProgressLabel")) $("globalProgressLabel").textContent = `${answered}/${total} tiêu chí`;
    if ($("globalProgressPercent")) $("globalProgressPercent").textContent = `${percent}%`;
    if ($("globalProgressFill")) $("globalProgressFill").style.width = `${percent}%`;
  }

  // Render Stepper
  function renderStepper(shouldScroll = false) {
    const stepper = $("teacherStepper");
    if (!stepper) return;
    const teachers = getActiveTeachers();

    const items = teachers.map((t, idx) => {
      const prog = getTeacherProgress(t);
      const isActive = state.currentStep === idx;
      const badgeText = prog.complete ? "✓" : `${prog.answered}/${prog.total}`;
      return `
        <button type="button" class="step-pill ${isActive ? "active" : ""} ${prog.complete ? "complete" : ""}" data-step="${idx}">
          <span>${idx + 1}. ${escapeHtml(t.name)}</span>
          <span class="step-pill-badge">${badgeText}</span>
        </button>
      `;
    });

    const feedbackIdx = teachers.length;
    const isFeedbackActive = state.currentStep === feedbackIdx;
    items.push(`
      <button type="button" class="step-pill ${isFeedbackActive ? "active" : ""}" data-step="${feedbackIdx}">
        <span>Góp ý</span>
      </button>
    `);

    stepper.innerHTML = items.join("");

    if (shouldScroll) {
      const activePill = stepper.querySelector(".step-pill.active");
      const wrap = stepper.parentElement;
      if (activePill && wrap) {
        const targetLeft = activePill.offsetLeft - wrap.clientWidth / 2 + activePill.offsetWidth / 2;
        wrap.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    }
  }

  // Render Active Step
  function renderStep() {
    renderStepper(true);
    updateGlobalProgressUI();

    const container = $("stepContent");
    if (!container) return;
    const teachers = getActiveTeachers();
    const totalTeachers = teachers.length;

    if (state.currentStep < totalTeachers) {
      renderTeacherStep(container, teachers[state.currentStep]);
    } else {
      renderFeedbackStep(container);
    }

    const prevBtn = $("prevStepBtn");
    const nextBtn = $("nextStepBtn");
    const nextLabel = $("nextStepLabel");

    if (prevBtn) prevBtn.disabled = state.currentStep === 0;

    if (nextBtn && nextLabel) {
      if (state.currentStep < totalTeachers) {
        nextBtn.style.display = "inline-flex";
        nextLabel.textContent = "Tiếp tục";
      } else {
        nextBtn.style.display = "none";
      }
    }
  }

  function renderTeacherStep(container, teacher) {
    const criteria = getCriteriaForTeacher(teacher);
    const classAns = getClassAnswersMap();
    const ans = classAns[teacher.id] || {};
    const prog = getTeacherProgress(teacher);

    const avatarHtml = renderTeacherAvatarImg(teacher);

    const phoneHtml = teacher.phone
      ? `<a class="teacher-hero-phone" href="tel:${escapeHtml(teacher.phone.replace(/\s+/g, ""))}">
           <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
             <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
           </svg>
           SĐT: ${escapeHtml(teacher.phone)}
         </a>`
      : "";

    const criteriaHtml = criteria
      .map((text, cIdx) => {
        const selectedVal = ans[cIdx];
        const isAnswered = typeof selectedVal === "number";

        const optionsHtml = config.ratingScale
          .map((opt) => {
            const isSel = selectedVal === opt.value;
            return `
              <button
                type="button"
                class="rating-btn ${isSel ? "selected" : ""}"
                data-teacher-id="${escapeHtml(teacher.id)}"
                data-criterion="${cIdx}"
                data-value="${opt.value}"
                data-color="${opt.color}"
                aria-pressed="${isSel}"
              >
                <span class="rating-score">${escapeHtml(opt.shortLabel)}</span>
                <span class="rating-label">${escapeHtml(opt.label)}</span>
              </button>
            `;
          })
          .join("");

        return `
          <div class="criterion-card ${isAnswered ? "answered" : ""}" id="criterion-${escapeHtml(teacher.id)}-${cIdx}">
            <div class="criterion-header">
              <p class="criterion-text">
                <span class="criterion-label">Câu ${cIdx + 1}.</span>
                ${escapeHtml(text)}
                ${teacher.required ? '<span class="required-star" title="Bắt buộc">*</span>' : ""}
              </p>
            </div>
            <div class="rating-options">${optionsHtml}</div>
          </div>
        `;
      })
      .join("");

    const teacherIndex = getActiveTeachers().findIndex((t) => t.id === teacher.id);

    container.innerHTML = `
      <div class="teacher-hero-card">
        <div class="teacher-hero-info">
          <span class="teacher-order-badge">${teacherIndex + 1}</span>
          <h2 class="teacher-hero-name">
            ${escapeHtml(teacher.role)}: <strong>${escapeHtml(teacher.name)}</strong>
            <span class="teacher-hero-class">${escapeHtml(getActiveClassName())}</span>
            ${teacher.required ? '<span class="required-star" title="Bắt buộc">*</span>' : ""}
          </h2>
          ${phoneHtml}
          <span class="status-counter ${prog.complete ? "done" : ""}">
            ${prog.complete ? "✓ Đã hoàn thành" : `Đã đánh giá ${prog.answered}/${prog.total}`}
          </span>
        </div>
        <div class="teacher-avatar-lg">${avatarHtml}</div>
      </div>
      <div class="criteria-list">${criteriaHtml}</div>
    `;
  }

  function renderFeedbackStep(container) {
    const teachers = getActiveTeachers();
    const checklistHtml = teachers
      .map((t, idx) => {
        const prog = getTeacherProgress(t);
        return `
          <div class="review-item ${prog.complete ? "complete" : "incomplete"}">
            <div>
              <strong>${escapeHtml(t.name)}</strong>
              <div style="font-size:12px;color:var(--ink-muted)">
                ${escapeHtml(t.role)} • ${prog.answered}/${prog.total} tiêu chí
              </div>
            </div>
            <button type="button" class="review-jump-btn" data-jump-step="${idx}">
              ${prog.complete ? "Xem lại" : "Điền ngay"}
            </button>
          </div>
        `;
      })
      .join("");

    const globalProg = getGlobalProgress();
    const allReady = globalProg.answered === globalProg.total;

    container.innerHTML = `
      <div class="feedback-card">
        <h2>Góp ý & Nộp phiếu (${escapeHtml(getActiveClassName())})</h2>
        <p>${escapeHtml(config.feedbackQuestion.label)}</p>
        <textarea
          id="feedbackTextarea"
          class="feedback-textarea"
          placeholder="${escapeHtml(config.feedbackQuestion.placeholder)}"
        >${escapeHtml(state.feedback)}</textarea>

        <div style="margin-top:18px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-primary btn-lg" id="submitSurveyBtn" style="width:100%;">
            ${allReady ? "Gửi phiếu đánh giá" : "Kiểm tra & Gửi phiếu"}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/>
            </svg>
          </button>
        </div>

        <div class="review-checklist">
          <h3>Kiểm tra tiến độ đánh giá (${globalProg.answered}/${globalProg.total} tiêu chí)</h3>
          <div class="review-items">${checklistHtml}</div>
        </div>
      </div>
    `;

    $("feedbackTextarea").addEventListener("input", (e) => {
      state.feedback = e.target.value;
      saveDraft();
    });

    $("submitSurveyBtn").addEventListener("click", handleSubmitSurvey);
  }

  // Handle Submission
  async function handleSubmitSurvey() {
    const teachers = getActiveTeachers();
    const classAns = getClassAnswersMap();

    for (let tIdx = 0; tIdx < teachers.length; tIdx++) {
      const t = teachers[tIdx];
      if (!t.required) continue;
      const criteria = getCriteriaForTeacher(t);
      const ans = classAns[t.id] || {};
      for (let cIdx = 0; cIdx < criteria.length; cIdx++) {
        if (typeof ans[cIdx] !== "number") {
          state.currentStep = tIdx;
          renderStep();
          switchView("survey");
          const missingCard = $(`criterion-${t.id}-${cIdx}`);
          if (missingCard) {
            missingCard.classList.add("missing-highlight");
            missingCard.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          showToast(`Vui lòng hoàn thành tiêu chí ${cIdx + 1} cho ${t.name}`);
          return;
        }
      }
    }

    const teacherResults = teachers.map((t) => {
      const criteria = getCriteriaForTeacher(t);
      const ans = classAns[t.id] || {};
      const scores = criteria.map((label, idx) => ({
        criterion: label,
        score: ans[idx]
      }));
      const avg =
        scores.length > 0
          ? Number((scores.reduce((sum, s) => sum + s.score, 0) / scores.length).toFixed(2))
          : 0;
      return {
        id: t.id,
        role: t.role,
        name: t.name,
        phone: t.phone,
        averageScore: avg,
        scores
      };
    });

    const payload = {
      submittedAt: new Date().toISOString(),
      school: config.school.name,
      gradeLevel: getActiveGradeName(),
      className: getActiveClassName(),
      term: config.school.term,
      teachers: teacherResults,
      feedback: state.feedback.trim()
    };

    const submitBtn = $("submitSurveyBtn");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi...";
    }

    const webhookUrl = (config.submission && config.submission.webhookUrl) || DEFAULT_CONFIG.submission?.webhookUrl;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        console.error("Webhook error:", err);
        showToast("Không thể gửi tới Webhook, đã lưu kết quả cục bộ.");
      }
    }

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.RESPONSES) || "[]");
      existing.unshift(payload);
      localStorage.setItem(STORAGE_KEYS.RESPONSES, JSON.stringify(existing.slice(0, 50)));
    } catch (_) {}

    state.lastSubmission = payload;
    delete state.answers[state.selectedClassId];
    state.feedback = "";
    saveDraft();

    renderThankYou(payload);
    switchView("thankyou");
  }

  function renderThankYou(payload) {
    $("thankYouTitle").textContent = config.school.thankYouTitle;
    $("thankYouMessage").textContent = config.school.thankYouMessage;

    $("submissionSummaryGrid").innerHTML = payload.teachers
      .map(
        (t) => `
        <div class="summary-teacher-card">
          <div>
            <div style="font-size:11px;font-weight:700;color:var(--primary);text-transform:uppercase">${escapeHtml(t.role)}</div>
            <div style="font-size:13.5px;font-weight:700">${escapeHtml(t.name)}</div>
          </div>
          <span class="summary-score-badge">${t.averageScore}/10 đ</span>
        </div>
      `
      )
      .join("");

    const fbEl = $("submissionFeedbackPreview");
    if (payload.feedback) {
      fbEl.hidden = false;
      fbEl.innerHTML = `<strong>Góp ý của Quý phụ huynh:</strong> ${escapeHtml(payload.feedback)}`;
    } else {
      fbEl.hidden = true;
    }
  }

  // Parent Grade & Class Selector Listeners
  $("parentGradeSelect")?.addEventListener("change", (e) => {
    state.selectedGradeId = e.target.value;
    const grade = getActiveGrade();
    state.selectedClassId = grade?.classes?.[0]?.id || "";
    state.currentStep = 0;
    saveSelectedClass();
    renderHeaderAndCover();
  });

  $("parentClassSelect")?.addEventListener("change", (e) => {
    state.selectedClassId = e.target.value;
    state.currentStep = 0;
    saveSelectedClass();
    renderHeaderAndCover();
  });

  // Event Delegation for Survey
  $("teacherStepper")?.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-step]");
    if (!pill) return;
    state.currentStep = Number(pill.dataset.step);
    renderStep();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function openPhotoLightbox(src, alt) {
    const old = document.querySelector(".photo-lightbox");
    if (old) old.remove();
    const box = document.createElement("div");
    box.className = "photo-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", alt || "Ảnh giáo viên");
    box.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt || "")}" /><button type="button" class="photo-lightbox-close" aria-label="Đóng">✕</button>`;
    const close = () => {
      box.remove();
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (ev) => {
      if (ev.key === "Escape") close();
    };
    box.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(box);
  }

  $("stepContent")?.addEventListener("click", (e) => {
    const avatarImg = e.target.closest(".teacher-avatar-lg img");
    if (avatarImg) {
      if (!avatarImg.getAttribute("src").includes("teacher-placeholder")) {
        openPhotoLightbox(avatarImg.getAttribute("src"), avatarImg.getAttribute("alt"));
      }
      return;
    }

    const ratingBtn = e.target.closest(".rating-btn");
    if (ratingBtn) {
      const teacherId = ratingBtn.dataset.teacherId;
      const cIdx = Number(ratingBtn.dataset.criterion);
      const val = Number(ratingBtn.dataset.value);

      const classAns = getClassAnswersMap();
      if (!classAns[teacherId]) classAns[teacherId] = {};
      classAns[teacherId][cIdx] = val;
      saveDraft();

      const card = $(`criterion-${teacherId}-${cIdx}`);
      if (card) {
        card.classList.add("answered");
        card.classList.remove("missing-highlight");
        card.querySelectorAll(".rating-btn").forEach((btn) => {
          const selected = Number(btn.dataset.value) === val;
          btn.classList.toggle("selected", selected);
          btn.setAttribute("aria-pressed", String(selected));
        });
      }

      const teacher = getActiveTeachers().find((t) => t.id === teacherId);
      if (teacher) {
        const prog = getTeacherProgress(teacher);
        const counterEl = document.querySelector(".status-counter");
        if (counterEl) {
          counterEl.classList.toggle("done", prog.complete);
          counterEl.textContent = prog.complete
            ? "✓ Đã hoàn thành"
            : `Đã đánh giá ${prog.answered}/${prog.total}`;
        }
      }
      renderStepper(false);
      updateGlobalProgressUI();
      return;
    }

    const jumpBtn = e.target.closest("[data-jump-step]");
    if (jumpBtn) {
      state.currentStep = Number(jumpBtn.dataset.jumpStep);
      renderStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $("startSurveyBtn")?.addEventListener("click", () => {
    const teachers = getActiveTeachers();
    if (teachers.length === 0) {
      showToast("Lớp này chưa có giáo viên nào. Vui lòng thêm giáo viên trong trang Quản lý.");
      return;
    }
    state.currentStep = 0;
    renderStep();
    switchView("survey");
  });

  $("prevStepBtn")?.addEventListener("click", () => {
    if (state.currentStep > 0) {
      state.currentStep--;
      renderStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $("nextStepBtn")?.addEventListener("click", () => {
    const teachers = getActiveTeachers();
    if (state.currentStep < teachers.length) {
      state.currentStep++;
      renderStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  $("restartSurveyBtn")?.addEventListener("click", () => {
    state.currentStep = 0;
    switchView("cover");
  });

  $("downloadReceiptBtn")?.addEventListener("click", () => {
    if (!state.lastSubmission) return;
    downloadTextFile(
      `khao-sat-gv-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(state.lastSubmission, null, 2),
      "application/json"
    );
  });

  function downloadTextFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // ---------------- ADMIN / CLASS & TEACHER EDITOR MODAL ----------------
  function getDraftGrade() {
    return state.draftGradeLevels.find((g) => g.id === state.adminGradeId) || state.draftGradeLevels[0] || null;
  }

  function getDraftClass() {
    const g = getDraftGrade();
    if (!g || !Array.isArray(g.classes) || g.classes.length === 0) return null;
    return g.classes.find((c) => c.id === state.adminClassId) || g.classes[0];
  }

  function listDraftClasses() {
    const out = [];
    state.draftGradeLevels.forEach((g) => (g.classes || []).forEach((c) => out.push({ grade: g, cls: c })));
    return out;
  }

  function getDraftTeacher(id) {
    return state.draftTeachers.find((t) => t.id === id) || null;
  }

  function getDraftAssignments(cls) {
    if (!cls) return [];
    if (!Array.isArray(cls.assignments)) cls.assignments = [];
    return cls.assignments;
  }

  function getTeacherAssignments(teacherId) {
    const out = [];
    listDraftClasses().forEach(({ grade, cls }) => {
      const a = getDraftAssignments(cls).find((x) => x.teacherId === teacherId);
      if (a) out.push({ grade, cls, a });
    });
    return out;
  }

  function teacherLabel(t) {
    return (t && String(t.name || "").trim()) || "(chưa đặt tên)";
  }

  function renderAdminClassSelectors() {
    const gradeSel = $("adminGradeSelect");
    const classSel = $("adminClassSelect");
    const nameInput = $("adminClassNameInput");
    const delBtn = $("deleteClassBtn");
    const toolbarTitle = $("adminTeacherToolbarTitle");
    if (!gradeSel || !classSel) return;

    gradeSel.innerHTML = state.draftGradeLevels
      .map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.name)} (${g.classes.length} lớp)</option>`)
      .join("");

    const activeGrade = getDraftGrade();
    if (activeGrade) {
      state.adminGradeId = activeGrade.id;
      gradeSel.value = activeGrade.id;
    }

    const classes = (activeGrade && activeGrade.classes) || [];
    classSel.innerHTML = classes
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${getDraftAssignments(c).length} GV)</option>`)
      .join("");

    const activeClass = getDraftClass();
    if (activeClass) {
      state.adminClassId = activeClass.id;
      classSel.value = activeClass.id;
      if (nameInput) nameInput.value = activeClass.name || "";
      if (toolbarTitle) toolbarTitle.textContent = `Giáo viên được phân công vào ${activeClass.name}`;
    } else {
      if (nameInput) nameInput.value = "";
      if (toolbarTitle) toolbarTitle.textContent = "Chưa có lớp nào";
    }

    if (delBtn) delBtn.disabled = classes.length <= 1;
    renderAdminCriteria();
  }

  function fillAdminModal() {
    state.draftGradeLevels = structuredClone(config.gradeLevels || []);
    state.draftGradeLevels.forEach((g) =>
      (g.classes || []).forEach((c) => {
        c.assignments = Array.isArray(c.assignments) ? c.assignments : [];
        delete c.teachers; // bản ghép sẵn lúc chạy, không chỉnh trực tiếp
      })
    );
    state.draftTeachers = structuredClone(config.teacherDirectory || []);
    state.adminGradeId = state.selectedGradeId || state.draftGradeLevels[0]?.id || "";
    state.adminClassId = state.selectedClassId || getDraftGrade()?.classes?.[0]?.id || "";

    if ($("cfgSchoolName")) $("cfgSchoolName").value = config.school.name || "";
    if ($("cfgTitle")) $("cfgTitle").value = config.school.title || "";
    if ($("cfgClassName")) $("cfgClassName").value = getActiveClassName() || config.school.className || "";
    if ($("cfgTerm")) $("cfgTerm").value = config.school.term || "";
    if ($("cfgWebhookUrl")) $("cfgWebhookUrl").value = (config.submission && config.submission.webhookUrl) || "";
    if ($("adminDirSearch")) $("adminDirSearch").value = "";
    if ($("adminDirClassFilter")) $("adminDirClassFilter").value = "";

    renderAdminClassSelectors();
    renderAdminTeacherList();
    renderLocalResponses();
    snapshotAdminBase();
  }

  // Ghi nhớ "bản gốc" mà người dùng đang chỉnh sửa (chuẩn hóa giống hệt lúc lưu).
  // Khi bấm lưu, máy chủ chỉ áp dụng phần KHÁC giữa bản gốc này và bản đã sửa lên bản mới nhất trên GitHub,
  // nên thay đổi của người lưu trước đó không bị ghi đè.
  function snapshotAdminBase() {
    const snapshot = buildUpdatedConfigFromModal();
    state.adminBaseRevision = Number(config.configRevision) || 0;
    state.adminBasePromise = extractPhotosForSync(snapshot).then((r) => r.config);
    state.adminBasePromise.catch(() => {});
  }

  const isAdminPage = document.body.dataset.page === "admin";

  async function openAdminModal() {
    if (isAdminPage) {
      showToast("Đang tải dữ liệu mới nhất từ GitHub...");
      try {
        await pullLatestConfig();
        setSyncStatus("", "");
      } catch (err) {
        console.warn("Không tải được cấu hình mới nhất:", err);
        setSyncStatus("Không tải được bản mới nhất từ GitHub: " + (err.message || err) + " Bạn vẫn có thể xem, nhưng cần xử lý lỗi này trước khi lưu.", "error");
      }
    }
    restoreSyncCredentials();
    fillAdminModal();
    if ($("adminModal")) $("adminModal").hidden = false;
  }

  function closeAdminModal() {
    if ($("adminModal")) $("adminModal").hidden = true;
  }

  function classOptionsHtml(selectedId, disabledIds) {
    return state.draftGradeLevels
      .map(
        (g) =>
          `<optgroup label="${escapeHtml(g.name)}">` +
          (g.classes || [])
            .map(
              (c) =>
                `<option value="${escapeHtml(c.id)}" ${c.id === selectedId ? "selected" : ""} ${
                  disabledIds && disabledIds.has(c.id) && c.id !== selectedId ? "disabled" : ""
                }>${escapeHtml(c.name)}</option>`
            )
            .join("") +
          `</optgroup>`
      )
      .join("");
  }

  function criteriaTypeOptionsHtml(value) {
    return `<option value="homeroom" ${value === "homeroom" ? "selected" : ""}>Bộ câu hỏi GV Chủ nhiệm</option>
            <option value="subject" ${value !== "homeroom" ? "selected" : ""}>Bộ câu hỏi GV Bộ môn</option>`;
  }

  // Một hàm gọi lại cả hai danh sách (danh bạ giáo viên + phân công của lớp đang chọn)
  function renderAdminTeacherList() {
    renderAdminDirectory();
    renderAdminAssignList();
  }

  // ----- Tab "Danh sách giáo viên": tạo giáo viên một lần, rồi gán vào nhiều lớp -----
  // Ô lọc theo lớp ở tab Danh sách giáo viên (giữ nguyên lựa chọn đang chọn nếu còn hợp lệ)
  function renderDirClassFilter() {
    const sel = $("adminDirClassFilter");
    if (!sel) return;
    const prev = sel.value || "";
    let html = '<option value="">Tất cả lớp</option><option value="__none">Chưa gán lớp nào</option>';
    state.draftGradeLevels.forEach((g) => {
      html +=
        `<optgroup label="${escapeHtml(g.name)}">` +
        (g.classes || [])
          .map(
            (c) =>
              `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name || "(chưa đặt tên)")} (${getDraftAssignments(c).length} GV)</option>`
          )
          .join("") +
        `</optgroup>`;
    });
    sel.innerHTML = html;
    sel.value = Array.from(sel.options).some((o) => o.value === prev) ? prev : "";
  }

  // Giáo viên có khớp từ khóa tìm kiếm (tên, SĐT, tên lớp, chức danh) và bộ lọc lớp không
  function teacherMatchesFilter(t, assigns, tokens, classFilter) {
    if (classFilter === "__none" && assigns.length) return false;
    if (classFilter && classFilter !== "__none" && !assigns.some((x) => x.cls.id === classFilter)) return false;
    if (!tokens.length) return true;
    const hay = foldText(
      [t.name, t.phone, String(t.phone || "").replace(/\D/g, ""), ...assigns.map((x) => `${x.cls.name} ${x.a.role || ""}`)].join(" | ")
    );
    return tokens.every((k) => hay.includes(k));
  }

  function renderAdminDirectory() {
    const list = $("adminDirList");
    if (!list) return;
    renderDirClassFilter();
    const rawQuery = $("adminDirSearch")?.value || "";
    const tokens = foldText(rawQuery).split(" ").filter(Boolean);
    const classFilter = $("adminDirClassFilter")?.value || "";
    const all = state.draftTeachers;

    const shown = all.filter((t) => teacherMatchesFilter(t, getTeacherAssignments(t.id), tokens, classFilter));
    const filtering = tokens.length > 0 || !!classFilter;
    if ($("adminDirCount")) {
      $("adminDirCount").textContent = filtering ? `${shown.length}/${all.length} giáo viên` : `${all.length} giáo viên`;
    }

    if (all.length === 0) {
      list.innerHTML = `<p class="muted-text">Chưa có giáo viên nào. Bấm "+ Thêm giáo viên" để tạo mới.</p>`;
      return;
    }
    if (shown.length === 0) {
      list.innerHTML = `<p class="muted-text">Không tìm thấy giáo viên nào khớp${rawQuery.trim() ? ` "${escapeHtml(rawQuery.trim())}"` : ""}${
        classFilter ? " trong bộ lọc lớp đã chọn" : ""
      }.</p>`;
      return;
    }

    list.innerHTML = shown
      .map((t) => {
        const assigns = getTeacherAssignments(t.id);
        const takenClassIds = new Set(assigns.map((x) => x.cls.id));
        const rows = assigns
          .map(
            ({ cls, a }) => `
          <div class="assign-row" data-class-id="${escapeHtml(cls.id)}">
            <select data-assign="class" title="Lớp">${classOptionsHtml(cls.id, takenClassIds)}</select>
            <input type="text" data-assign="role" value="${escapeHtml(a.role)}" placeholder="Chức danh / bộ môn tại lớp này" />
            <select data-assign="type" title="Bộ câu hỏi áp dụng">${criteriaTypeOptionsHtml(a.criteriaType)}</select>
            <button type="button" class="mini-btn danger" data-action="unassign" title="Bỏ gán khỏi lớp này">✕</button>
          </div>`
          )
          .join("");
        return `
      <div class="admin-teacher-row dir-row" data-id="${escapeHtml(t.id)}">
        <div class="dir-person">
          <div class="avatar-preview-thumb" title="Bấm để xem ảnh lớn">${renderTeacherAvatarImg(t)}</div>
          <div class="dir-person-fields">
            <div class="field">
              <label>Họ và tên giáo viên</label>
              <input type="text" data-field="name" value="${escapeHtml(t.name)}" placeholder="VD: Nguyễn Văn A" />
            </div>
            <div class="field">
              <label>Số điện thoại</label>
              <input type="text" data-field="phone" value="${escapeHtml(t.phone)}" placeholder="VD: 0901.234.567" />
            </div>
            <div class="field dir-avatar-field">
              <label>Ảnh (tải từ máy, đường dẫn images/ hoặc URL)</label>
              <div class="avatar-upload-row">
                <input type="text" data-field="avatarUrl" value="${escapeHtml(t.avatarUrl || "")}" placeholder="VD: images/gv-1.jpg hoặc https://..." />
                <label class="btn btn-secondary btn-sm avatar-upload-btn">
                  <span>Chọn ảnh</span>
                  <input type="file" accept="image/*" class="avatar-file-input" hidden />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div class="dir-assigns">
          <div class="dir-assigns-head">
            <span class="dir-assigns-title">Đứng lớp tại ${assigns.length} lớp</span>
            <button type="button" class="btn btn-secondary btn-sm" data-action="add-assign">+ Gán vào lớp</button>
          </div>
          <div class="assign-list">${rows || `<p class="muted-text">Chưa gán vào lớp nào.</p>`}</div>
        </div>
        <div class="admin-teacher-controls">
          <button type="button" class="mini-btn danger" data-action="delete-teacher" title="Xóa giáo viên khỏi danh sách (và mọi lớp)">✕</button>
        </div>
      </div>`;
      })
      .join("");
  }

  // ----- Tab "Lớp & Phân công": chọn giáo viên đã có sẵn cho từng lớp, sắp xếp thứ tự hiển thị -----
  function renderAdminAssignList() {
    const list = $("adminAssignList");
    if (!list) return;
    const cls = getDraftClass();
    if (!cls) {
      list.innerHTML = `<p class="muted-text">Chưa có lớp nào.</p>`;
      return;
    }
    const assigns = getDraftAssignments(cls);
    if (assigns.length === 0) {
      list.innerHTML = `<p class="muted-text">Lớp này chưa có giáo viên. Bấm "+ Gán giáo viên" để chọn từ danh sách giáo viên đã tạo.</p>`;
      return;
    }
    const taken = new Set(assigns.map((a) => a.teacherId));

    list.innerHTML = assigns
      .map((a, idx) => {
        const t = getDraftTeacher(a.teacherId);
        const options = state.draftTeachers
          .map(
            (x) =>
              `<option value="${escapeHtml(x.id)}" ${x.id === a.teacherId ? "selected" : ""} ${
                taken.has(x.id) && x.id !== a.teacherId ? "disabled" : ""
              }>${escapeHtml(teacherLabel(x))}</option>`
          )
          .join("");
        return `
      <div class="admin-teacher-row" data-idx="${idx}">
        <div class="admin-teacher-fields">
          <div class="field">
            <label>Giáo viên</label>
            <select data-assign="teacher">${options}</select>
          </div>
          <div class="field">
            <label>Chức danh / Bộ môn tại lớp này</label>
            <input type="text" data-assign="role" value="${escapeHtml(a.role)}" placeholder="VD: GV Chủ nhiệm" />
          </div>
          <div class="field">
            <label>Bộ câu hỏi áp dụng</label>
            <select data-assign="type">${criteriaTypeOptionsHtml(a.criteriaType)}</select>
          </div>
          <div class="field assign-meta">
            <div class="avatar-preview-thumb">${renderTeacherAvatarImg(t)}</div>
            <span class="muted-text">${escapeHtml((t && t.phone) || "Chưa có SĐT")}</span>
            <label class="assign-required"><input type="checkbox" data-assign="required" ${a.required !== false ? "checked" : ""} /> Bắt buộc đánh giá</label>
          </div>
        </div>
        <div class="admin-teacher-controls">
          <button type="button" class="mini-btn" data-action="up" title="Đưa lên" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="mini-btn" data-action="down" title="Đưa xuống" ${idx === assigns.length - 1 ? "disabled" : ""}>↓</button>
          <button type="button" class="mini-btn danger" data-action="unassign" title="Bỏ giáo viên này khỏi lớp (không xóa giáo viên)">✕</button>
        </div>
      </div>`;
      })
      .join("");
  }


  // ---------------- ADMIN: BỘ CÂU HỎI THEO LỚP ----------------
  function getDraftClassCriteria(cls) {
    if (!cls) return { homeroom: [], subject: [] };
    if (!cls.criteria || typeof cls.criteria !== "object") cls.criteria = {};
    if (!Array.isArray(cls.criteria.homeroom)) cls.criteria.homeroom = [...(config.criteriaSets?.homeroom || [])];
    if (!Array.isArray(cls.criteria.subject)) cls.criteria.subject = [...(config.criteriaSets?.subject || [])];
    return cls.criteria;
  }

  function renderAdminCriteria() {
    const classSel = $("adminCriteriaClassSelect");
    const copySel = $("adminCriteriaCopySelect");
    const hrBox = $("adminCriteriaHomeroom");
    const sjBox = $("adminCriteriaSubject");
    if (!classSel || !hrBox || !sjBox) return;

    const options = [];
    state.draftGradeLevels.forEach((g) =>
      (g.classes || []).forEach((c) => options.push({ id: c.id, label: `${g.name} • ${c.name}` }))
    );
    const activeClass = getDraftClass();

    classSel.innerHTML = options
      .map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`)
      .join("");
    if (activeClass) classSel.value = activeClass.id;

    if (copySel) {
      copySel.innerHTML = options
        .filter((o) => !activeClass || o.id !== activeClass.id)
        .map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`)
        .join("");
    }

    const crit = getDraftClassCriteria(activeClass);
    hrBox.value = crit.homeroom.join("\n");
    sjBox.value = crit.subject.join("\n");
    updateAdminCriteriaCounts();
  }

  function updateAdminCriteriaCounts() {
    const cls = getDraftClass();
    const crit = getDraftClassCriteria(cls);
    if ($("adminCriteriaHomeroomCount")) $("adminCriteriaHomeroomCount").textContent = cleanCriteriaList(crit.homeroom).length;
    if ($("adminCriteriaSubjectCount")) $("adminCriteriaSubjectCount").textContent = cleanCriteriaList(crit.subject).length;
  }

  $("adminCriteriaClassSelect")?.addEventListener("change", (e) => {
    const classId = e.target.value;
    const grade = state.draftGradeLevels.find((g) => (g.classes || []).some((c) => c.id === classId));
    if (!grade) return;
    state.adminGradeId = grade.id;
    state.adminClassId = classId;
    renderAdminClassSelectors();
    renderAdminTeacherList();
  });

  $("adminCriteriaHomeroom")?.addEventListener("input", (e) => {
    const cls = getDraftClass();
    if (!cls) return;
    getDraftClassCriteria(cls).homeroom = e.target.value.split("\n");
    updateAdminCriteriaCounts();
  });

  $("adminCriteriaSubject")?.addEventListener("input", (e) => {
    const cls = getDraftClass();
    if (!cls) return;
    getDraftClassCriteria(cls).subject = e.target.value.split("\n");
    updateAdminCriteriaCounts();
  });

  $("copyCriteriaBtn")?.addEventListener("click", () => {
    const fromId = $("adminCriteriaCopySelect")?.value;
    const target = getDraftClass();
    if (!fromId || !target) return;
    let source = null;
    state.draftGradeLevels.forEach((g) =>
      (g.classes || []).forEach((c) => {
        if (c.id === fromId) source = c;
      })
    );
    if (!source) return;
    const srcCrit = getDraftClassCriteria(source);
    target.criteria = {
      homeroom: cleanCriteriaList(srcCrit.homeroom),
      subject: cleanCriteriaList(srcCrit.subject)
    };
    renderAdminCriteria();
    showToast(`Đã sao chép bộ câu hỏi từ "${source.name}" sang "${target.name}".`);
  });

  $("adminGradeSelect")?.addEventListener("change", (e) => {
    state.adminGradeId = e.target.value;
    const g = getDraftGrade();
    state.adminClassId = g?.classes?.[0]?.id || "";
    renderAdminClassSelectors();
    renderAdminTeacherList();
  });

  $("adminClassSelect")?.addEventListener("change", (e) => {
    state.adminClassId = e.target.value;
    renderAdminClassSelectors();
    renderAdminTeacherList();
  });

  $("adminClassNameInput")?.addEventListener("input", (e) => {
    const activeClass = getDraftClass();
    if (!activeClass) return;
    activeClass.name = e.target.value;
    const opt = $("adminClassSelect")?.querySelector(`option[value="${CSS.escape(activeClass.id)}"]`);
    if (opt) opt.textContent = `${activeClass.name || "(Chưa đặt tên)"} (${getDraftAssignments(activeClass).length} GV)`;
    if ($("adminTeacherToolbarTitle")) {
      $("adminTeacherToolbarTitle").textContent = `Giáo viên được phân công vào ${activeClass.name || "lớp"}`;
    }
    renderAdminDirectory(); // tên lớp hiện trong ô chọn lớp ở tab Danh sách giáo viên
  });

  $("addClassBtn")?.addEventListener("click", () => {
    const g = getDraftGrade();
    if (!g) return;
    const newNum = g.classes.length + 1;
    const newId = `${g.id}-lop-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const newName = `LỚP MỚI ${newNum}`;
    g.classes.push({
      id: newId,
      name: newName,
      criteria: {
        homeroom: [...(config.criteriaSets?.homeroom || [])],
        subject: [...(config.criteriaSets?.subject || [])]
      },
      assignments: []
    });
    state.adminClassId = newId;
    renderAdminClassSelectors();
    renderAdminTeacherList();
    $("adminClassNameInput")?.focus();
    $("adminClassNameInput")?.select();
    showToast(`Đã thêm "${newName}" vào khối ${g.name}!`);
  });

  $("deleteClassBtn")?.addEventListener("click", () => {
    const g = getDraftGrade();
    if (!g || g.classes.length <= 1) {
      showToast("Mỗi khối cần giữ lại ít nhất 1 lớp.");
      return;
    }
    const idx = g.classes.findIndex((c) => c.id === state.adminClassId);
    if (idx === -1) return;
    const removed = g.classes.splice(idx, 1)[0];
    state.adminClassId = g.classes[Math.max(0, idx - 1)].id;
    renderAdminClassSelectors();
    renderAdminTeacherList();
    showToast(`Đã xóa "${removed.name}". Bấm "Lưu thay đổi" để áp dụng.`);
  });

  function compressImageToDataUrl(file, maxSize = 640, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ----- Sự kiện: danh bạ giáo viên -----
  function refreshAfterAssignmentChange() {
    renderAdminClassSelectors(); // cập nhật số GV ở ô chọn lớp
    renderAdminTeacherList();
  }

  $("adminDirSearch")?.addEventListener("input", renderAdminDirectory);
  $("adminDirClassFilter")?.addEventListener("change", renderAdminDirectory);

  // Bấm vào ảnh nhỏ trong form quản lý để xem ảnh lớn
  ["adminDirList", "adminAssignList"].forEach((id) => {
    $(id)?.addEventListener("click", (e) => {
      const img = e.target.closest(".avatar-preview-thumb img");
      if (!img) return;
      const src = img.getAttribute("src") || "";
      if (!src || src.includes("teacher-placeholder")) return;
      openPhotoLightbox(src, img.getAttribute("alt"));
    });
  });

  // Ctrl+S (hoặc Cmd+S) = Lưu & đồng bộ khi form quản lý đang mở
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || String(e.key).toLowerCase() !== "s") return;
    const modal = $("adminModal");
    if (!modal || modal.hidden) return;
    e.preventDefault();
    $("saveAdminBtn")?.click();
  });

  $("adminDirList")?.addEventListener("change", async (e) => {
    const row = e.target.closest(".dir-row");
    if (!row) return;
    const teacher = getDraftTeacher(row.dataset.id);
    if (!teacher) return;

    if (e.target.classList.contains("avatar-file-input")) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageToDataUrl(file);
        teacher.avatarUrl = dataUrl;
        const textInput = row.querySelector('input[data-field="avatarUrl"]');
        if (textInput) textInput.value = dataUrl;
        const thumb = row.querySelector(".avatar-preview-thumb");
        if (thumb) thumb.innerHTML = renderTeacherAvatarImg(teacher);
        showToast(`Đã tải ảnh cho ${teacherLabel(teacher)}! Ảnh áp dụng cho mọi lớp của giáo viên này.`);
      } catch (err) {
        console.error(err);
        showToast("Không thể đọc file ảnh này.");
      }
      return;
    }

    const assignRow = e.target.closest(".assign-row");
    if (!assignRow) return;
    const oldClassId = assignRow.dataset.classId;
    const oldEntry = listDraftClasses().find((x) => x.cls.id === oldClassId);
    if (!oldEntry) return;
    const aIdx = getDraftAssignments(oldEntry.cls).findIndex((x) => x.teacherId === teacher.id);
    if (aIdx === -1) return;
    const a = getDraftAssignments(oldEntry.cls)[aIdx];

    if (e.target.dataset.assign === "type") {
      a.criteriaType = e.target.value === "homeroom" ? "homeroom" : "subject";
    } else if (e.target.dataset.assign === "class") {
      const target = listDraftClasses().find((x) => x.cls.id === e.target.value);
      if (!target || target.cls.id === oldClassId) return;
      if (getDraftAssignments(target.cls).some((x) => x.teacherId === teacher.id)) {
        showToast("Giáo viên này đã được gán vào lớp đó.");
        renderAdminDirectory();
        return;
      }
      getDraftAssignments(oldEntry.cls).splice(aIdx, 1);
      getDraftAssignments(target.cls).push(a);
      refreshAfterAssignmentChange();
    }
  });

  $("adminDirList")?.addEventListener("input", (e) => {
    const row = e.target.closest(".dir-row");
    if (!row) return;
    const teacher = getDraftTeacher(row.dataset.id);
    if (!teacher) return;

    const field = e.target.dataset.field;
    if (field) {
      teacher[field] = e.target.value;
      if (field === "avatarUrl") {
        const thumb = row.querySelector(".avatar-preview-thumb");
        if (thumb) thumb.innerHTML = renderTeacherAvatarImg(teacher);
      }
      return;
    }

    if (e.target.dataset.assign === "role") {
      const assignRow = e.target.closest(".assign-row");
      const entry = listDraftClasses().find((x) => x.cls.id === assignRow?.dataset.classId);
      const a = entry && getDraftAssignments(entry.cls).find((x) => x.teacherId === teacher.id);
      if (!a) return;
      a.role = e.target.value;
      a.criteriaType = guessCriteriaType(a.role); // tự gợi ý bộ câu hỏi theo chức danh, vẫn chỉnh tay được
      const typeSel = assignRow.querySelector('select[data-assign="type"]');
      if (typeSel) typeSel.value = a.criteriaType;
    }
  });

  $("adminDirList")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    const row = btn && btn.closest(".dir-row");
    if (!btn || !row) return;
    const teacher = getDraftTeacher(row.dataset.id);
    if (!teacher) return;
    const action = btn.dataset.action;

    if (action === "unassign") {
      const classId = btn.closest(".assign-row")?.dataset.classId;
      const entry = listDraftClasses().find((x) => x.cls.id === classId);
      if (!entry) return;
      entry.cls.assignments = getDraftAssignments(entry.cls).filter((x) => x.teacherId !== teacher.id);
      refreshAfterAssignmentChange();
    } else if (action === "add-assign") {
      const taken = new Set(getTeacherAssignments(teacher.id).map((x) => x.cls.id));
      const all = listDraftClasses();
      const target = all.find((x) => x.cls.id === state.adminClassId && !taken.has(x.cls.id)) || all.find((x) => !taken.has(x.cls.id));
      if (!target) {
        showToast("Giáo viên này đã được gán vào tất cả các lớp.");
        return;
      }
      getDraftAssignments(target.cls).push({ teacherId: teacher.id, role: "GV Bộ môn", criteriaType: "subject", required: true });
      refreshAfterAssignmentChange();
      showToast(`Đã gán ${teacherLabel(teacher)} vào ${target.cls.name}. Hãy chọn lớp, chức danh và bộ câu hỏi ở dòng vừa thêm.`);
    } else if (action === "delete-teacher") {
      const n = getTeacherAssignments(teacher.id).length;
      const msg = n
        ? `Xóa "${teacherLabel(teacher)}" khỏi danh sách? Giáo viên này sẽ bị bỏ khỏi ${n} lớp đang được gán.`
        : `Xóa "${teacherLabel(teacher)}" khỏi danh sách?`;
      if (!window.confirm(msg)) return;
      state.draftTeachers = state.draftTeachers.filter((t) => t.id !== teacher.id);
      listDraftClasses().forEach(({ cls }) => {
        cls.assignments = getDraftAssignments(cls).filter((x) => x.teacherId !== teacher.id);
      });
      refreshAfterAssignmentChange();
    }
  });

  $("addDirTeacherBtn")?.addEventListener("click", () => {
    const used = new Set(state.draftTeachers.map((t) => t.id));
    const t = { id: newTeacherId(used), name: "", phone: "", avatarUrl: "" };
    state.draftTeachers.push(t);
    if ($("adminDirSearch")) $("adminDirSearch").value = "";
    if ($("adminDirClassFilter")) $("adminDirClassFilter").value = "";
    renderAdminDirectory();
    const row = $("adminDirList")?.querySelector(`.dir-row[data-id="${CSS.escape(t.id)}"]`);
    row?.scrollIntoView({ behavior: "smooth", block: "center" });
    row?.querySelector('input[data-field="name"]')?.focus();
  });

  // ----- Sự kiện: phân công của lớp đang chọn -----
  $("adminAssignList")?.addEventListener("change", (e) => {
    const row = e.target.closest(".admin-teacher-row");
    const cls = getDraftClass();
    if (!row || !cls) return;
    const a = getDraftAssignments(cls)[Number(row.dataset.idx)];
    if (!a) return;
    const kind = e.target.dataset.assign;
    if (kind === "teacher") {
      if (getDraftAssignments(cls).some((x, i) => i !== Number(row.dataset.idx) && x.teacherId === e.target.value)) {
        showToast("Giáo viên này đã có trong lớp.");
        renderAdminAssignList();
        return;
      }
      a.teacherId = e.target.value;
      renderAdminAssignList();
    } else if (kind === "type") {
      a.criteriaType = e.target.value === "homeroom" ? "homeroom" : "subject";
    } else if (kind === "required") {
      a.required = e.target.checked;
    }
  });

  $("adminAssignList")?.addEventListener("input", (e) => {
    if (e.target.dataset.assign !== "role") return;
    const row = e.target.closest(".admin-teacher-row");
    const cls = getDraftClass();
    if (!row || !cls) return;
    const a = getDraftAssignments(cls)[Number(row.dataset.idx)];
    if (!a) return;
    a.role = e.target.value;
    a.criteriaType = guessCriteriaType(a.role); // tự gợi ý bộ câu hỏi theo chức danh, vẫn chỉnh tay được
    const typeSel = row.querySelector('select[data-assign="type"]');
    if (typeSel) typeSel.value = a.criteriaType;
  });

  $("adminAssignList")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    const cls = getDraftClass();
    if (!btn || !cls) return;
    const idx = Number(btn.closest(".admin-teacher-row").dataset.idx);
    const list = getDraftAssignments(cls);
    const action = btn.dataset.action;

    if (action === "up" && idx > 0) {
      [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
      renderAdminAssignList();
    } else if (action === "down" && idx < list.length - 1) {
      [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
      renderAdminAssignList();
    } else if (action === "unassign") {
      list.splice(idx, 1);
      refreshAfterAssignmentChange();
    }
  });

  $("addAssignBtn")?.addEventListener("click", () => {
    const cls = getDraftClass();
    if (!cls) return;
    const list = getDraftAssignments(cls);
    const taken = new Set(list.map((a) => a.teacherId));
    const next = state.draftTeachers.find((t) => String(t.name || "").trim() && !taken.has(t.id));
    if (!next) {
      showToast(
        state.draftTeachers.length === 0
          ? 'Chưa có giáo viên nào. Hãy tạo giáo viên ở tab "Danh sách giáo viên" trước.'
          : "Tất cả giáo viên đã có trong lớp này. Hãy tạo thêm giáo viên ở tab \"Danh sách giáo viên\"."
      );
      return;
    }
    list.push({ teacherId: next.id, role: "GV Bộ môn", criteriaType: "subject", required: true });
    refreshAfterAssignmentChange();
    $("adminAssignList")?.lastElementChild?.scrollIntoView({ behavior: "smooth" });
  });

  function renderLocalResponses() {
    let responses = [];
    try {
      responses = JSON.parse(localStorage.getItem(STORAGE_KEYS.RESPONSES) || "[]");
    } catch (_) {}

    if ($("localRespCount")) $("localRespCount").textContent = responses.length;
    const container = $("localResponsesList");
    if (!container) return;
    if (responses.length === 0) {
      container.innerHTML = `<p class="muted-text">Chưa có lượt gửi nào trên trình duyệt này.</p>`;
      return;
    }

    container.innerHTML = responses
      .map((r, i) => {
        const dt = new Date(r.submittedAt).toLocaleString("vi-VN");
        const avgAll =
          r.teachers.length > 0
            ? (r.teachers.reduce((s, t) => s + t.averageScore, 0) / r.teachers.length).toFixed(2)
            : "0";
        return `
          <div class="response-card">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
              <strong>Phiếu #${responses.length - i} • ${escapeHtml(r.className || "")} • ${escapeHtml(dt)}</strong>
              <span style="color:var(--c-emerald);font-weight:700">TB: ${avgAll}/10đ</span>
            </div>
            <div style="color:var(--ink-secondary)">
              ${r.teachers.map((t) => `${escapeHtml(t.name)}: <b>${t.averageScore}đ</b>`).join(" • ")}
            </div>
            ${r.feedback ? `<div style="margin-top:6px;font-style:italic">"${escapeHtml(r.feedback)}"</div>` : ""}
          </div>
        `;
      })
      .join("");
  }

  function cleanCriteriaList(list) {
    return (Array.isArray(list) ? list : []).map((q) => String(q || "").trim()).filter(Boolean);
  }

  function buildUpdatedConfigFromModal() {
    const updated = structuredClone(config);
    updated.school.name = $("cfgSchoolName")?.value.trim() || DEFAULT_CONFIG.school.name;
    updated.school.title = $("cfgTitle")?.value.trim() || DEFAULT_CONFIG.school.title;
    updated.school.term = $("cfgTerm")?.value.trim() || DEFAULT_CONFIG.school.term;
    updated.submission = updated.submission || {};
    updated.submission.webhookUrl = $("cfgWebhookUrl")?.value.trim() || "";

    // Danh bạ giáo viên: bỏ dòng chưa nhập tên
    const directory = state.draftTeachers
      .filter((t) => String(t.name || "").trim() !== "")
      .map((t) => ({
        id: t.id,
        name: t.name,
        phone: t.phone || "",
        avatarUrl: t.avatarUrl || ""
      }));
    const validIds = new Set(directory.map((t) => t.id));

    const cleanedGrades = structuredClone(state.draftGradeLevels).map((g) => ({
      ...g,
      classes: (g.classes || []).map((c) => {
        const seen = new Set();
        const assignments = (c.assignments || [])
          .filter((a) => a && validIds.has(a.teacherId) && !seen.has(a.teacherId) && seen.add(a.teacherId))
          .map((a) => ({
            teacherId: a.teacherId,
            role: a.role || "",
            criteriaType: a.criteriaType === "homeroom" ? "homeroom" : "subject",
            required: a.required !== false
          }));
        const cleaned = {
          ...c,
          name: (c.name || "").trim() || "Lớp chưa đặt tên",
          criteria: {
            homeroom: cleanCriteriaList(c.criteria?.homeroom),
            subject: cleanCriteriaList(c.criteria?.subject)
          },
          assignments
        };
        delete cleaned.teachers; // bản ghép sẵn lúc chạy, không lưu vào config.js
        return cleaned;
      })
    }));

    updated.configVersion = Math.max(5, Number(updated.configVersion) || 0);
    updated.teacherDirectory = directory;
    updated.gradeLevels = cleanedGrades;
    delete updated.teachers; // danh sách giáo viên trùng lặp kiểu cũ
    const defaultCls = cleanedGrades[0]?.classes?.[0];
    if (defaultCls) updated.school.className = defaultCls.name;
    return updated;
  }

  function applyConfigToPages(nextConfig, options = {}) {
    const { notifyMessage = "" } = options;
    config = ensureGradeLevels(nextConfig);

    try {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
    } catch (err) {
      console.warn("Không thể lưu cấu hình vào localStorage:", err);
    }

    const teachers = getActiveTeachers();
    if (state.currentStep > teachers.length) {
      state.currentStep = Math.max(0, teachers.length);
    }

    renderHeaderAndCover();
    if (state.currentView === "survey") {
      renderStep();
    } else if (state.currentView === "stats") {
      renderStatsFilterOptions();
      renderStatsDashboard(latestStatsRows);
    }

    if (notifyMessage) showToast(notifyMessage);
  }

  // ---------------- ĐỒNG BỘ CẤU HÌNH LÊN GITHUB (qua Google Apps Script) ----------------
  const EDITOR_NAME_KEY = "ischool_survey_editor_name_v1";
  const EDITOR_PASSWORD_KEY = "ischool_survey_editor_password_v1"; // sessionStorage: mất khi đóng tab
  const EDITOR_TOKEN_KEY = "ischool_survey_editor_token_v1"; // mã phiên do máy chủ cấp sau khi nhập đúng mật khẩu

  function getWebhookUrl() {
    return (config.submission && config.submission.webhookUrl) || DEFAULT_CONFIG.submission?.webhookUrl || "";
  }

  function setSyncStatus(message, kind) {
    const el = $("syncStatus");
    if (!el) return;
    el.textContent = message || "";
    el.dataset.kind = kind || "";
    el.style.whiteSpace = "pre-line";
    el.hidden = !message;
  }

  // Tóm tắt các điểm cần người dùng biết sau khi máy chủ gộp thay đổi.
  function describeMergeNotes(notes) {
    const list = Array.isArray(notes) ? notes : [];
    const text = {
      conflict: (n) => `• Cùng sửa một mục: ${n.path} → đã giữ bản của bạn.`,
      "dropped-edit": (n) => `• ${n.path}: người khác đã xóa mục này trước đó nên thay đổi của bạn ở mục này không áp dụng.`,
      "deleted-edited": (n) => `• ${n.path}: bạn đã xóa, nhưng người khác vừa sửa mục này (đã xóa theo ý bạn).`,
      orphan: (n) => `• Đã bỏ phân công vì giáo viên đã bị người khác xóa: ${n.path}.`
    };
    const lines = list.slice(0, 6).map((n) => (text[n.kind] ? text[n.kind](n) : `• ${n.path}`));
    if (list.length > 6) lines.push(`• ...và ${list.length - 6} mục khác.`);
    return lines.join("\n");
  }

  function restoreSyncCredentials() {
    try {
      if ($("syncEditorName") && !$("syncEditorName").value) {
        $("syncEditorName").value = localStorage.getItem(EDITOR_NAME_KEY) || "";
      }
      if ($("syncPassword") && !$("syncPassword").value) {
        $("syncPassword").value = sessionStorage.getItem(EDITOR_PASSWORD_KEY) || "";
      }
    } catch (_) {}
  }

  async function scriptRequest(url, options, timeoutMs) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: ctrl.signal });
      const text = await res.text();
      try {
        return JSON.parse(text);
      } catch (_) {
        throw new Error("Google Apps Script trả về dữ liệu không hợp lệ. Hãy kiểm tra đã Deploy phiên bản mới của script chưa.");
      }
    } catch (err) {
      if (err && err.name === "AbortError") throw new Error("Hết thời gian chờ phản hồi từ Google Apps Script.");
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  function scriptGet(action) {
    const url = getWebhookUrl();
    if (!url) return Promise.reject(new Error("Chưa cấu hình Webhook URL."));
    const sep = url.includes("?") ? "&" : "?";
    return scriptRequest(`${url}${sep}action=${action}&t=${Date.now()}`, { method: "GET" }, 15000);
  }

  function scriptPost(payload) {
    const url = getWebhookUrl();
    if (!url) return Promise.reject(new Error("Chưa cấu hình Webhook URL."));
    return scriptRequest(
      url,
      { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) },
      120000
    );
  }

  const NO_MERGE_SUPPORT_MSG =
    "Google Apps Script chưa phải bản mới biết gộp thay đổi của nhiều người (nếu lưu sẽ có nguy cơ ghi đè dữ liệu người khác). Hãy dán lại google-apps-script.gs và Deploy phiên bản mới.";

  const NO_SYNC_SUPPORT_MSG =
    "Google Apps Script chưa phải bản mới hỗ trợ đồng bộ GitHub. Hãy dán lại google-apps-script.gs, thêm Script properties và Deploy phiên bản mới.";

  // Lấy cấu hình mới nhất trên GitHub (config.js). Nếu mới hơn bản đang có thì dùng bản đó.
  async function pullLatestConfig() {
    const data = await scriptGet("getConfig");
    if (!data || !data.ok || !data.config) {
      throw new Error((data && data.error) || NO_SYNC_SUPPORT_MSG);
    }
    const latest = ensureGradeLevels(data.config);
    latest.configRevision = Number(data.revision) || Number(latest.configRevision) || 0;
    if (latest.configRevision > (Number(config.configRevision) || 0)) {
      applyConfigToPages(latest);
      return true;
    }
    return false;
  }

  async function shortHash(text) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).slice(0, 6).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch (_) {
      let h = 5381;
      for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
      return (h >>> 0).toString(16).padStart(8, "0") + text.length.toString(16);
    }
  }

  function collectDataUrls(node, found) {
    if (typeof node === "string") {
      if (node.startsWith("data:image/")) found.add(node);
    } else if (Array.isArray(node)) {
      node.forEach((n) => collectDataUrls(n, found));
    } else if (node && typeof node === "object") {
      Object.values(node).forEach((n) => collectDataUrls(n, found));
    }
  }

  function replaceDataUrls(node, map) {
    if (typeof node === "string") return map.has(node) ? map.get(node) : node;
    if (Array.isArray(node)) return node.map((n) => replaceDataUrls(n, map));
    if (node && typeof node === "object") {
      const out = {};
      Object.keys(node).forEach((k) => {
        out[k] = replaceDataUrls(node[k], map);
      });
      return out;
    }
    return node;
  }

  // Tách ảnh base64 ra khỏi cấu hình: mỗi ảnh thành file images/gv-<mã>.jpg trên GitHub.
  // Ảnh đã đồng bộ thành công trong phiên này (dataUrl -> đường dẫn): lần lưu sau không gửi lại cho nhanh.
  let syncedPhotoPaths = new Map();

  async function extractPhotosForSync(cfg) {
    const found = new Set();
    collectDataUrls(cfg, found);
    const map = new Map();
    const photos = [];
    for (const dataUrl of found) {
      const m = /^data:image\/(jpeg|png|webp|gif);base64,/.exec(dataUrl);
      if (!m) throw new Error("Có ảnh định dạng không hỗ trợ. Chỉ nhận JPG, PNG, WEBP hoặc GIF.");
      const ext = m[1] === "jpeg" ? "jpg" : m[1];
      const path = `images/gv-${await shortHash(dataUrl)}.${ext}`;
      map.set(dataUrl, path);
      if (syncedPhotoPaths.get(dataUrl) !== path) photos.push({ path, dataUrl });
    }
    return { config: replaceDataUrls(cfg, map), photos, allPaths: map };
  }

  // Bản đã gộp từ máy chủ chỉ có đường dẫn ảnh (images/gv-xxx.jpg). Với ảnh vừa chọn trong phiên này,
  // đổi lại về base64 để hiển thị ngay mà chưa cần chờ GitHub Pages triển khai.
  function restorePhotoDataUrls(cfg, dataUrlToPath) {
    const pathToDataUrl = new Map();
    dataUrlToPath.forEach((path, dataUrl) => pathToDataUrl.set(path, dataUrl));
    return replaceDataUrls(cfg, pathToDataUrl);
  }

  let isSyncing = false;

  $("saveAdminBtn")?.addEventListener("click", async () => {
    if (isSyncing) return;

    if (!$("syncEditorName") || !$("syncPassword")) {
      showToast("Vui lòng chỉnh sửa và đồng bộ tại trang admin.html.");
      return;
    }
    const editor = $("syncEditorName").value.trim();
    const password = $("syncPassword").value;
    if (!getWebhookUrl()) {
      showToast("Chưa cấu hình Webhook URL (tab Thông tin chung).");
      return;
    }
    if (!editor) {
      showToast("Vui lòng nhập tên người chỉnh sửa.");
      $("syncEditorName").focus();
      return;
    }
    if (!password) {
      showToast("Vui lòng nhập mật khẩu quản trị.");
      $("syncPassword").focus();
      return;
    }
    try {
      localStorage.setItem(EDITOR_NAME_KEY, editor);
      sessionStorage.setItem(EDITOR_PASSWORD_KEY, password);
    } catch (_) {}

    const updated = buildUpdatedConfigFromModal();
    const activeGrade = updated.gradeLevels.find((g) => g.id === state.adminGradeId) || updated.gradeLevels[0];
    const activeClass = activeGrade?.classes?.find((c) => c.id === state.adminClassId) || activeGrade?.classes?.[0];
    if (activeGrade && activeClass) {
      state.selectedGradeId = activeGrade.id;
      state.selectedClassId = activeClass.id;
      saveSelectedClass();
    }

    const localCopy = structuredClone(updated); // giữ ảnh base64 để hiển thị ngay, chưa cần chờ GitHub Pages
    let prepared;
    try {
      prepared = await extractPhotosForSync(updated);
    } catch (err) {
      showToast(err.message || "Không xử lý được ảnh.");
      return;
    }

    const btn = $("saveAdminBtn");
    const oldLabel = btn.textContent;
    const basePromise = state.adminBasePromise;
    const baseRevision = state.adminBaseRevision;
    if (!basePromise) {
      showToast("Chưa có bản gốc để so sánh. Hãy đóng rồi mở lại cửa sổ chỉnh sửa.");
      return;
    }
    const modalBody = document.querySelector("#adminModal .modal-body");
    isSyncing = true;
    btn.disabled = true;
    btn.textContent = "Đang đồng bộ lên GitHub...";
    // Khóa form trong lúc lưu: sau khi lưu form được làm mới theo bản đã gộp nên không để gõ dở bị mất.
    if (modalBody) modalBody.inert = true;
    setSyncStatus("Đang gửi dữ liệu lên GitHub, vui lòng đợi (có thể mất 10-30 giây, đừng đóng trang)...", "pending");

    // Gửi cả "bản gốc" (base) lẫn bản đã sửa: máy chủ chỉ áp dụng phần người dùng đã sửa lên bản mới nhất.
    const send = (base) =>
      scriptPost({
        action: "saveConfig",
        password,
        authToken: sessionStorage.getItem(EDITOR_TOKEN_KEY) || "",
        editor,
        baseRevision,
        base,
        config: prepared.config,
        photos: prepared.photos
      });

    try {
      const base = await basePromise;

      // Kiểm tra script đã là bản mới trước khi gửi (bản cũ không biết gộp và có thể ghi nhầm dữ liệu)
      const pre = await scriptGet("getConfig");
      if (!pre || !pre.ok || !pre.config) throw new Error((pre && pre.error) || NO_SYNC_SUPPORT_MSG);
      if (pre.mergeSupported !== true) throw new Error(NO_MERGE_SUPPORT_MSG);

      let res;
      try {
        res = await send(base);
      } catch (netErr) {
        // Không đọc được phản hồi: kiểm tra xem GitHub đã nhận chưa
        await new Promise((r) => setTimeout(r, 4000));
        const check = await scriptGet("getConfig");
        if (check && check.ok && check.config && Number(check.revision) > baseRevision && check.config.configUpdatedBy === editor) {
          res = { ok: true, revision: check.revision, config: check.config, remoteChanged: true, notes: [] };
        } else {
          throw netErr;
        }
      }

      if (!res || !res.ok) {
        if (res && (res.code === "auth" || res.code === "locked")) {
          sessionStorage.removeItem(EDITOR_PASSWORD_KEY);
          sessionStorage.removeItem(EDITOR_TOKEN_KEY);
          $("syncPassword").value = "";
          $("syncPassword").focus();
        }
        setSyncStatus((res && res.error) || "Không lưu được. Vui lòng thử lại.", "error");
        return;
      }

      if (res.authToken) sessionStorage.setItem(EDITOR_TOKEN_KEY, String(res.authToken));

      // Dùng BẢN ĐÃ GỘP do máy chủ trả về (gồm cả thay đổi của người lưu trước), giữ ảnh vừa chọn dạng base64 để hiện ngay.
      const mergedLocal = res.config ? restorePhotoDataUrls(res.config, prepared.allPaths) : localCopy;
      mergedLocal.configRevision = Number(res.revision) || Number(mergedLocal.configRevision) || Date.now();
      mergedLocal.configUpdatedBy = mergedLocal.configUpdatedBy || editor;
      mergedLocal.configUpdatedAt = mergedLocal.configUpdatedAt || new Date().toISOString();

      const hhmm = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      const who = res.remoteUpdatedBy || "người khác";
      const notesText = describeMergeNotes(res.notes);
      let message;
      if (res.unchanged && !res.remoteChanged) {
        message = `Lúc ${hhmm}: không có thay đổi nào so với bản trên GitHub. Bạn có thể tiếp tục chỉnh sửa.`;
      } else if (res.unchanged) {
        message = `Lúc ${hhmm}: bạn chưa sửa gì mới; đã tải về bản mới nhất do ${who} lưu.`;
      } else if (res.remoteChanged) {
        message =
          `Đã lưu lúc ${hhmm}. Trong lúc bạn chỉnh sửa, ${who} đã lưu thay đổi khác. Hệ thống đã GỘP cả hai: ` +
          `chỉ phần bạn sửa được áp dụng, thay đổi của ${who} được giữ nguyên và đã hiện trên form.`;
      } else {
        message = `Đã lưu & đồng bộ lúc ${hhmm}. Bạn có thể tiếp tục chỉnh sửa (phụ huynh thấy thay đổi sau khoảng 1-2 phút).`;
      }
      if (notesText) message += "\n" + notesText;

      applyConfigToPages(mergedLocal, {
        notifyMessage: res.unchanged
          ? "Không có thay đổi nào của bạn để lưu."
          : res.remoteChanged
            ? "Đã lưu và gộp với thay đổi của người khác!"
            : "Đã đồng bộ lên GitHub! Các máy khác sẽ thấy thay đổi sau khoảng 1-2 phút."
      });
      syncedPhotoPaths = prepared.allPaths; // chỉ giữ ảnh còn được dùng, tránh nhầm khi chọn lại ảnh đã bị xóa

      // Có thay đổi của người khác được gộp vào -> nạp lại form theo bản đã gộp; nếu không chỉ cần ghi nhớ bản gốc mới.
      if (res.remoteChanged) fillAdminModal();
      else snapshotAdminBase();

      setSyncStatus(message, notesText ? "pending" : "success");
    } catch (err) {
      console.error("Lỗi đồng bộ GitHub:", err);
      setSyncStatus(
        "Không đồng bộ được: " + (err.message || err) + " Dữ liệu của bạn chưa mất; có thể bấm \"Tải config.js\" để lưu dự phòng.",
        "error"
      );
    } finally {
      isSyncing = false;
      btn.disabled = false;
      btn.textContent = oldLabel;
      if (modalBody) modalBody.inert = false;
    }
  });

  $("exportConfigJsBtn")?.addEventListener("click", () => {
    const updated = buildUpdatedConfigFromModal();
    const content = `window.SURVEY_CONFIG = ${JSON.stringify(updated, null, 2)};\n`;
    downloadTextFile("config.js", content, "application/javascript");
    showToast("Đã tải xuống file config.js mới!");
  });

  $("resetDefaultConfigBtn")?.addEventListener("click", async () => {
    if (!window.confirm("Bỏ các chỉnh sửa chưa lưu và tải lại bản mới nhất từ GitHub?")) return;
    setSyncStatus("Đang tải bản mới nhất từ GitHub...", "pending");
    try {
      await pullLatestConfig();
      fillAdminModal();
      setSyncStatus("", "");
      showToast("Đã tải lại bản mới nhất từ GitHub.");
    } catch (err) {
      setSyncStatus("Không tải được bản mới nhất: " + (err.message || err), "error");
    }
  });

  $("exportResponsesBtn")?.addEventListener("click", () => {
    const raw = localStorage.getItem(STORAGE_KEYS.RESPONSES) || "[]";
    downloadTextFile("phan-hoi-phu-huynh.json", raw, "application/json");
  });

  $("clearResponsesBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.RESPONSES);
    renderLocalResponses();
    showToast("Đã xóa các phản hồi cục bộ.");
  });

  // Modal Tabs
  document.querySelectorAll(".modal-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".modal-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      $(`tab-${tab.dataset.tab}`)?.classList.add("active");
      if (tab.dataset.tab === "teachers" || tab.dataset.tab === "classes") renderAdminTeacherList();
    });
  });

  // Cross-tab sync when admin.html updates config
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEYS.CONFIG || !event.newValue) return;
    try {
      const parsed = ensureGradeLevels(JSON.parse(event.newValue));
      config = parsed;
      renderHeaderAndCover();
      if (state.currentView === "survey") renderStep();
      showToast("Đã đồng bộ danh sách Khối, Lớp & Giáo viên mới.");
    } catch (err) {
      console.warn("Lỗi đồng bộ cấu hình từ storage:", err);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      const latest = ensureGradeLevels(loadConfig());
      if (JSON.stringify(latest) !== JSON.stringify(config)) {
        config = latest;
        renderHeaderAndCover();
        if (state.currentView === "survey") renderStep();
      }
    }
  });

  // ---------------- STATISTICS DASHBOARD ----------------
  let latestStatsRows = [];

  function renderStatsFilterOptions() {
    const gradeSel = $("statsGradeFilter");
    const classSel = $("statsClassFilter");
    if (!gradeSel || !classSel) return;

    const grades = config.gradeLevels || [];
    gradeSel.innerHTML =
      `<option value="all">Tất cả các Khối</option>` +
      grades.map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.name)}</option>`).join("");
    gradeSel.value = state.statsGradeFilter;

    let classes = [];
    if (state.statsGradeFilter === "all") {
      grades.forEach((g) => (g.classes || []).forEach((c) => classes.push({ ...c, gradeName: g.name })));
    } else {
      const g = grades.find((item) => item.id === state.statsGradeFilter);
      if (g) (g.classes || []).forEach((c) => classes.push({ ...c, gradeName: g.name }));
    }

    classSel.innerHTML =
      `<option value="all">Tất cả các Lớp</option>` +
      classes.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${escapeHtml(c.gradeName)})</option>`).join("");

    if (!classes.some((c) => c.id === state.statsClassFilter)) {
      state.statsClassFilter = "all";
    }
    classSel.value = state.statsClassFilter;
  }

  $("statsGradeFilter")?.addEventListener("change", (e) => {
    state.statsGradeFilter = e.target.value;
    state.statsClassFilter = "all";
    renderStatsFilterOptions();
    renderStatsDashboard(latestStatsRows);
  });

  $("statsClassFilter")?.addEventListener("change", (e) => {
    state.statsClassFilter = e.target.value;
    renderStatsDashboard(latestStatsRows);
  });

  function normalizeLocalResponses() {
    let local = [];
    try {
      local = JSON.parse(localStorage.getItem(STORAGE_KEYS.RESPONSES) || "[]");
    } catch (_) {}
    return local.map((r) => {
      const scores = {};
      (r.teachers || []).forEach((t) => {
        scores[t.name] = Number(t.averageScore) || 0;
      });
      return {
        submittedAt: r.submittedAt ? new Date(r.submittedAt).toLocaleString("vi-VN") : "",
        gradeLevel: r.gradeLevel || "",
        className: r.className || config.school.className,
        term: r.term || config.school.term,
        scores,
        feedback: r.feedback || ""
      };
    });
  }

  async function loadAndRenderStats() {
    if ($("statsSourceBadge")) $("statsSourceBadge").textContent = "Đang tải dữ liệu...";
    const webhookUrl = (config.submission && config.submission.webhookUrl) || DEFAULT_CONFIG.submission?.webhookUrl;

    let rows = [];
    let sourceLabel = "Dữ liệu cục bộ trên trình duyệt";

    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, { method: "GET" });
        const text = await res.text();
        const json = JSON.parse(text);
        if (json && Array.isArray(json.rows)) {
          rows = json.rows;
          sourceLabel = "Dữ liệu trực tiếp từ Google Sheets";
        }
      } catch (err) {
        console.warn("Không đọc được từ Google Sheets GET, dùng dữ liệu cục bộ:", err);
      }
    }

    if (rows.length === 0 && sourceLabel !== "Dữ liệu trực tiếp từ Google Sheets") {
      rows = normalizeLocalResponses();
    }

    const criteriaResult = await loadCriteriaStats(webhookUrl);
    latestCriteriaItems = criteriaResult.items;
    criteriaNote = criteriaResult.note;
    criteriaFromSheet = !!criteriaResult.fromSheet;

    latestStatsRows = rows;
    if ($("statsSourceBadge")) $("statsSourceBadge").textContent = sourceLabel;
    renderStatsFilterOptions();
    renderStatsDashboard(rows);
  }

  function getFilteredStatsContext(rows) {
    const grades = config.gradeLevels || [];
    let allowedClassNames = null;
    let targetTeachers = [];
    let scopeLabel = "Toàn trường";

    if (state.statsClassFilter !== "all") {
      for (const g of grades) {
        const cls = (g.classes || []).find((c) => c.id === state.statsClassFilter);
        if (cls) {
          allowedClassNames = new Set([cls.name.trim().toLowerCase()]);
          targetTeachers = cls.teachers || [];
          scopeLabel = `${g.name} • ${cls.name}`;
          break;
        }
      }
    } else if (state.statsGradeFilter !== "all") {
      const g = grades.find((item) => item.id === state.statsGradeFilter);
      if (g) {
        allowedClassNames = new Set((g.classes || []).map((c) => c.name.trim().toLowerCase()));
        const seen = new Set();
        (g.classes || []).forEach((c) =>
          (c.teachers || []).forEach((t) => {
            if (!seen.has(t.name)) {
              seen.add(t.name);
              targetTeachers.push(t);
            }
          })
        );
        scopeLabel = `Khối ${g.name}`;
      }
    } else {
      const seen = new Set();
      grades.forEach((g) =>
        (g.classes || []).forEach((c) =>
          (c.teachers || []).forEach((t) => {
            if (!seen.has(t.name)) {
              seen.add(t.name);
              targetTeachers.push(t);
            }
          })
        )
      );
    }

    const filteredRows = allowedClassNames
      ? rows.filter((r) => allowedClassNames.has(String(r.className || "").trim().toLowerCase()))
      : rows;

    return { filteredRows, targetTeachers, scopeLabel };
  }

  function renderStatsDashboard(rows) {
    if (!$("statsKpiGrid")) return;
    const { filteredRows, targetTeachers, scopeLabel } = getFilteredStatsContext(rows);
    renderCriteriaStats(targetTeachers);
    const totalSubmissions = filteredRows.length;

    const teacherStats = buildTeacherSummary(filteredRows, targetTeachers);

    const validTeachers = teacherStats.filter((s) => s.count > 0);
    const overallAvg =
      validTeachers.length > 0
        ? (validTeachers.reduce((s, item) => s + item.avg, 0) / validTeachers.length).toFixed(2)
        : "0.00";

    const topTeacher =
      validTeachers.length > 0
        ? validTeachers.reduce((best, cur) => (cur.avg > best.avg ? cur : best), validTeachers[0])
        : null;

    const feedbacks = filteredRows
      .filter((r) => r.feedback && String(r.feedback).trim() !== "")
      .map((r) => ({
        time: r.submittedAt || "",
        className: r.className || "",
        text: String(r.feedback).trim()
      }));

    $("statsKpiGrid").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Tổng số phiếu đã thu</div>
        <div class="kpi-value accent">${totalSubmissions}</div>
        <div class="kpi-sub">${escapeHtml(scopeLabel)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Điểm hài lòng trung bình</div>
        <div class="kpi-value">${overallAvg} / 10</div>
        <div class="kpi-sub">Tính trên ${targetTeachers.length} giáo viên</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Giáo viên điểm cao nhất</div>
        <div class="kpi-value" style="font-size:18px;padding-top:4px;">${topTeacher ? escapeHtml(topTeacher.teacher.name) : "—"}</div>
        <div class="kpi-sub">${topTeacher ? `${topTeacher.avg.toFixed(2)} / 10 đ` : "Chưa có dữ liệu"}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Ý kiến góp ý</div>
        <div class="kpi-value">${feedbacks.length}</div>
        <div class="kpi-sub">Phản hồi chi tiết từ phụ huynh</div>
      </div>
    `;

    renderTeacherSummaryTable(teacherStats);
    renderSatisfactionMatrix(filteredRows, scopeLabel);

    $("statsFeedbackCount").textContent = `${feedbacks.length} góp ý`;
    if (feedbacks.length === 0) {
      $("statsFeedbackList").innerHTML = `<p class="muted-text" style="margin:0;">Chưa có góp ý nào được ghi nhận.</p>`;
    } else {
      $("statsFeedbackList").innerHTML = feedbacks
        .map(
          (fb) => `
          <div class="stat-feedback-item">
            <div class="stat-feedback-meta">${escapeHtml(fb.time)} ${fb.className ? `• ${escapeHtml(fb.className)}` : ""}</div>
            <div>${escapeHtml(fb.text)}</div>
          </div>
        `
        )
        .join("");
    }
  }

  // ---------------- ĐIỂM TRUNG BÌNH THEO GIÁO VIÊN (GỘP CÁC LỚP) ----------------
  // Một giáo viên có thể dạy nhiều lớp nên có nhiều phiếu. Điểm chung = trung bình có trọng số theo số phiếu của từng lớp.
  function buildTeacherSummary(filteredRows, targetTeachers) {
    const allowed = getStatsScopeClassNames();
    const records = new Map(); // key: tên giáo viên -> Map(lớp -> {count, sum})

    // Gộp các cách viết khác nhau (thừa dấu cách, hoa/thường) của cùng một giáo viên về tên trong danh bạ.
    const canonicalByNorm = new Map();
    (config.teacherDirectory || []).forEach((t) => {
      const k = normalizeTeacherName(t.name);
      if (k && !canonicalByNorm.has(k)) canonicalByNorm.set(k, t.name);
    });

    function add(teacherName, className, count, sum) {
      if (teacherName) teacherName = canonicalByNorm.get(normalizeTeacherName(teacherName)) || teacherName;
      if (!teacherName || !count) return;
      if (!records.has(teacherName)) records.set(teacherName, new Map());
      const byClass = records.get(teacherName);
      const cur = byClass.get(className) || { count: 0, sum: 0 };
      cur.count += count;
      cur.sum += sum;
      byClass.set(className, cur);
    }

    if (criteriaFromSheet) {
      // Chính xác nhất: tính từ điểm từng tiêu chí trong sheet ChiTiet
      const perClassTeacher = new Map();
      latestCriteriaItems.forEach((it) => {
        const cName = String(it.className || "").trim();
        if (allowed && !allowed.has(cName.toLowerCase())) return;
        const key = `${cName}||${it.teacher}`;
        const cur = perClassTeacher.get(key) || { className: cName, teacher: it.teacher, forms: 0, sum: 0, total: 0 };
        cur.forms = Math.max(cur.forms, Number(it.total) || 0);
        cur.sum += Number(it.sum) || 0;
        cur.total += Number(it.total) || 0;
        perClassTeacher.set(key, cur);
      });
      perClassTeacher.forEach((v) => {
        if (v.total > 0) add(v.teacher, v.className, v.forms, (v.sum / v.total) * v.forms);
      });
    } else {
      // Dự phòng: dùng điểm trung bình mỗi phiếu ở sheet TongHop
      filteredRows.forEach((r) => {
        const cName = String(r.className || "").trim();
        Object.entries(r.scores || {}).forEach(([name, val]) => {
          if (typeof val === "number" && !Number.isNaN(val)) add(name, cName, 1, val);
        });
      });
    }

    // Danh sách giáo viên theo cấu hình (gộp trùng tên), kèm các lớp đảm nhiệm
    const teacherMap = new Map();
    const grades = config.gradeLevels || [];
    const scopedClassNames = allowed;
    grades.forEach((g) =>
      (g.classes || []).forEach((c) => {
        if (scopedClassNames && !scopedClassNames.has(String(c.name).trim().toLowerCase())) return;
        (c.teachers || []).forEach((t) => {
          if (!teacherMap.has(t.name)) teacherMap.set(t.name, { teacher: t, roles: new Set(), configClasses: [] });
          const entry = teacherMap.get(t.name);
          entry.roles.add(t.role);
          entry.configClasses.push(c.name);
          if (!entry.teacher.avatar && t.avatar) entry.teacher = t;
        });
      })
    );
    // Giáo viên có dữ liệu nhưng không còn trong cấu hình
    records.forEach((_, name) => {
      if (!teacherMap.has(name)) {
        teacherMap.set(name, { teacher: { name, role: "", avatar: "" }, roles: new Set(), configClasses: [] });
      }
    });

    const result = [];
    teacherMap.forEach((entry, name) => {
      const byClass = records.get(name) || new Map();
      const classes = [];
      let totalCount = 0;
      let totalSum = 0;
      byClass.forEach((v, className) => {
        classes.push({ className, count: v.count, avg: v.sum / v.count });
        totalCount += v.count;
        totalSum += v.sum;
      });
      classes.sort((x, y) => String(x.className).localeCompare(String(y.className), "vi", { numeric: true }));
      result.push({
        teacher: entry.teacher,
        roles: [...entry.roles].filter(Boolean),
        classes,
        count: totalCount,
        avg: totalCount > 0 ? totalSum / totalCount : 0
      });
    });
    return result;
  }

  function renderTeacherSummaryTable(stats) {
    const box = $("statsTeacherBars");
    if (!box) return;

    const sorted = [...stats].sort((x, y) => {
      if (state.statsSort === "name") return String(x.teacher.name).localeCompare(String(y.teacher.name), "vi");
      if ((x.count > 0) !== (y.count > 0)) return x.count > 0 ? -1 : 1;
      return y.avg - x.avg || String(x.teacher.name).localeCompare(String(y.teacher.name), "vi");
    });

    if (sorted.length === 0) {
      box.innerHTML = `<p class="muted-text" style="margin:0;">Chưa có giáo viên nào trong phạm vi đã chọn.</p>`;
      return;
    }

    const colorFor = (avg) => (avg < 7 ? "#e11d48" : avg < 8.5 ? "#d97706" : avg < 9.2 ? "#0d9488" : "#059669");

    const rows = sorted
      .map((s, i) => {
        const hasData = s.count > 0;
        const pct = Math.min(100, Math.max(0, (s.avg / 10) * 100));
        const classChips = hasData
          ? s.classes
              .map(
                (c) =>
                  `<div class="ts-class"><span class="ts-class-name">${escapeHtml(c.className || "Chưa rõ lớp")}</span><span class="ts-class-score">${c.avg.toFixed(2)} đ</span><span class="ts-class-count">${c.count} phiếu</span></div>`
              )
              .join("")
          : `<span class="muted-text">Chưa có phiếu đánh giá</span>`;
        return `
          <tr>
            <td class="ts-rank">${hasData ? (state.statsSort === "name" ? i + 1 : i + 1) : "—"}</td>
            <td class="ts-teacher">
              <div class="ts-teacher-box">
                <div class="stat-teacher-avatar">${renderTeacherAvatarImg(s.teacher)}</div>
                <div style="min-width:0;">
                  <div class="stat-teacher-name">${escapeHtml(s.teacher.name)}</div>
                  <div class="stat-teacher-role">${escapeHtml(s.roles.join(", "))}</div>
                </div>
              </div>
            </td>
            <td class="ts-classes">${classChips}</td>
            <td class="ts-total">${s.count}</td>
            <td class="ts-avg">
              ${
                hasData
                  ? `<div class="ts-avg-value" style="color:${colorFor(s.avg)}">${s.avg.toFixed(2)}<small> / 10</small></div>
                     <div class="stat-bar-track"><div class="stat-bar-fill" style="width:${pct}%;background:${colorFor(s.avg)};"></div></div>`
                  : "—"
              }
            </td>
          </tr>`;
      })
      .join("");

    box.innerHTML = `
      <div class="criteria-table-wrap">
        <table class="teacher-summary-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Giáo viên</th>
              <th>Điểm trung bình từng lớp</th>
              <th>Tổng phiếu</th>
              <th>Điểm trung bình chung</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  $("statsSortSelect")?.addEventListener("change", (e) => {
    state.statsSort = e.target.value;
    if (latestStatsRows) renderStatsDashboard(latestStatsRows);
  });

  // ---------------- THỐNG KÊ CHI TIẾT TỪNG TIÊU CHÍ ----------------
  let latestCriteriaItems = [];
  let criteriaNote = "";
  let criteriaFromSheet = false;
  let criteriaScopeTeachers = [];

  function aggregateLocalCriteria() {
    let local = [];
    try {
      local = JSON.parse(localStorage.getItem(STORAGE_KEYS.RESPONSES) || "[]");
    } catch (_) {}
    const map = new Map();
    local.forEach((r) => {
      (r.teachers || []).forEach((t) => {
        (t.scores || []).forEach((s, idx) => {
          const className = r.className || "";
          const key = `${className}||${t.name}||${s.criterion}`;
          if (!map.has(key)) {
            map.set(key, {
              className,
              role: t.role || "",
              teacher: t.name || "",
              order: idx + 1,
              criterion: s.criterion || "",
              total: 0,
              sum: 0,
              dist: {}
            });
          }
          const entry = map.get(key);
          const score = Number(s.score);
          if (Number.isNaN(score)) return;
          entry.total += 1;
          entry.sum += score;
          entry.dist[score] = (entry.dist[score] || 0) + 1;
        });
      });
    });
    return [...map.values()];
  }

  async function loadCriteriaStats(webhookUrl) {
    if (webhookUrl) {
      try {
        const sep = webhookUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${webhookUrl}${sep}action=criteria`, { method: "GET" });
        const json = JSON.parse(await res.text());
        if (json && Array.isArray(json.items)) {
          return { items: json.items, fromSheet: true, note: "Dữ liệu trực tiếp từ Google Sheets (sheet ChiTiet)." };
        }
        return {
          items: aggregateLocalCriteria(),
          fromSheet: false,
          note: "Trang đã kết nối được Google Sheets, nhưng Google Apps Script đang chạy là bản cũ (chưa có phần thống kê từng tiêu chí). Cần dán lại file google-apps-script.gs và triển khai phiên bản mới (Deploy > Manage deployments > Edit > New version). Trong lúc chờ, mục này chỉ hiển thị dữ liệu thử lưu trên trình duyệt này."
        };
      } catch (err) {
        console.warn("Không đọc được thống kê tiêu chí từ Google Sheets:", err);
        return {
          items: aggregateLocalCriteria(),
          fromSheet: false,
          note: "Không kết nối được Google Sheets (có thể máy đang mất mạng hoặc mở trang ngoài mạng). Mục này chỉ hiển thị dữ liệu thử lưu trên trình duyệt này."
        };
      }
    }
    return { items: aggregateLocalCriteria(), fromSheet: false, note: "Dữ liệu cục bộ trên trình duyệt này." };
  }

  function getStatsScopeClassNames() {
    const grades = config.gradeLevels || [];
    if (state.statsClassFilter !== "all") {
      for (const g of grades) {
        const cls = (g.classes || []).find((c) => c.id === state.statsClassFilter);
        if (cls) return new Set([cls.name.trim().toLowerCase()]);
      }
    } else if (state.statsGradeFilter !== "all") {
      const g = grades.find((item) => item.id === state.statsGradeFilter);
      if (g) return new Set((g.classes || []).map((c) => c.name.trim().toLowerCase()));
    }
    return null;
  }

  function criterionAverage(item) {
    if (!item.total) return null;
    if (typeof item.sum === "number") return item.sum / item.total;
    let sum = 0;
    Object.entries(item.dist || {}).forEach(([score, count]) => {
      sum += Number(score) * Number(count);
    });
    return sum / item.total;
  }

  function getFilteredCriteriaItems() {
    const allowed = getStatsScopeClassNames();
    const teacherFilter = state.statsTeacherFilter;
    const items = latestCriteriaItems.filter((it) => {
      if (allowed && !allowed.has(String(it.className || "").trim().toLowerCase())) return false;
      if (teacherFilter !== "all" && it.teacher !== teacherFilter) return false;
      return true;
    });

    // Sắp xếp theo thứ tự Khối -> Lớp -> Giáo viên -> Số thứ tự tiêu chí
    const classOrder = new Map();
    const teacherOrder = new Map();
    let ci = 0;
    (config.gradeLevels || []).forEach((g) =>
      (g.classes || []).forEach((c) => {
        classOrder.set(String(c.name).trim().toLowerCase(), ci++);
        (c.teachers || []).forEach((t, ti) => teacherOrder.set(`${String(c.name).trim().toLowerCase()}||${t.name}`, ti));
      })
    );
    const cKey = (it) => String(it.className || "").trim().toLowerCase();
    return items.sort((x, y) => {
      const cx = classOrder.has(cKey(x)) ? classOrder.get(cKey(x)) : 999;
      const cy = classOrder.has(cKey(y)) ? classOrder.get(cKey(y)) : 999;
      if (cx !== cy) return cx - cy;
      const tx = teacherOrder.has(`${cKey(x)}||${x.teacher}`) ? teacherOrder.get(`${cKey(x)}||${x.teacher}`) : 999;
      const ty = teacherOrder.has(`${cKey(y)}||${y.teacher}`) ? teacherOrder.get(`${cKey(y)}||${y.teacher}`) : 999;
      if (tx !== ty) return tx - ty;
      if (x.teacher !== y.teacher) return String(x.teacher).localeCompare(String(y.teacher), "vi");
      return (Number(x.order) || 0) - (Number(y.order) || 0);
    });
  }

  function renderCriteriaStats(targetTeachers) {
    const body = $("criteriaStatsBody");
    if (!body) return;
    if (Array.isArray(targetTeachers)) criteriaScopeTeachers = targetTeachers;

    const sel = $("statsTeacherFilter");
    const names = [];
    criteriaScopeTeachers.forEach((t) => {
      if (t.name && !names.includes(t.name)) names.push(t.name);
    });
    if (state.statsTeacherFilter !== "all" && !names.includes(state.statsTeacherFilter)) {
      state.statsTeacherFilter = "all";
    }
    if (sel) {
      sel.innerHTML =
        `<option value="all">Tất cả giáo viên</option>` +
        names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join("");
      sel.value = state.statsTeacherFilter;
    }

    if ($("criteriaStatsNote")) $("criteriaStatsNote").textContent = criteriaNote;

    const scale = config.ratingScale || [];
    if ($("criteriaStatsLegend")) {
      $("criteriaStatsLegend").innerHTML = scale
        .map(
          (o) =>
            `<span class="dist-legend-item"><i style="background:var(--c-${escapeHtml(o.color)})"></i>${escapeHtml(o.shortLabel)} ${escapeHtml(o.label)}</span>`
        )
        .join("");
    }

    const items = getFilteredCriteriaItems();
    if (items.length === 0) {
      body.innerHTML = `<p class="muted-text" style="margin:0;">Chưa có dữ liệu đánh giá từng tiêu chí cho phạm vi đã chọn.</p>`;
      return;
    }

    const groups = [];
    const index = new Map();
    items.forEach((it) => {
      const key = `${it.className}||${it.teacher}`;
      if (!index.has(key)) {
        const group = { className: it.className, teacher: it.teacher, role: it.role, items: [] };
        index.set(key, group);
        groups.push(group);
      }
      index.get(key).items.push(it);
    });

    body.innerHTML = groups
      .map((g) => {
        const avgs = g.items.map(criterionAverage).filter((v) => v !== null);
        const groupAvg = avgs.length ? (avgs.reduce((s, v) => s + v, 0) / avgs.length).toFixed(2) : "—";
        const submissions = g.items.reduce((m, it) => Math.max(m, Number(it.total) || 0), 0);

        const rows = g.items
          .map((it, i) => {
            const total = Number(it.total) || 0;
            const avg = criterionAverage(it);
            const dist = it.dist || {};
            const segs = scale
              .map((o) => {
                const n = Number(dist[o.value]) || 0;
                if (!n || !total) return "";
                const pct = (n / total) * 100;
                return `<span class="dist-seg" style="width:${pct}%;background:var(--c-${escapeHtml(o.color)})" title="${escapeHtml(o.label)}: ${n} lượt (${pct.toFixed(0)}%)"></span>`;
              })
              .join("");
            const nums = scale
              .map((o) => {
                const n = Number(dist[o.value]) || 0;
                const pct = total ? Math.round((n / total) * 100) : 0;
                return `<span class="dist-num"><i style="background:var(--c-${escapeHtml(o.color)})"></i>${escapeHtml(o.shortLabel)}: <b>${n}</b> <em>(${pct}%)</em></span>`;
              })
              .join("");
            return `
              <tr>
                <td class="ct-num">${i + 1}</td>
                <td class="ct-text">${escapeHtml(it.criterion)}</td>
                <td class="ct-count">${total}</td>
                <td class="ct-avg">${avg === null ? "—" : avg.toFixed(2)}</td>
                <td class="ct-dist">
                  <div class="dist-bar">${segs || '<span class="dist-empty">Chưa có dữ liệu</span>'}</div>
                  <div class="dist-nums">${nums}</div>
                </td>
              </tr>`;
          })
          .join("");

        return `
          <div class="criteria-group">
            <div class="criteria-group-head">
              <div>
                <span class="teacher-role-tag">${escapeHtml(g.className || "Chưa rõ lớp")}</span>
                <h3 class="criteria-group-name">${escapeHtml(g.teacher)} <small>${escapeHtml(g.role || "")}</small></h3>
              </div>
              <div class="criteria-group-score">${groupAvg} / 10<small>${submissions} lượt đánh giá</small></div>
            </div>
            <div class="criteria-table-wrap">
              <table class="criteria-table">
                <thead>
                  <tr><th>#</th><th>Nội dung tiêu chí</th><th>Lượt</th><th>TB</th><th>Phân bố mức điểm</th></tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          </div>`;
      })
      .join("");
  }

  function exportCriteriaCsv() {
    const items = getFilteredCriteriaItems();
    if (items.length === 0) {
      showToast("Chưa có dữ liệu tiêu chí để xuất CSV.");
      return;
    }
    const scale = config.ratingScale || [];
    const headers = [
      "Lớp",
      "Vai trò",
      "Giáo viên",
      "STT",
      "Nội dung tiêu chí",
      "Tổng lượt",
      "Điểm TB",
      ...scale.map((o) => `${o.shortLabel} (${o.label})`)
    ];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.map(escapeCsv).join(",")];
    items.forEach((it) => {
      const avg = criterionAverage(it);
      const row = [
        it.className || "",
        it.role || "",
        it.teacher || "",
        it.order || "",
        it.criterion || "",
        it.total || 0,
        avg === null ? "" : avg.toFixed(2),
        ...scale.map((o) => Number((it.dist || {})[o.value]) || 0)
      ];
      lines.push(row.map(escapeCsv).join(","));
    });
    downloadTextFile(
      `thong-ke-tieu-chi-${new Date().toISOString().slice(0, 10)}.csv`,
      "\uFEFF" + lines.join("\r\n"),
      "text/csv;charset=utf-8;"
    );
  }

  $("statsTeacherFilter")?.addEventListener("change", (e) => {
    state.statsTeacherFilter = e.target.value;
    renderCriteriaStats();
  });
  $("exportCriteriaCsvBtn")?.addEventListener("click", exportCriteriaCsv);

  function exportStatsCsv() {
    const { filteredRows, targetTeachers } = getFilteredStatsContext(latestStatsRows);
    if (filteredRows.length === 0) {
      showToast("Chưa có dữ liệu để xuất CSV.");
      return;
    }
    const headers = ["Thời gian gửi", "Lớp", "Học kỳ", ...targetTeachers.map((t) => `${t.name} (TB)`), "Góp ý của phụ huynh"];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.map(escapeCsv).join(",")];
    filteredRows.forEach((r) => {
      const row = [
        r.submittedAt || "",
        r.className || "",
        r.term || "",
        ...targetTeachers.map((t) => (r.scores && typeof r.scores[t.name] === "number" ? r.scores[t.name] : "")),
        r.feedback || ""
      ];
      lines.push(row.map(escapeCsv).join(","));
    });
    downloadTextFile(
      `thong-ke-khao-sat-${new Date().toISOString().slice(0, 10)}.csv`,
      "\uFEFF" + lines.join("\r\n"),
      "text/csv;charset=utf-8;"
    );
  }

  $("openStatsBtn")?.addEventListener("click", () => {
    switchView("stats");
    loadAndRenderStats();
  });

  $("backFromStatsBtn")?.addEventListener("click", () => {
    if (document.body.dataset.page === "admin") {
      window.location.href = "index.html";
      return;
    }
    switchView(state.prevViewBeforeStats || "cover");
  });

  $("refreshStatsBtn")?.addEventListener("click", loadAndRenderStats);
  $("exportStatsCsvBtn")?.addEventListener("click", exportStatsCsv);

  // ---------------- BẢNG TỔNG HỢP KẾT QUẢ ĐỘ HÀI LÒNG (MA TRẬN GV × LỚP) ----------------
  function shortenClassName(name) {
    let s = String(name || "").trim();
    s = s.replace(/^lớp\s+/i, "").trim();
    const upper = s.toUpperCase();
    const sunshineMatch = upper.match(/^SUNSHINE\s+([\d.]+)$/);
    if (sunshineMatch) return `SS${sunshineMatch[1]}`;
    const nurseryMatch = upper.match(/^NURSERY\s+([\d.]+)$/);
    if (nurseryMatch) return `N${nurseryMatch[1]}`;
    const kindyMatch = upper.match(/^KINDY\s+([\d.]+)$/);
    if (kindyMatch) return `K${kindyMatch[1]}`;
    return upper || s;
  }

  function buildSatisfactionMatrix(filteredRows) {
    const allowed = getStatsScopeClassNames();
    const canonicalByNorm = new Map();
    (config.teacherDirectory || []).forEach((t) => {
      const k = normalizeTeacherName(t.name);
      if (k && !canonicalByNorm.has(k)) canonicalByNorm.set(k, t.name);
    });
    const canon = (name) => {
      const trimmed = String(name || "").trim();
      return canonicalByNorm.get(normalizeTeacherName(trimmed)) || trimmed;
    };

    // 1. Đếm số phiếu của từng lớp
    const classCounts = new Map(); // classKey -> count
    const classDisplayNames = new Map(); // classKey -> fullName
    filteredRows.forEach((r) => {
      const rawName = String(r.className || "").trim();
      const cKey = rawName.toLowerCase();
      if (!cKey) return;
      if (allowed && !allowed.has(cKey)) return;
      classCounts.set(cKey, (classCounts.get(cKey) || 0) + 1);
      if (!classDisplayNames.has(cKey)) classDisplayNames.set(cKey, rawName);
    });

    // 2. Tổng hợp điểm trung bình theo từng cặp (lớp, giáo viên)
    const scoresByKey = new Map(); // `${classKey}||${normTeacher}` -> { count, sum, teacherName, className }
    if (criteriaFromSheet) {
      const perClassTeacher = new Map();
      latestCriteriaItems.forEach((it) => {
        const rawClass = String(it.className || "").trim();
        const cKey = rawClass.toLowerCase();
        if (!cKey) return;
        if (allowed && !allowed.has(cKey)) return;
        const tName = canon(it.teacher);
        const tNorm = normalizeTeacherName(tName);
        if (!tNorm) return;
        const key = `${cKey}||${tNorm}`;
        const cur = perClassTeacher.get(key) || {
          classKey: cKey,
          className: rawClass,
          teacherName: tName,
          forms: 0,
          sum: 0,
          total: 0
        };
        cur.forms = Math.max(cur.forms, Number(it.total) || 0);
        cur.sum += Number(it.sum) || 0;
        cur.total += Number(it.total) || 0;
        perClassTeacher.set(key, cur);
        if (!classDisplayNames.has(cKey)) classDisplayNames.set(cKey, rawClass);
      });
      perClassTeacher.forEach((v, key) => {
        if (v.total > 0) {
          const avg = v.sum / v.total;
          scoresByKey.set(key, {
            avg,
            pct: Math.min(100, Math.max(0, avg * 10)),
            count: v.forms,
            teacherName: v.teacherName,
            className: v.className
          });
          classCounts.set(v.classKey, Math.max(classCounts.get(v.classKey) || 0, v.forms));
        }
      });
    } else {
      const agg = new Map();
      filteredRows.forEach((r) => {
        const rawClass = String(r.className || "").trim();
        const cKey = rawClass.toLowerCase();
        if (!cKey) return;
        if (allowed && !allowed.has(cKey)) return;
        Object.entries(r.scores || {}).forEach(([rawTeacher, val]) => {
          if (typeof val !== "number" || Number.isNaN(val)) return;
          const tName = canon(rawTeacher);
          const tNorm = normalizeTeacherName(tName);
          if (!tNorm) return;
          const key = `${cKey}||${tNorm}`;
          const cur = agg.get(key) || { count: 0, sum: 0, teacherName: tName, className: rawClass };
          cur.count += 1;
          cur.sum += val;
          agg.set(key, cur);
        });
      });
      agg.forEach((v, key) => {
        const avg = v.sum / v.count;
        scoresByKey.set(key, {
          avg,
          pct: Math.min(100, Math.max(0, avg * 10)),
          count: v.count,
          teacherName: v.teacherName,
          className: v.className
        });
      });
    }

    // 3. Danh sách cột lớp theo đúng thứ tự cấu hình (và bổ sung lớp lạ nếu có trong dữ liệu)
    const classes = [];
    const seenClassKeys = new Set();
    (config.gradeLevels || []).forEach((g) => {
      (g.classes || []).forEach((c) => {
        const cKey = String(c.name || "").trim().toLowerCase();
        if (!cKey || seenClassKeys.has(cKey)) return;
        if (allowed && !allowed.has(cKey)) return;
        seenClassKeys.add(cKey);
        const shortName = shortenClassName(c.name);
        const count = classCounts.get(cKey) || 0;
        classes.push({
          key: cKey,
          name: c.name,
          shortName,
          count,
          headerLabel: `${shortName}_${count}`,
          gradeName: g.name
        });
      });
    });
    classDisplayNames.forEach((rawName, cKey) => {
      if (seenClassKeys.has(cKey)) return;
      seenClassKeys.add(cKey);
      const shortName = shortenClassName(rawName);
      const count = classCounts.get(cKey) || 0;
      classes.push({
        key: cKey,
        name: rawName,
        shortName,
        count,
        headerLabel: `${shortName}_${count}`,
        gradeName: ""
      });
    });

    // 4. Gom thành 1 hàng duy nhất cho mỗi giáo viên (giữ thứ tự xuất hiện đầu tiên theo cấu hình lớp)
    const teacherMap = new Map(); // normTeacher -> entry
    const ensureTeacher = (tName, tNorm) => {
      if (!teacherMap.has(tNorm)) {
        teacherMap.set(tNorm, {
          teacherName: tName,
          classShorts: [],
          classNames: [],
          classKeys: new Set(),
          scoresByClass: new Map(), // classKey -> { pct, avg, count }
          weightedSum: 0,
          totalForms: 0
        });
      }
      return teacherMap.get(tNorm);
    };

    const addClassScoreToTeacher = (entry, cls, score) => {
      if (!entry.classKeys.has(cls.key)) {
        entry.classKeys.add(cls.key);
        entry.classShorts.push(cls.shortName);
        entry.classNames.push(cls.name);
      }
      if (score && !entry.scoresByClass.has(cls.key)) {
        entry.scoresByClass.set(cls.key, {
          pct: score.pct,
          avg: score.avg,
          count: score.count
        });
        entry.weightedSum += score.pct * score.count;
        entry.totalForms += score.count;
      }
    };

    classes.forEach((cls) => {
      let cfgClass = null;
      for (const g of config.gradeLevels || []) {
        const found = (g.classes || []).find((c) => String(c.name || "").trim().toLowerCase() === cls.key);
        if (found) {
          cfgClass = found;
          break;
        }
      }
      if (cfgClass) {
        (cfgClass.teachers || []).forEach((t) => {
          const tName = canon(t.name);
          const tNorm = normalizeTeacherName(tName);
          if (!tNorm) return;
          const entry = ensureTeacher(tName, tNorm);
          const score = scoresByKey.get(`${cls.key}||${tNorm}`) || null;
          addClassScoreToTeacher(entry, cls, score);
        });
      }
      // Thêm giáo viên có điểm trong lớp nhưng không còn trong cấu hình lớp
      scoresByKey.forEach((v, pairKey) => {
        if (!pairKey.startsWith(`${cls.key}||`)) return;
        const tNorm = pairKey.slice(cls.key.length + 2);
        const entry = ensureTeacher(v.teacherName, tNorm);
        addClassScoreToTeacher(entry, cls, v);
      });
    });

    const matrixRows = [...teacherMap.values()].map((entry) => {
      const overallPct = entry.totalForms > 0 ? entry.weightedSum / entry.totalForms : null;
      return {
        teacherName: entry.teacherName,
        classShort: entry.classShorts.join(", "),
        classNamesLabel: entry.classNames.join(", "),
        scoresByClass: entry.scoresByClass,
        overallPct,
        overallAvg: overallPct !== null ? overallPct / 10 : null,
        totalForms: entry.totalForms
      };
    });

    // 5. Tính dòng trung bình theo từng cột lớp và trung bình chung toàn bảng
    const ratedByClass = new Map();
    matrixRows.forEach((r) => {
      r.scoresByClass.forEach((sc, cKey) => {
        const cur = ratedByClass.get(cKey) || { sum: 0, count: 0 };
        cur.sum += sc.pct;
        cur.count += 1;
        ratedByClass.set(cKey, cur);
      });
    });
    classes.forEach((cls) => {
      const stats = ratedByClass.get(cls.key);
      cls.avgPct = stats && stats.count > 0 ? stats.sum / stats.count : null;
      cls.ratedTeachers = stats ? stats.count : 0;
    });
    const ratedTeachers = matrixRows.filter((r) => r.overallPct !== null);
    const overallAvgPct =
      ratedTeachers.length > 0
        ? ratedTeachers.reduce((s, r) => s + r.overallPct, 0) / ratedTeachers.length
        : null;

    return { classes, rows: matrixRows, overallAvgPct };
  }

  function renderSatisfactionMatrix(filteredRows, scopeLabel) {
    const body = $("satisfactionMatrixBody");
    if (!body) return;
    const { classes, rows, overallAvgPct } = buildSatisfactionMatrix(filteredRows);
    const noteEl = $("satisfactionMatrixNote");
    if (noteEl) {
      const ratedCount = rows.filter((r) => r.overallPct !== null).length;
      const overallText = overallAvgPct !== null ? ` • TB toàn bảng: ${overallAvgPct.toFixed(2)}%` : "";
      noteEl.textContent = `${scopeLabel || "Toàn trường"} • ${rows.length} giáo viên (${ratedCount} đã có điểm) • ${classes.length} lớp${overallText} • TB chung tính có trọng số theo số phiếu từng lớp`;
    }

    if (classes.length === 0 || rows.length === 0) {
      body.innerHTML = `<p class="muted-text" style="margin:0;">Chưa có dữ liệu lớp hoặc giáo viên trong phạm vi đã chọn.</p>`;
      return;
    }

    const classHeaderCells = classes
      .map((c) => `<th class="mx-class-col" title="${escapeHtml(c.name)} (${c.count} phiếu)">${escapeHtml(c.headerLabel)}</th>`)
      .join("");

    const bodyRows = rows
      .map((r, i) => {
        const dataCells = classes
          .map((c) => {
            const sc = r.scoresByClass.get(c.key);
            if (sc) {
              return `<td class="mx-cell mx-cell-value" title="${escapeHtml(r.teacherName)} • ${escapeHtml(c.name)}: ${sc.avg.toFixed(2)}/10 (${sc.count} phiếu)">${sc.pct.toFixed(2)}%</td>`;
            }
            return `<td class="mx-cell"></td>`;
          })
          .join("");
        const overallCell =
          r.overallPct !== null
            ? `<td class="mx-avg-col mx-avg-value" title="TB chung của ${escapeHtml(r.teacherName)} (${r.totalForms} phiếu): ${r.overallAvg.toFixed(2)}/10">${r.overallPct.toFixed(2)}%</td>`
            : `<td class="mx-avg-col">—</td>`;
        return `
          <tr>
            <td class="mx-stt">${i + 1}</td>
            <td class="mx-teacher">${escapeHtml(r.teacherName)}</td>
            <td class="mx-class-name" title="${escapeHtml(r.classNamesLabel)}">${escapeHtml(r.classShort)}</td>
            ${overallCell}
            ${dataCells}
          </tr>`;
      })
      .join("");

    const summaryCells = classes
      .map((c) => {
        if (c.avgPct !== null) {
          return `<td class="mx-cell mx-summary-cell" title="Trung bình lớp ${escapeHtml(c.name)} (${c.ratedTeachers} GV có điểm)">${c.avgPct.toFixed(2)}%</td>`;
        }
        return `<td class="mx-cell mx-summary-cell"></td>`;
      })
      .join("");

    const overallSummaryCell =
      overallAvgPct !== null
        ? `<td class="mx-avg-col mx-summary-overall" title="Trung bình chung toàn bảng">${overallAvgPct.toFixed(2)}%</td>`
        : `<td class="mx-avg-col mx-summary-overall" title="Trung bình chung toàn bảng">—</td>`;

    body.innerHTML = `
      <div class="matrix-table-wrap">
        <table class="satisfaction-matrix-table">
          <thead>
            <tr>
              <th class="mx-top-empty mx-sticky-group" colspan="4"></th>
              <th class="mx-top-title" colspan="${classes.length}">BẢNG TỔNG HỢP KẾT QUẢ ĐỘ HÀI LÒNG</th>
            </tr>
            <tr>
              <th class="mx-stt mx-head-cell">STT</th>
              <th class="mx-teacher mx-head-cell">Giáo viên</th>
              <th class="mx-class-name mx-head-cell">Lớp</th>
              <th class="mx-avg-col mx-head-cell">TB chung</th>
              ${classHeaderCells}
            </tr>
          </thead>
          <tbody>${bodyRows}</tbody>
          <tfoot>
            <tr>
              <td class="mx-summary-label mx-sticky-group" colspan="2">Trung bình</td>
              <td class="mx-summary-blank"></td>
              ${overallSummaryCell}
              ${summaryCells}
            </tr>
          </tfoot>
        </table>
      </div>`;
  }

  function makeSafeSlug(text) {
    return String(text || "toan-truong")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function exportSatisfactionMatrixExcel() {
    const { filteredRows, scopeLabel } = getFilteredStatsContext(latestStatsRows);
    const { classes, rows, overallAvgPct } = buildSatisfactionMatrix(filteredRows);
    if (classes.length === 0 || rows.length === 0) {
      showToast("Chưa có dữ liệu để xuất Excel.");
      return;
    }

    const classHeaderCells = classes
      .map(
        (c) =>
          `<th style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:4px 8px;white-space:nowrap;">${escapeHtml(c.headerLabel)}</th>`
      )
      .join("");

    const bodyRows = rows
      .map((r, i) => {
        const dataCells = classes
          .map((c) => {
            const sc = r.scoresByClass.get(c.key);
            if (sc) {
              const decimalVal = (sc.pct / 100).toFixed(4);
              return `<td x:num="${decimalVal}" style="border:1px solid #000;background:#fff2cc;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;mso-number-format:'0.00%';padding:4px 8px;">${sc.pct.toFixed(2)}%</td>`;
            }
            return `<td style="border:1px solid #000;background:#fff2cc;font-family:'Times New Roman',serif;font-size:11pt;padding:4px 8px;"></td>`;
          })
          .join("");
        const overallCell =
          r.overallPct !== null
            ? `<td x:num="${(r.overallPct / 100).toFixed(4)}" style="border:1px solid #000;background:#e2efda;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;mso-number-format:'0.00%';padding:4px 8px;">${r.overallPct.toFixed(2)}%</td>`
            : `<td style="border:1px solid #000;background:#e2efda;font-family:'Times New Roman',serif;font-size:11pt;text-align:center;vertical-align:middle;padding:4px 8px;">—</td>`;
        return `
          <tr style="height:22px;">
            <td x:num="${i + 1}" style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:4px 6px;">${i + 1}</td>
            <td style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;text-align:left;vertical-align:middle;padding:4px 8px;white-space:nowrap;">${escapeHtml(r.teacherName)}</td>
            <td style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;text-align:left;vertical-align:middle;padding:4px 8px;">${escapeHtml(r.classShort)}</td>
            ${overallCell}
            ${dataCells}
          </tr>`;
      })
      .join("");

    const overallAvgCell =
      overallAvgPct !== null
        ? `<td x:num="${(overallAvgPct / 100).toFixed(4)}" style="border:1px solid #000;background:#ffe699;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;mso-number-format:'0.00%';padding:5px 8px;">${overallAvgPct.toFixed(2)}%</td>`
        : `<td style="border:1px solid #000;background:#ffe699;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:5px 8px;">—</td>`;

    const summaryCells = classes
      .map((c) => {
        if (c.avgPct !== null) {
          const decimalVal = (c.avgPct / 100).toFixed(4);
          return `<td x:num="${decimalVal}" style="border:1px solid #000;background:#ffe699;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;mso-number-format:'0.00%';padding:5px 8px;">${c.avgPct.toFixed(2)}%</td>`;
        }
        return `<td style="border:1px solid #000;background:#ffe699;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;padding:5px 8px;"></td>`;
      })
      .join("");

    const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8" />
<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Tong hop hai long</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->
<style>
  table { border-collapse: collapse; }
  td, th { border: 1px solid #000; font-family: 'Times New Roman', serif; }
</style>
</head>
<body>
<table>
  <col style="width:45px;" />
  <col style="width:210px;" />
  <col style="width:140px;" />
  <col style="width:92px;" />
  ${classes.map(() => `<col style="width:92px;" />`).join("")}
  <thead>
    <tr style="height:28px;">
      <th colspan="4" style="border:1px solid #000;background:#ffffff;"></th>
      <th colspan="${classes.length}" style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:14pt;font-weight:bold;text-align:center;vertical-align:middle;padding:6px 10px;">BẢNG TỔNG HỢP KẾT QUẢ ĐỘ HÀI LÒNG</th>
    </tr>
    <tr style="height:24px;">
      <th style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:4px 6px;">STT</th>
      <th style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:4px 8px;">Giáo viên</th>
      <th style="border:1px solid #000;background:#ffffff;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:4px 8px;">Lớp</th>
      <th style="border:1px solid #000;background:#e2efda;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:4px 8px;">TB chung</th>
      ${classHeaderCells}
    </tr>
  </thead>
  <tbody>
    ${bodyRows}
  </tbody>
  <tfoot>
    <tr style="height:25px;">
      <td colspan="2" style="border:1px solid #000;background:#ffe699;font-family:'Times New Roman',serif;font-size:11pt;font-weight:bold;text-align:center;vertical-align:middle;padding:5px 8px;">Trung bình</td>
      <td style="border:1px solid #000;background:#ffe699;"></td>
      ${overallAvgCell}
      ${summaryCells}
    </tr>
  </tfoot>
</table>
</body>
</html>`;

    const slug = makeSafeSlug(scopeLabel);
    downloadTextFile(
      `bang-tong-hop-do-hai-long-${slug}-${new Date().toISOString().slice(0, 10)}.xls`,
      "\uFEFF" + html,
      "application/vnd.ms-excel;charset=utf-8;"
    );
    showToast("Đã xuất file Excel bảng tổng hợp độ hài lòng!");
  }

  function exportSatisfactionMatrixCsv() {
    const { filteredRows, scopeLabel } = getFilteredStatsContext(latestStatsRows);
    const { classes, rows, overallAvgPct } = buildSatisfactionMatrix(filteredRows);
    if (classes.length === 0 || rows.length === 0) {
      showToast("Chưa có dữ liệu để xuất CSV.");
      return;
    }
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const headers = ["STT", "Giáo viên", "Lớp", "TB chung", ...classes.map((c) => c.headerLabel)];
    const lines = [headers.map(escapeCsv).join(",")];
    rows.forEach((r, i) => {
      const line = [
        i + 1,
        r.teacherName,
        r.classShort,
        r.overallPct !== null ? `${r.overallPct.toFixed(2)}%` : "",
        ...classes.map((c) => {
          const sc = r.scoresByClass.get(c.key);
          return sc ? `${sc.pct.toFixed(2)}%` : "";
        })
      ];
      lines.push(line.map(escapeCsv).join(","));
    });
    const summaryLine = [
      "",
      "Trung bình",
      "",
      overallAvgPct !== null ? `${overallAvgPct.toFixed(2)}%` : "",
      ...classes.map((c) => (c.avgPct !== null ? `${c.avgPct.toFixed(2)}%` : ""))
    ];
    lines.push(summaryLine.map(escapeCsv).join(","));
    const slug = makeSafeSlug(scopeLabel);
    downloadTextFile(
      `bang-tong-hop-do-hai-long-${slug}-${new Date().toISOString().slice(0, 10)}.csv`,
      "\uFEFF" + lines.join("\r\n"),
      "text/csv;charset=utf-8;"
    );
  }

  $("exportMatrixExcelBtn")?.addEventListener("click", exportSatisfactionMatrixExcel);
  $("exportMatrixExcelTopBtn")?.addEventListener("click", exportSatisfactionMatrixExcel);
  $("exportMatrixCsvBtn")?.addEventListener("click", exportSatisfactionMatrixCsv);

  $("openAdminBtn")?.addEventListener("click", openAdminModal);
  $("closeAdminBtn")?.addEventListener("click", closeAdminModal);
  $("cancelAdminBtn")?.addEventListener("click", closeAdminModal);
  $("adminModal")?.addEventListener("click", (e) => {
    if (e.target === $("adminModal")) closeAdminModal();
  });

  // Init
  renderHeaderAndCover();
  const params = new URLSearchParams(window.location.search);
  if (document.body.dataset.page === "admin") {
    if (params.get("edit") === "1") {
      openAdminModal();
    }
    switchView("stats");
    loadAndRenderStats();
  } else if (params.get("admin") === "1") {
    window.location.replace("admin.html?edit=1");
  } else if (params.get("stats") === "1") {
    switchView("stats");
    loadAndRenderStats();
  }
})();
