/* LET Review Hub — My Subjects navigation and subject pages
   Restore the My Subjects tab using the existing curriculum.js data.
   Requires curriculum-adapter.js before this file and subject-hub.css. */
(() => {
  "use strict";

  const curriculum = window.CURRICULUM;
  const nav = document.querySelector(".sidebar nav");
  const main = document.getElementById("main");

  if (!nav || !main) {
    console.error("My Subjects: sidebar navigation or main area was not found.");
    return;
  }

  if (!Array.isArray(curriculum) || !curriculum.length) {
    console.error("My Subjects: curriculum data is missing. Check curriculum.js and curriculum-adapter.js.");
    return;
  }

  // Load the separate Subject Hub stylesheet.
  if (!document.querySelector('link[data-subject-hub-css]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "./subject-hub.css";
    css.dataset.subjectHubCss = "true";
    document.head.appendChild(css);
  }

  // Add the navigation tab only once.
  if (!nav.querySelector('[data-page="subjects"]')) {
    const link = document.createElement("a");
    link.className = "nav-link";
    link.href = "#subjects";
    link.dataset.page = "subjects";
    link.innerHTML = '▦ <span>My Subjects</span>';
    nav.insertBefore(link, nav.querySelector('[data-page="lessons"]') || null);
  }

  // Add the page only once.
  let page = document.getElementById("page-subjects");
  if (!page) {
    page = document.createElement("section");
    page.className = "page";
    page.id = "page-subjects";
    main.appendChild(page);
  }

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const groupInfo = {
    GenEd: { title: "General Education", subtitle: "Build your foundation across the general education subjects.", icon: "▣" },
    ProfEd: { title: "Professional Education", subtitle: "Understand teaching, learners, curriculum, and assessment.", icon: "▤" },
    Major: { title: "Major Subjects", subtitle: "Explore BTLEd and TLE learning areas.", icon: "⌂" }
  };

  let selectedSubject = null;

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem("letReviewHub_v1") || "{}");
      return saved.progress || {};
    } catch (_) {
      return {};
    }
  }

  function subjectStatus(subject) {
    const progress = readProgress();
    const topics = subject.topics || [];
    const mastered = topics.filter(topic => progress[subject.name + "::" + topic] === "mastered").length;
    return { mastered, total: topics.length };
  }

  function renderOverview() {
    selectedSubject = null;
    const order = ["GenEd", "ProfEd", "Major"];
    page.innerHTML = `
      <div class="page-heading">
        <p class="eyebrow">YOUR STUDY LIBRARY</p>
        <h1>My Subjects</h1>
        <p class="muted">Choose a subject to see its topics, lessons, and progress.</p>
      </div>
      ${order.map(group => {
        const subjects = curriculum.filter(subject => subject.area === group);
        if (!subjects.length) return "";
        const info = groupInfo[group];
        return `
          <section class="subject-hub-group">
            <div class="subject-hub-group-head">
              <div>
                <p class="eyebrow">${escapeHTML(group)}</p>
                <h2>${escapeHTML(info.title)}</h2>
                <p class="muted">${escapeHTML(info.subtitle)}</p>
              </div>
              <span class="subject-hub-group-icon" aria-hidden="true">${info.icon}</span>
            </div>
            <div class="subject-hub-grid">
              ${subjects.map(subject => {
                const progress = subjectStatus(subject);
                return `
                  <button type="button" class="subject-hub-card" data-subject-id="${escapeHTML(subject.name)}">
                    <span class="subject-hub-card-top">
                      <b>${escapeHTML(subject.name)}</b><span aria-hidden="true">›</span>
                    </span>
                    <small>${progress.total} topics</small>
                    <span class="subject-hub-status">${progress.mastered} of ${progress.total} marked mastered</span>
                  </button>`;
              }).join("")}
            </div>
          </section>`;
      }).join("")}
    `;
  }

  function renderSubject(subject) {
    selectedSubject = subject;
    const progress = readProgress();
    const topics = subject.topics || [];
    const mastered = topics.filter(topic => progress[subject.name + "::" + topic] === "mastered").length;

    page.innerHTML = `
      <button type="button" class="btn btn-light subject-hub-back" data-back-subjects>← Back to My Subjects</button>
      <div class="subject-hub-title">
        <p class="eyebrow">${escapeHTML(subject.area === "GenEd" ? "GENERAL EDUCATION" : subject.area === "ProfEd" ? "PROFESSIONAL EDUCATION" : "MAJOR SUBJECT")}</p>
        <h2>${escapeHTML(subject.name)}</h2>
        <p class="muted">${mastered} of ${topics.length} topics marked mastered. Choose a topic to review its availability.</p>
      </div>
      <div class="subject-hub-topic-list">
        ${topics.map((topic, index) => {
          const status = progress[subject.name + "::" + topic] || "not-started";
          const statusLabel = status === "mastered" ? "Mastered" : status === "learning" ? "Learning" : "Not started";
          return `
            <article class="subject-hub-topic">
              <span class="subject-hub-topic-number">${String(index + 1).padStart(2, "0")}</span>
              <div class="subject-hub-topic-info">
                <b>${escapeHTML(topic)}</b>
                <small class="subject-hub-topic-status">${statusLabel}</small>
              </div>
            </article>`;
        }).join("")}
      </div>
      <p class="small muted" style="margin-top:18px">Topic status is read from your existing progress saved on this device. A topic marked in the curriculum is not automatically a completed lesson.</p>
    `;
  }

  function showSubjectsPage() {
    document.querySelectorAll(".page").forEach(item => item.classList.toggle("active", item.id === "page-subjects"));
    document.querySelectorAll(".nav-link").forEach(item => item.classList.toggle("active", item.dataset.page === "subjects"));
    document.getElementById("sidebar")?.classList.remove("show");
    if (location.hash !== "#subjects") history.replaceState(null, "", "#subjects");
    renderOverview();
    document.getElementById("main")?.focus();
  }

  // Event delegation keeps cards working after every re-render.
  page.addEventListener("click", event => {
    const card = event.target.closest("[data-subject-id]");
    if (card) {
      const subject = curriculum.find(item => item.name === card.dataset.subjectId);
      if (subject) renderSubject(subject);
      return;
    }
    if (event.target.closest("[data-back-subjects]")) renderOverview();
  });

  nav.addEventListener("click", event => {
    const link = event.target.closest('[data-page="subjects"]');
    if (!link) return;
    event.preventDefault();
    showSubjectsPage();
  });

  // Support direct links and browser back/forward navigation.
  window.addEventListener("hashchange", () => {
    if (location.hash === "#subjects") showSubjectsPage();
  });

  renderOverview();
  if (location.hash === "#subjects") showSubjectsPage();
})();
