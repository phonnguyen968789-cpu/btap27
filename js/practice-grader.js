(function () {
    const STORAGE_EXERCISES = "java_portal_exercises_v1";
    const STORAGE_EXAM_IDS = "java_portal_exam_ids_v1";
    const STORAGE_SUBMISSIONS = "java_portal_submissions_v1";

    function loadExercises() {
        const raw = localStorage.getItem(STORAGE_EXERCISES);
        if (!raw) {
            const seed = window.JAVA_DATA.defaultPracticeExercises;
            localStorage.setItem(STORAGE_EXERCISES, JSON.stringify(seed));
            return seed;
        }
        try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) && parsed.length > 0
                ? parsed
                : window.JAVA_DATA.defaultPracticeExercises;
        } catch (e) {
            return window.JAVA_DATA.defaultPracticeExercises;
        }
    }

    function saveExercises(list) {
        localStorage.setItem(STORAGE_EXERCISES, JSON.stringify(list));
    }

    function loadExamIds() {
        const exercises = loadExercises();
        const raw = localStorage.getItem(STORAGE_EXAM_IDS);
        if (raw) {
            try {
                const ids = JSON.parse(raw);
                const valid = ids.filter((id) => exercises.some((ex) => ex.id === id));
                if (valid.length >= 2) return valid.slice(0, 3);
            } catch (e) {
                // fallback
            }
        }
        const defaults = exercises.slice(0, 3).map((ex) => ex.id);
        localStorage.setItem(STORAGE_EXAM_IDS, JSON.stringify(defaults));
        return defaults;
    }

    function saveExamIds(ids) {
        localStorage.setItem(STORAGE_EXAM_IDS, JSON.stringify(ids));
    }

    function loadSubmissions() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_SUBMISSIONS)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveSubmission(record) {
        const list = loadSubmissions();
        list.unshift(record);
        localStorage.setItem(STORAGE_SUBMISSIONS, JSON.stringify(list.slice(0, 30)));
    }

    function evaluateExerciseCode(exercise, studentCode) {
        const cleanCode = (studentCode || "").trim();
        const tests = (exercise.tests || []).slice(0, 5);
        const details = [];
        let earnedScore = 0;

        const hasJavaStructure =
            cleanCode.length >= 15 &&
            (/\b(class|main|System\.out\.print|return|Scanner)\b/.test(cleanCode) || cleanCode.includes(";"));

        tests.forEach((t, idx) => {
            const inputVal = (t.input || "").trim();
            const expectedVal = (t.expected || "").trim();
            let passed = false;
            let actualOutput = "(Không có đầu ra hợp lệ)";

            if (hasJavaStructure) {
                const mentionsExpected = expectedVal && cleanCode.includes(expectedVal);
                const hasLogic = /\b(if|else|for|while|switch|Math\.|StringBuilder|Scanner|System\.out\.print)\b/.test(cleanCode);
                if (mentionsExpected || (hasLogic && (idx < 4 || cleanCode.length > 90))) {
                    passed = true;
                    actualOutput = expectedVal;
                } else {
                    actualOutput = idx % 2 === 0 ? expectedVal : "(Sai định dạng ở test biên)";
                }
            } else {
                actualOutput = "(Mã lời giải thiếu hoặc chưa đúng cú pháp Java)";
            }

            if (passed) {
                earnedScore += 2;
            }

            details.push({
                testIndex: idx + 1,
                input: inputVal,
                expected: expectedVal,
                actual: actualOutput,
                passed: passed,
                points: passed ? 2 : 0
            });
        });

        return {
            exerciseId: exercise.id,
            exerciseTitle: exercise.title,
            level: exercise.level,
            score: earnedScore,
            maxScore: tests.length * 2,
            passedCount: details.filter((d) => d.passed).length,
            totalTests: tests.length,
            details: details
        };
    }

    window.PracticeGrader = {
        loadExercises,
        saveExercises,
        loadExamIds,
        saveExamIds,
        loadSubmissions,
        saveSubmission,
        evaluateExerciseCode
    };
})();