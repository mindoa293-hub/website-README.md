/* LET Review Hub — organized subject library
   Adds a dedicated My Subjects area without replacing existing app features. */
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
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "subject-hub.css";
  document.head.appendChild(style);

  const nav = document.querySelector(".sidebar nav");
  const main = document.querySelector("#main");
  if (!nav || !main) return;

  const link = document.createElement("a");
  link.className = "nav-link";
  link.href = "#subjects";
  link.dataset.page = "subjects";
  link.innerHTML = '▦ <span>My Subjects</span>';
  const curriculumLink = nav.querySelector('[data-page="curriculum"]');
  if (curriculumLink) curriculumLink.insertAdjacentElement("afterend", link);
  else nav.appendChild(link);

  const page = document.createElement("section");
  page.className = "page";
  page.id = "page-subjects";
  page.innerHTML = `
    <div class="page-heading">
      <p class="eyebrow">YOUR ORGANIZED REVIEW LIBRARY</p>
      <h1>My Subjects</h1>
      <p class="muted">Choose a subject to open its own learning space. Lessons, assessments, comprehensive exams, and progress belong inside each subject.</p>
    </div>
    <div id="subjectHubHome"></div>
    <div id="subjectHubDetail" class="hidden"></div>`;
  const practice = document.getElementById("page-practice");
  if (practice) main.insertBefore(page, practice);
  else main.appendChild(page);

  const home = page.querySelector("#subjectHubHome");
  const detail = page.querySelector("#subjectHubDetail");
  let activeGroup = "GenEd";
  let activeSubject = null;

  function showSubjects() {
    activeSubject = null;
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

  function openSubject(id) {
    const subject = curriculum.subjects.find(s => s.id === id);
    if (!subject) return;
    activeSubject = subject;
    home.classList.add("hidden");
    detail.classList.remove("hidden");
    const topicItems = (subject.topics || []).map((topic, index) => `
      <div class="subject-hub-topic">
        <span class="subject-hub-topic-number">${String(index + 1).padStart(2, "0")}</span>
        <div><b>${esc(topic.title)}</b><small>${esc(topic.status || "Draft")}</small></div>
      </div>`).join("");

    const isEnglish = subject.name.toLowerCase() === "english";
    detail.innerHTML = `
      <button type="button" class="btn btn-light subject-hub-back" id="subjectHubBack">← All subjects</button>
      <div class="subject-hub-title">
        <p class="eyebrow">${esc(subject.group === "GenEd" ? "GENERAL EDUCATION" : subject.group === "ProfEd" ? "PROFESSIONAL EDUCATION" : "MAJOR / SPECIALIZATION")}</p>
        <h2>${esc(subject.name)}</h2>
        <p class="muted">${(subject.topics || []).length} curriculum topics · Your dedicated study space</p>
      </div>
      <div class="subject-hub-tools">
        <button type="button" class="subject-hub-tool" data-hub-tab="lessons"><b>📖 Lessons</b><small>Study topic explanations and examples</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="assessments"><b>✍️ Topic assessments</b><small>Practice and check your understanding</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="comprehensive"><b>🏅 Comprehensive exam</b><small>Mixed questions from this subject</small></button>
        <button type="button" class="subject-hub-tool" data-hub-tab="progress"><b>📊 Subject progress</b><small>Track your learning and mastery</small></button>
      </div>
      <div id="subjectHubWorkspace" class="subject-hub-workspace">
        <h3>Topics in ${esc(subject.name)}</h3>
        <div class="subject-hub-topic-list">${topicItems}</div>
        <p class="subject-hub-note">Topic names are the curriculum map. A topic is not labeled as a completed lesson until its full lesson and assessment have been published and checked.</p>
      </div>`;
    detail.querySelector("#subjectHubBack").addEventListener("click", showSubjects);
    detail.querySelectorAll("[data-hub-tab]").forEach(button => {
      button.addEventListener("click", () => openSection(subject, button.dataset.hubTab));
    });
    if (isEnglish) openSection(subject, "assessments");
  }

  function openSection(subject, tab) {
    const workspace = detail.querySelector("#subjectHubWorkspace");
    if (!workspace) return;
    if (tab === "assessments" && subject.name.toLowerCase() === "english") {
      workspace.innerHTML = `<h3>English topic assessments</h3>
        <p class="muted">Each topic has its own assessment. The English comprehensive exam follows the mastery requirements.</p>
        <div id="englishAssessmentRoot"><p class="muted">Loading English assessments…</p></div>`;
      if (window.ENGLISH_ASSESSMENTS) {
        // The assessment file's initializer runs when its script loads. If it was
        // already loaded before this page existed, reload it after creating root.
        const old = document.querySelector('script[data-english-assessment-loader]');
        if (old) old.remove();
        const script = document.createElement("script");
        script.src = "english-assessments.js?v=subject-hub-1";
        script.dataset.englishAssessmentLoader = "true";
        script.onerror = () => {
          workspace.querySelector("#englishAssessmentRoot").innerHTML =
            '<p class="muted">Could not load english-assessments.js. Check that the file is in the repository root.</p>';
        };
        document.body.appendChild(script);
      } else {
        const script = document.createElement("script");
        script.src = "english-assessments.js?v=subject-hub-1";
        script.dataset.englishAssessmentLoader = "true";
        script.onerror = () => {
          workspace.querySelector("#englishAssessmentRoot").innerHTML =
            '<p class="muted">Could not load english-assessments.js. Check that the file is in the repository root.</p>';
        };
        document.body.appendChild(script);
      }
      return;
    }

    const labels = {
      lessons: ["Lessons", "Lessons will be organized here by subject and topic. Only published lessons will be shown as available."],
      comprehensive: ["Comprehensive exam", "The subject comprehensive exam will appear here when its question bank and mastery gate are ready."],
      progress: ["Subject progress", "Subject-specific lesson completion, assessment attempts, scores, and delayed retention will be summarized here."]
    };
    const [heading, message] = labels[tab] || labels.lessons;
    workspace.innerHTML = `<h3>${heading}</h3><div class="subject-hub-placeholder"><b>${esc(subject.name)}</b><p>${esc(message)}</p><p class="muted">This section is a structured placeholder; it does not pretend that unfinished content or exams are already available.</p></div>`;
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
