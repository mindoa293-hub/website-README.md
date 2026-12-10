/* LET Review Hub — subject hub with actual lesson-library integration.
   Replaces the earlier placeholder-only subject-hub.js.
   Requires curriculum.js, curriculum-adapter.js, lessons.js, app.js,
   english-assessments.js (loaded before this file), and subject-hub.css. */
(() => {
  "use strict";

  const curriculum = window.LET_REVIEW_CURRICULUM;
  if (!curriculum || !Array.isArray(curriculum.subjects)) {
    console.error("Subject Hub: curriculum data is unavailable.");
    return;
  }

  const groups = [
    { id: "GenEd", title: "General Education", description: "Build broad knowledge and communication skills.", icon: "📘" },
    { id: "ProfEd", title: "Professional Education", description: "Understand learners, teaching, assessment, and the profession.", icon: "🎓" },
    { id: "Major", title: "Major / Specialization", description: "Develop technical and specialization knowledge.", icon: "🧰" }
  ];

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
  const norm = value => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const lessonBank = Array.isArray(window.LESSONS) ? window.LESSONS : [];
  const storageKey = "letReviewHub_subjectLessonAttempts_v1";
  let lessonAttempts = {};
  try { lessonAttempts = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (_) {}

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "subject-hub.css";
  if (!document.querySelector('link[href="subject-hub.css"]')) document.head.appendChild(style);

  const nav = document.querySelector(".sidebar nav");
  const main = document.querySelector("#main");
  if (!nav || !main) {
    console.error("Subject Hub: expected .sidebar nav or #main was not found.");
    return;
  }

  // Avoid adding duplicate menu entries if the script is reloaded.
  let link = nav.querySelector('[data-page="subjects"]');
  if (!link) {
    link = document.createElement("a");
    link.className = "nav-link";
    link.href = "#subjects";
    link.dataset.page = "subjects";
    link.innerHTML = '▦ <span>My Subjects</span>';
    const curriculumLink = nav.querySelector('[data-page="curriculum"]');
    if (curriculumLink) curriculumLink.insertAdjacentElement("afterend", link);
    else nav.appendChild(link);
  }

  let page = document.getElementById("page-subjects");
  if (!page) {
    page = document.createElement("section");
    page.className = "page";
    page.id = "page-subjects";
    page.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">YOUR ORGANIZED REVIEW LIBRARY</p>
        <h1>My Subjects</h1>
        <p class="muted">Choose a subject to open its own learning space.</p>
      </div>
      <div id="subjectHubHome"></div>
      <div id="subjectHubDetail" class="hidden"></div>`;
    const practice = document.getElementById("page-practice");
    if (practice) main.insertBefore(page, practice);
    else main.appendChild(page);
  }

  const home = page.querySelector("#subjectHubHome");
  const detail = page.querySelector("#subjectHubDetail");
  let currentSubject = null;

  function showSubjects() {
    currentSubject = null;
    detail.classList.add("hidden");
    home.classList.remove("hidden");
    home.innerHTML = groups.map(group => {
      const subjects = curriculum.subjects.filter(s => s.group === group.id);
      return `<section class="subject-hub-group">
        <div class="subject-hub-group-head">
          <div><p class="eyebrow">${esc(group.id)}</p><h2>${esc(group.title)}</h2>
          <p class="muted">${esc(group.description)}</p></div>
          <span class="subject-hub-group-icon">${group.icon}</span>
        </div>
        <div class="subject-hub-grid">${subjects.map(subject => `
          <button class="subject-hub-card" type="button" data-subject="${esc(subject.id)}">
            <span class="subject-hub-card-top"><b>${esc(subject.name)}</b><span>›</span></span>
            <small>${(subject.topics || []).length} topics</small>
            <span class="subject-hub-status">${esc(subject.status || "Draft")} curriculum</span>
          </button>`).join("")}</div>
      </section>`;
    }).join("");
    home.querySelectorAll("[data-subject]").forEach(button => {
      button.addEventListener("click", () => openSubject(button.dataset.subject));
    });
  }

  function lessonsFor(subject) {
    const sName = norm(subject.name);
    return lessonBank.filter(lesson => {
      const lName = norm(lesson.subject);
      if (sName === "english") return lName === "english";
      if (sName === "tle home economics") return lName.includes("home economics");
      return lName === sName || lName.includes(sName) || sName.includes(lName);
    });
  }

  function openSubject(id) {
    const subject = curriculum.subjects.find(s => s.id === id);
    if (!subject) return;
    currentSubject = subject;
    home.classList.add("hidden");
    detail.classList.remove("hidden");

    const topicItems = (subject.topics || []).map((topic, index) => `
      <div class="subject-hub-topic">
        <span class="subject-hub-topic-number">${String(index + 1).padStart(2, "0")}</span>
        <div><b>${esc(topic.title)}</b><small>${esc(topic.status || "Draft")}</small></div>
      </div>`).join("");

    detail.innerHTML = `
      <button type="button" class="btn btn-light subject-hub-back" id="subjectHubBack">← All subjects</button>
      <div class="subject-hub-title">
        <p class="eyebrow">${esc(subject.group === "GenEd" ? "GENERAL EDUCATION" : subject.group === "ProfEd" ? "PROFESSIONAL EDUCATION" : "MAJOR / SPECIALIZATION")}</p>
        <h2>${esc(subject.name)}</h2>
        <p class="muted">${(subject.topics || []).length} curriculum topics · Your dedicated study space</p>
      </div>
      <div class="subject-hub-tools">
        <button type="button" class="subject-hub-tool" data-hub-tab="lessons"><b>📖 Lessons</b><small>Open published explanations and examples</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="assessments"><b>✍️ Topic assessments</b><small>Practice and check your understanding</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="comprehensive"><b>🏅 Comprehensive exam</b><small>Mixed questions from this subject</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="progress"><b>📊 Subject progress</b><small>Track your learning and mastery</small></button>
      </div>
      <div id="subjectHubWorkspace" class="subject-hub-workspace">
        <h3>Topics in ${esc(subject.name)}</h3>
        <div class="subject-hub-topic-list">${topicItems}</div>
      </div>`;
    detail.querySelector("#subjectHubBack").addEventListener("click", showSubjects);
    detail.querySelectorAll("[data-hub-tab]").forEach(button => {
      button.addEventListener("click", () => openSection(subject, button.dataset.hubTab));
    });
    // Open the lesson library first so the learner can see available teaching content.
    openSection(subject, "lessons");
  }

  function openSection(subject, tab) {
    const workspace = detail.querySelector("#subjectHubWorkspace");
    if (!workspace) return;

    if (tab === "lessons") {
      renderLessons(subject, workspace);
      return;
    }

    if (tab === "assessments" && norm(subject.name) === "english") {
      workspace.innerHTML = `<h3>English topic assessments</h3>
        <p class="muted">You may retake assessments as often as needed. The two-pass mastery requirement remains 80% or higher on two separate attempts.</p>
        <div id="englishAssessmentRoot"><p class="muted">Loading English assessments…</p></div>`;
      const old = document.querySelector('script[data-english-assessment-loader]');
      if (old) old.remove();
      const script = document.createElement("script");
      script.src = "english-assessments.js?v=unlimited-retries-2";
      script.dataset.englishAssessmentLoader = "true";
      script.onerror = () => {
        const root = workspace.querySelector("#englishAssessmentRoot");
        if (root) root.innerHTML = '<p class="muted">Could not load english-assessments.js. Check that the file is in the repository root.</p>';
      };
      document.body.appendChild(script);
      return;
    }

    const labels = {
      assessments: ["Topic assessments", "Assessments for this subject will appear here as their question banks are published. Retakes will not be capped."],
      comprehensive: ["Comprehensive exam", "The subject comprehensive exam will appear here when its question bank and mastery gate are ready. Once available, retakes will be unlimited."],
      progress: ["Subject progress", "Subject-specific lesson completion, assessment attempts, scores, and delayed retention will be summarized here."]
    };
    const [heading, message] = labels[tab] || labels.lessons;
    workspace.innerHTML = `<h3>${heading}</h3><div class="subject-hub-placeholder"><b>${esc(subject.name)}</b><p>${esc(message)}</p><p class="muted">This section will show real content only after it has been published and checked.</p></div>`;
  }

  function renderLessons(subject, workspace) {
    const lessons = lessonsFor(subject);
    if (!lessons.length) {
      workspace.innerHTML = `<h3>${esc(subject.name)} lessons</h3>
        <div class="subject-hub-placeholder"><b>No full lesson published yet</b>
        <p>The curriculum topics are listed, but complete lessons for this subject have not yet been added to the lesson library.</p></div>`;
      return;
    }
    workspace.innerHTML = `<h3>${esc(subject.name)} lessons</h3>
      <p class="muted">Choose a lesson to study. Completed lesson checks can be repeated without a retry limit.</p>
      <div class="subject-hub-lesson-list">${lessons.map(lesson => `
        <button type="button" class="subject-hub-lesson-card" data-lesson-id="${esc(lesson.id)}">
          <b>${esc(lesson.title)}</b>
          <small>${esc(lesson.level || "Lesson")} · ${Number(lesson.minutes) || 0} min · ${esc(lesson.status || "Draft")}</small>
        </button>`).join("")}</div>
      <div id="subjectHubLessonReader"></div>`;
    workspace.querySelectorAll("[data-lesson-id]").forEach(button => {
      button.addEventListener("click", () => renderLesson(lessons.find(x => x.id === button.dataset.lessonId), workspace));
    });
    if (lessons.length === 1) renderLesson(lessons[0], workspace);
  }

  function renderLesson(lesson, workspace) {
    if (!lesson) return;
    const reader = workspace.querySelector("#subjectHubLessonReader");
    if (!reader) return;
    const attempts = lessonAttempts[lesson.id]?.attempts || 0;
    reader.innerHTML = `
      <article class="subject-hub-lesson">
        <div class="subject-hub-lesson-meta">${esc(lesson.subject)} · ${Number(lesson.minutes) || 0} minutes · ${esc(lesson.status || "Draft")}</div>
        <h2>${esc(lesson.title)}</h2>
        <h3>Learning objectives</h3>
        <ul>${(lesson.objectives || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="subject-hub-callout"><b>Study tip</b><p>Read one section at a time. Pause and explain the idea in your own words. Try to explain why each example is correct.</p></div>
        ${(lesson.sections || []).map(section => `
          <section class="subject-hub-lesson-section">
            <h3>${esc(section.h)}</h3>
            ${(section.p || []).map(p => `<p>${formatText(p)}</p>`).join("")}
            ${section.bullets?.length ? `<ul>${section.bullets.map(x => `<li>${formatText(x)}</li>`).join("")}</ul>` : ""}
            ${section.table?.length ? `<div class="subject-hub-table-wrap"><table><tbody>${section.table.map((row, ri) => `<tr>${row.map(cell => ri === 0 ? `<th>${formatText(cell)}</th>` : `<td>${formatText(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
          </section>`).join("")}
        ${(lesson.traps || []).length ? `<section class="subject-hub-lesson-section subject-hub-traps"><h3>LET exam reminders</h3><ul>${lesson.traps.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
        ${(lesson.questions || []).length ? `
          <section class="subject-hub-lesson-check">
            <h3>Lesson check</h3>
            <p class="muted">Attempt ${attempts + 1}. You can retry this check as many times as you need.</p>
            <div id="subjectHubLessonQuestions">${lesson.questions.map((q, i) => `
              <div class="subject-hub-question" data-question="${i}">
                <b>${i + 1}. ${esc(q.q)}</b>
                <div>${(q.opts || []).map((option, j) => `<label><input type="radio" name="shq${i}" value="${j}"> <span>${"ABCD"[j]}. ${esc(option)}</span></label>`).join("")}</div>
                <div class="subject-hub-question-feedback" id="shf${i}"></div>
              </div>`).join("")}</div>
            <button type="button" class="btn btn-primary" id="subjectHubCheckLesson">Check my answers</button>
            <div id="subjectHubLessonScore" aria-live="polite"></div>
          </section>` : `<p class="muted">This lesson does not yet include a lesson-check question set.</p>`}
      </article>`;
    const check = reader.querySelector("#subjectHubCheckLesson");
    if (check) check.addEventListener("click", () => checkLesson(lesson, reader));
  }

  function checkLesson(lesson, reader) {
    const questions = lesson.questions || [];
    let score = 0;
    let complete = 0;
    questions.forEach((q, i) => {
      const selected = reader.querySelector(`input[name="shq${i}"]:checked`);
      const feedback = reader.querySelector("#shf" + i);
      if (!selected) {
        feedback.innerHTML = '<p class="muted">Not answered yet.</p>';
        return;
      }
      complete++;
      const answer = Number(selected.value);
      const correct = answer === q.a;
      if (correct) score++;
      feedback.innerHTML = `<div class="subject-hub-feedback ${correct ? "good" : "bad"}">
        <b>${correct ? "Correct!" : "Not quite."}</b>
        <p>${esc(q.why || "")}</p>
        <b>Option review</b>
        <ul>${(q.wrong || []).map((reason, j) => `<li><b>${"ABCD"[j]}.</b> ${esc(reason)}</li>`).join("")}</ul>
      </div>`;
    });
    if (complete !== questions.length) {
      reader.querySelector("#subjectHubLessonScore").innerHTML = '<p class="muted">Please answer every question before checking your score.</p>';
      return;
    }
    const pct = Math.round(score / questions.length * 100);
    lessonAttempts[lesson.id] ??= { attempts: 0, history: [] };
    lessonAttempts[lesson.id].attempts++;
    lessonAttempts[lesson.id].history.push({ date: new Date().toISOString(), score, total: questions.length, pct });
    try { localStorage.setItem(storageKey, JSON.stringify(lessonAttempts)); } catch (_) {}
    reader.querySelector("#subjectHubLessonScore").innerHTML = `
      <div class="subject-hub-result">
        <b>Score: ${score}/${questions.length} (${pct}%)</b>
        <p>${pct >= 80 ? "Good work! Review the rationales and try again later to strengthen recall." : "Review the explanations, then retry. There is no retry limit."}</p>
        <p class="muted">Attempts recorded: ${lessonAttempts[lesson.id].attempts}</p>
        <button type="button" class="btn btn-primary" id="subjectHubRetryLesson">Try again</button>
      </div>`;
    reader.querySelector("#subjectHubRetryLesson").addEventListener("click", () => renderLesson(lesson, reader.closest("#subjectHubWorkspace")));
  }

  function formatText(value) {
    return esc(value).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  }

  function navigateToSubjects() {
    document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === "page-subjects"));
    document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active", a.dataset.page === "subjects"));
    document.getElementById("sidebar")?.classList.remove("show");
    if (location.hash !== "#subjects") history.replaceState(null, "", "#subjects");
    showSubjects();
    document.getElementById("main")?.focus();
  }

  link.addEventListener("click", event => {
    event.preventDefault();
    navigateToSubjects();
  });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#subjects") navigateToSubjects();
  });

  showSubjects();
  if (location.hash === "#subjects") navigateToSubjects();
})();
