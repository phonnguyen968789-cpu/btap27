(function () {
    function getQueryParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            role: params.get("role") === "teacher" ? "teacher" : "student",
            mode: params.get("mode") || "check"
        };
    }

    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function renderTestInputs() {
        const container = document.getElementById("test-inputs-container");
        if (!container) return;
        let html = "";
        for (let i = 1; i <= 5; i++) {
            html += `
                <div class="test-pair-box">
                    <strong>Bộ test ${i} (2 điểm)</strong>
                    <input type="text" id="test-in-${i}" placeholder="Input ${i} (ví dụ: 5)">
                    <input type="text" id="test-out-${i}" placeholder="Output mong đợi ${i} (ví dụ: 15)">
                </div>
            `;
        }
        container.innerHTML = html;
    }

    function renderTeacherExerciseBank() {
        const tbody = document.getElementById("teacher-bank-tbody");
        const examSelectBox = document.getElementById("exam-selection-checkboxes");
        if (!tbody || !examSelectBox) return;

        const exercises = window.PracticeGrader.loadExercises();
        const examIds = window.PracticeGrader.loadExamIds();

        tbody.innerHTML = exercises.map((ex) => `
            <tr>
                <td><b>${escapeHtml(ex.id)}</b></td>
                <td>${escapeHtml(ex.title)}</td>
                <td><span class="tag tag-blue">${escapeHtml(ex.level)}</span></td>
                <td>${escapeHtml(ex.category || "Kiểm tra / Thi")}</td>
                <td>${(ex.tests || []).length} test (10đ)</td>
                <td>
                    <button type="button" class="btn btn-danger btn-sm" onclick="window.__deleteExercise('${escapeHtml(ex.id)}')">Xóa</button>
                </td>
            </tr>
        `).join("");

        examSelectBox.innerHTML = exercises.map((ex) => {
            const checked = examIds.includes(ex.id) ? "checked" : "";
            return `
                <label style="display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--border);border-radius:8px;background:#fff;cursor:pointer;">
                    <input type="checkbox" class="exam-pick-checkbox" value="${escapeHtml(ex.id)}" ${checked}>
                    <span><b>[${escapeHtml(ex.level)}]</b> ${escapeHtml(ex.id)} - ${escapeHtml(ex.title)}</span>
                </label>
            `;
        }).join("");
    }

    function handleCreateExercise(e) {
        e.preventDefault();
        const title = document.getElementById("ex-title").value.trim();
        const level = document.getElementById("ex-level").value;
        const category = document.getElementById("ex-category").value;
        const description = document.getElementById("ex-desc").value.trim();
        const sampleCode = document.getElementById("ex-sample").value.trim();

        const tests = [];
        for (let i = 1; i <= 5; i++) {
            const inp = document.getElementById(`test-in-${i}`).value.trim();
            const out = document.getElementById(`test-out-${i}`).value.trim();
            tests.push({
                input: inp || `sample_input_${i}`,
                expected: out || `sample_output_${i}`
            });
        }

        if (!title || !description) {
            alert("Vui lòng nhập đầy đủ Tên bài tập và Đề bài.");
            return;
        }

        const exercises = window.PracticeGrader.loadExercises();
        const newId = "EX-" + (100 + exercises.length + Math.floor(Math.random() * 899));
        exercises.push({
            id: newId,
            title,
            level,
            category,
            description,
            sampleCode,
            tests
        });

        window.PracticeGrader.saveExercises(exercises);
        document.getElementById("create-exercise-form").reset();
        renderTeacherExerciseBank();
        populateStudentSelectors();
        alert(`Đã thêm bài tập "${title}" (${newId}) và lưu vào LocalStorage!`);
    }

    function handleSaveExamSelection() {
        const checkedBoxes = Array.from(document.querySelectorAll(".exam-pick-checkbox:checked"));
        const selectedIds = checkedBoxes.map((cb) => cb.value);

        if (selectedIds.length < 2 || selectedIds.length > 3) {
            alert("Vui lòng chọn từ 2 đến 3 bài tập cho Đề thi!");
            return;
        }

        window.PracticeGrader.saveExamIds(selectedIds);
        populateStudentSelectors();
        alert("Đã lưu cấu hình Đề thi gồm " + selectedIds.length + " bài tập vào LocalStorage!");
    }

    window.__deleteExercise = function (id) {
        const exercises = window.PracticeGrader.loadExercises();
        if (exercises.length <= 2) {
            alert("Cần giữ tối thiểu 2 bài tập trong hệ thống.");
            return;
        }
        const filtered = exercises.filter((ex) => ex.id !== id);
        window.PracticeGrader.saveExercises(filtered);
        const examIds = window.PracticeGrader.loadExamIds().filter((eid) => eid !== id);
        window.PracticeGrader.saveExamIds(examIds);
        renderTeacherExerciseBank();
        populateStudentSelectors();
    };

    function populateStudentSelectors() {
        const exercises = window.PracticeGrader.loadExercises();
        const examIds = window.PracticeGrader.loadExamIds();

        const checkSelect = document.getElementById("check-exercise-select");
        if (checkSelect) {
            checkSelect.innerHTML = exercises.map((ex) =>
                `<option value="${escapeHtml(ex.id)}">[${escapeHtml(ex.level)}] ${escapeHtml(ex.id)} - ${escapeHtml(ex.title)}</option>`
            ).join("");
            renderCheckExerciseDetail();
        }

        const examContainer = document.getElementById("exam-questions-container");
        if (examContainer) {
            const examExercises = exercises.filter((ex) => examIds.includes(ex.id)).slice(0, 3);
            examContainer.innerHTML = examExercises.map((ex, idx) => `
                <div class="exercise-item">
                    <div class="exercise-top">
                        <h4>Câu ${idx + 1}: ${escapeHtml(ex.title)} (${escapeHtml(ex.id)})</h4>
                        <span class="tag tag-blue">Mức: ${escapeHtml(ex.level)} • Tối đa 10 điểm</span>
                    </div>
                    <p>${escapeHtml(ex.description)}</p>
                    <div class="form-group" style="margin-bottom:0;">
                        <label for="exam-code-${escapeHtml(ex.id)}">Lời giải Java của bạn (Câu ${idx + 1}):</label>
                        <textarea id="exam-code-${escapeHtml(ex.id)}" placeholder="Nhập mã nguồn Java cho câu ${idx + 1}...">${escapeHtml(ex.sampleCode || "")}</textarea>
                    </div>
                </div>
            `).join("");
        }
    }

    function renderCheckExerciseDetail() {
        const select = document.getElementById("check-exercise-select");
        const box = document.getElementById("check-exercise-detail");
        const codeArea = document.getElementById("check-code-input");
        if (!select || !box) return;

        const exercises = window.PracticeGrader.loadExercises();
        const ex = exercises.find((item) => item.id === select.value) || exercises[0];
        if (!ex) return;

        box.innerHTML = `
            <div class="exercise-top">
                <h3>${escapeHtml(ex.title)}</h3>
                <span class="tag tag-teal">Mức độ: ${escapeHtml(ex.level)}</span>
            </div>
            <p>${escapeHtml(ex.description)}</p>
            <small>Số bộ test: ${(ex.tests || []).length} test × 2 điểm = ${(ex.tests || []).length * 2} điểm tối đa.</small>
        `;
        if (codeArea && !codeArea.value.trim() && ex.sampleCode) {
            codeArea.value = ex.sampleCode;
        }
    }

    function validateStudentInfo(nameId, idId) {
        const fullName = document.getElementById(nameId).value.trim();
        const studentCode = document.getElementById(idId).value.trim();
        if (!fullName || !studentCode) {
            alert("Vui lòng nhập đầy đủ Họ tên và Mã sinh viên!");
            return null;
        }
        return { fullName, studentCode };
    }

    function handleGradeCheck(e) {
        e.preventDefault();
        const info = validateStudentInfo("student-name", "student-id");
        if (!info) return;

        const exId = document.getElementById("check-exercise-select").value;
        const code = document.getElementById("check-code-input").value;
        const exercises = window.PracticeGrader.loadExercises();
        const ex = exercises.find((item) => item.id === exId);
        if (!ex) return;

        const evalRes = window.PracticeGrader.evaluateExerciseCode(ex, code);
        const resultBox = document.getElementById("check-result-box");
        resultBox.style.display = "block";
        resultBox.innerHTML = `
            <p class="result-score">Điểm Kiểm tra: ${evalRes.score} / ${evalRes.maxScore} điểm (${evalRes.passedCount}/${evalRes.totalTests} test đạt)</p>
            <p><b>Sinh viên:</b> ${escapeHtml(info.fullName)} — <b>Mã SV:</b> ${escapeHtml(info.studentCode)} — <b>Bài:</b> ${escapeHtml(ex.title)}</p>
            ${evalRes.details.map((d) => `
                <div class="test-detail-item">
                    Test ${d.testIndex}: Input <code>${escapeHtml(d.input)}</code> | Expected <code>${escapeHtml(d.expected)}</code> | Actual <code>${escapeHtml(d.actual)}</code> —
                    <span class="${d.passed ? "pass" : "fail"}">${d.passed ? "ĐÚNG (+2đ)" : "SAI (0đ)"}</span>
                </div>
            `).join("")}
        `;

        window.PracticeGrader.saveSubmission({
            type: "Kiểm tra",
            fullName: info.fullName,
            studentCode: info.studentCode,
            score: evalRes.score,
            maxScore: evalRes.maxScore,
            time: new Date().toLocaleString("vi-VN")
        });
        renderSubmissionsHistory();
    }

    function handleGradeExam(e) {
        e.preventDefault();
        const info = validateStudentInfo("student-name", "student-id");
        if (!info) return;

        const exercises = window.PracticeGrader.loadExercises();
        const examIds = window.PracticeGrader.loadExamIds().slice(0, 3);
        const examExercises = exercises.filter((ex) => examIds.includes(ex.id));

        let totalScore = 0;
        let maxTotal = 0;
        const perQuestionHtml = examExercises.map((ex, i) => {
            const area = document.getElementById(`exam-code-${ex.id}`);
            const code = area ? area.value : "";
            const res = window.PracticeGrader.evaluateExerciseCode(ex, code);
            totalScore += res.score;
            maxTotal += res.maxScore;
            return `
                <div class="test-detail-item">
                    <b>Câu ${i + 1} (${escapeHtml(ex.title)}):</b>
                    <span class="${res.score >= 6 ? "pass" : "fail"}">${res.score} / ${res.maxScore} điểm</span>
                    (${res.passedCount}/${res.totalTests} bộ test đúng)
                </div>
            `;
        }).join("");

        const resultBox = document.getElementById("exam-result-box");
        resultBox.style.display = "block";
        resultBox.innerHTML = `
            <p class="result-score">Tổng Điểm Bài Thi (${examExercises.length} bài): ${totalScore} / ${maxTotal} điểm</p>
            <p><b>Sinh viên:</b> ${escapeHtml(info.fullName)} — <b>Mã SV:</b> ${escapeHtml(info.studentCode)}</p>
            ${perQuestionHtml}
        `;

        window.PracticeGrader.saveSubmission({
            type: `Thi (${examExercises.length} bài)`,
            fullName: info.fullName,
            studentCode: info.studentCode,
            score: totalScore,
            maxScore: maxTotal,
            time: new Date().toLocaleString("vi-VN")
        });
        renderSubmissionsHistory();
    }

    function renderSubmissionsHistory() {
        const tbody = document.getElementById("submissions-tbody");
        if (!tbody) return;
        const list = window.PracticeGrader.loadSubmissions();
        if (list.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5">Chưa có lượt nộp bài nào.</td></tr>`;
            return;
        }
        tbody.innerHTML = list.map((item) => `
            <tr>
                <td>${escapeHtml(item.fullName)}</td>
                <td><b>${escapeHtml(item.studentCode)}</b></td>
                <td>${escapeHtml(item.type)}</td>
                <td><b>${item.score} / ${item.maxScore}</b></td>
                <td>${escapeHtml(item.time)}</td>
            </tr>
        `).join("");
    }

    function applyRoleAndMode() {
        const { role, mode } = getQueryParams();
        const roleSelect = document.getElementById("role-selector");
        const teacherSection = document.getElementById("teacher-section");
        const studentSection = document.getElementById("student-section");
        const modeSelect = document.getElementById("session-type-select");

        if (roleSelect) roleSelect.value = role;
        if (modeSelect && (mode === "check" || mode === "exam")) {
            modeSelect.value = mode;
        }

        function syncVisibility() {
            const currentRole = roleSelect ? roleSelect.value : "student";
            const currentMode = modeSelect ? modeSelect.value : "check";

            if (teacherSection) {
                teacherSection.style.display = currentRole === "teacher" ? "block" : "none";
            }
            if (studentSection) {
                studentSection.style.display = currentRole === "student" ? "block" : "none";
            }

            const checkPanel = document.getElementById("check-window-panel");
            const examPanel = document.getElementById("exam-window-panel");
            if (checkPanel && examPanel) {
                checkPanel.style.display = currentMode === "check" ? "block" : "none";
                examPanel.style.display = currentMode === "exam" ? "block" : "none";
            }
        }

        if (roleSelect) roleSelect.addEventListener("change", syncVisibility);
        if (modeSelect) modeSelect.addEventListener("change", syncVisibility);
        syncVisibility();
    }

    document.addEventListener("DOMContentLoaded", function () {
        renderTestInputs();
        renderTeacherExerciseBank();
        populateStudentSelectors();
        renderSubmissionsHistory();
        applyRoleAndMode();

        const createForm = document.getElementById("create-exercise-form");
        if (createForm) createForm.addEventListener("submit", handleCreateExercise);

        const saveExamBtn = document.getElementById("save-exam-btn");
        if (saveExamBtn) saveExamBtn.addEventListener("click", handleSaveExamSelection);

        const checkSelect = document.getElementById("check-exercise-select");
        if (checkSelect) checkSelect.addEventListener("change", renderCheckExerciseDetail);

        const checkForm = document.getElementById("check-submit-form");
        if (checkForm) checkForm.addEventListener("submit", handleGradeCheck);

        const examForm = document.getElementById("exam-submit-form");
        if (examForm) examForm.addEventListener("submit", handleGradeExam);
    });
})();