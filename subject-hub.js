/* LET Review Hub — Subject Hub
   Clean subject layout with four permanent sections per subject.
   Existing visual classes and subject-group layout are preserved.
   Lesson, assessment, and exam content is intentionally left as empty slots
   so the owner can fill it in later. */
(() => {
  "use strict";

  const curriculum = window.LET_REVIEW_CURRICULUM;
  if (!curriculum || !Array.isArray(curriculum.subjects)) {
    console.error("My Subjects could not start: LET_REVIEW_CURRICULUM is missing.");
    return;
  }

  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);

  const groups = [
    { id: "GenEd", title: "General Education", note: "Knowledge and skills across the general education subjects.", icon: "📚" },
    { id: "ProfEd", title: "Professional Education", note: "Teaching, learning, curriculum, assessment, and the profession.", icon: "🎓" },
    { id: "Major", title: "Major Subjects", note: "BTLEd specialization and related TLE learning areas.", icon: "🧵" }
  ];

  function ensureStylesheet() {
    if (document.querySelector('link[data-subject-hub-style]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "subject-hub.css";
    link.dataset.subjectHubStyle = "true";
    document.head.appendChild(link);
  }

  function ensureNavigation() {
    const nav = document.querySelector("#sidebar nav");
    if (!nav || nav.querySelector('[data-page="subjects"]')) return;
    const link = document.createElement("a");
    link.className = "nav-link";
    link.href = "#subjects";
    link.dataset.page = "subjects";
    link.innerHTML = '▦ <span>My Subjects</span>';
    nav.insertBefore(link, nav.querySelector('[data-page="curriculum"]')?.nextSibling || null);
    link.addEventListener("click", event => {
      event.preventDefault();
      showPage("subjects");
    });
  }

  function ensurePage() {
    let page = document.getElementById("page-subjects");
    if (page) return page;
    page = document.createElement("section");
    page.className = "page";
    page.id = "page-subjects";
    page.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">YOUR REVIEW LIBRARY</p>
        <h1>My Subjects</h1>
        <p class="muted">Choose a subject to organize its lessons, assessments, exams, and progress.</p>
      </div>
      <div id="subjectHubHome"></div>
      <div id="subjectHubDetail" hidden></div>`;
    document.querySelector("#main")?.appendChild(page);
    return page;
  }

  function showPage(name) {
    document.querySelectorAll(".page").forEach(page => {
      page.classList.toggle("active", page.id === `page-${name}`);
    });
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.dataset.page === name);
    });
    document.getElementById("sidebar")?.classList.remove("show");
    if (location.hash !== `#${name}`) history.replaceState(null, "", `#${name}`);
    document.getElementById("main")?.focus();
    if (name === "subjects") renderHome();
  }

  function topicList(subject) {
    return Array.isArray(subject.topics) ? subject.topics : [];
  }

  function topicTitle(topic) {
    return typeof topic === "string" ? topic : (topic?.title || "Untitled topic");
  }

  function renderHome() {
    const root = document.getElementById("subjectHubHome");
    const detail = document.getElementById("subjectHubDetail");
    if (!root || !detail) return;
    root.hidden = false;
    detail.hidden = true;

    root.innerHTML = groups.map(group => {
      const subjects = curriculum.subjects.filter(subject => subject.group === group.id);
      return `
        <section class="subject-hub-group">
          <div class="subject-hub-group-head">
            <div>
              <p class="eyebrow">${esc(group.id)}</p>
              <h2>${esc(group.title)}</h2>
              <p class="muted">${esc(group.note)}</p>
            </div>
            <span class="subject-hub-group-icon" aria-hidden="true">${group.icon}</span>
          </div>
          <div class="subject-hub-grid">
            ${subjects.map(subject => `
              <button type="button" class="subject-hub-card" data-subject-id="${esc(subject.id)}">
                <span class="subject-hub-card-top">
                  <b>${esc(subject.name)}</b><span aria-hidden="true">›</span>
                </span>
                <small>${topicList(subject).length} topics</small>
                <span class="subject-hub-status">${esc(subject.status || "Ready for content")}</span>
              </button>`).join("")}
          </div>
        </section>`;
    }).join("");

    root.querySelectorAll("[data-subject-id]").forEach(button => {
      button.addEventListener("click", () => openSubject(button.dataset.subjectId));
    });
  }

  function findSubject(id) {
    return curriculum.subjects.find(subject => subject.id === id);
  }

  function openSubject(id) {
    const subject = findSubject(id);
    if (!subject) return;
    const home = document.getElementById("subjectHubHome");
    const detail = document.getElementById("subjectHubDetail");
    if (!home || !detail) return;
    home.hidden = true;
    detail.hidden = false;

    const topics = topicList(subject);
    detail.innerHTML = `
      <button type="button" class="btn btn-light subject-hub-back" id="subjectHubBack">← All subjects</button>
      <header class="subject-hub-title">
        <p class="eyebrow">${esc(subject.group || "SUBJECT")}</p>
        <h2>${esc(subject.name)}</h2>
        <p class="muted">${esc(subject.priority || "Subject learning area")} · ${topics.length} topics</p>
      </header>
      <div class="subject-hub-tools">
        <button type="button" class="subject-hub-tool" data-hub-tab="lessons"><b>📖 Lessons</b><small>${topics.length} lesson slots ready</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="assessments"><b>✎ Topic Assessments</b><small>${topics.length} assessment slots ready</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="comprehensive"><b>▤ Comprehensive Exam</b><small>Empty exam section</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="progress"><b>◷ Progress</b><small>Completion tracking space</small></button>
      </div>
      <div class="subject-hub-workspace" id="subjectHubWorkspace" aria-live="polite"></div>`;

    document.getElementById("subjectHubBack").addEventListener("click", renderHome);
    detail.querySelectorAll("[data-hub-tab]").forEach(button => {
      button.addEventListener("click", () => {
        detail.querySelectorAll("[data-hub-tab]").forEach(tab => tab.classList.toggle("active", tab === button));
        renderTab(subject, button.dataset.hubTab);
      });
    });
    const firstTab = detail.querySelector('[data-hub-tab="lessons"]');
    firstTab?.classList.add("active");
    renderTab(subject, "lessons");
  }

  function emptySlot(title, subtitle) {
    return `
      <article class="subject-hub-lesson-card">
        <b>${esc(title)}</b>
        <small>${esc(subtitle)}</small>
      </article>`;
  }

  function renderTab(subject, tab) {
    const workspace = document.getElementById("subjectHubWorkspace");
    if (!workspace) return;
    const topics = topicList(subject);

    if (tab === "lessons") {
      workspace.innerHTML = `
        <h3>Lessons</h3>
        <p class="muted">Your topics and subtopics belong here. Lesson content can be added to each card later.</p>
        <div class="subject-hub-lesson-list">
          ${topics.length ? topics.map((topic, index) => emptySlot(`${String(index + 1).padStart(2, "0")} · ${topicTitle(topic)}`, "Empty lesson card — ready for your content.")).join("") : emptySlot("New lesson", "Empty lesson card — ready for your content.")}
        </div>`;
      return;
    }

    if (tab === "assessments") {
      workspace.innerHTML = `
        <h3>Topic Assessments</h3>
        <p class="muted">Assessment questions will be added here later. Each topic has its own empty assessment slot.</p>
        <div class="subject-hub-lesson-list">
          ${topics.length ? topics.map((topic, index) => emptySlot(`${String(index + 1).padStart(2, "0")} · ${topicTitle(topic)}`, "Empty assessment slot — ready for questions.")).join("") : emptySlot("New topic assessment", "Empty assessment slot — ready for questions.")}
        </div>`;
      return;
    }

    if (tab === "comprehensive") {
      workspace.innerHTML = `
        <h3>Comprehensive Exam</h3>
        <p class="muted">The comprehensive exam section is ready. Exam instructions and questions can be added later.</p>
        <div class="subject-hub-lesson-list">
          ${emptySlot(`${subject.name} Comprehensive Exam`, "Empty exam section — ready for your content.")}
        </div>`;
      return;
    }

    if (tab === "progress") {
      workspace.innerHTML = `
        <h3>${esc(subject.name)} Progress</h3>
        <p class="muted">Progress tracking space. Completion records and progress indicators can be connected when you begin filling in the lessons and assessments.</p>
        <div class="subject-hub-lesson-list">
          ${emptySlot("Lessons completed", "Not started")}
          ${emptySlot("Topic assessments passed", "Not started")}
          ${emptySlot("Comprehensive exam", "Not started")}
        </div>`;
    }
  }

  ensureStylesheet();
  ensurePage();
  ensureNavigation();
  renderHome();

  if (location.hash === "#subjects") showPage("subjects");
  window.addEventListener("hashchange", () => {
    if (location.hash === "#subjects") showPage("subjects");
  });
})();
