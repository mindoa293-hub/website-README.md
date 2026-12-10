/* LET Review Hub — Topic Access Layer
   Adds an Open lesson action to every curriculum topic.
   Existing lesson modules open in the current lesson reader.
   Topics without a published module open a clear development notice.
*/
(() => {
  "use strict";

  const normalize = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

  function findLesson(subject, topic) {
    const lessons = Array.isArray(window.LESSONS) ? window.LESSONS : [];
    const s = normalize(subject);
    const t = normalize(topic);

    // Explicit matches for the four published starter modules.
    const rules = [
      { subject: "english", topic: ["parts of speech"], id: "eng-parts-of-speech" },
      { subject: "assessment of learning", topic: ["assessment for as and of learning", "assessment of learning"], id: "profed-assessment-formative-summative" },
      { subject: "child and adolescent learner and learning principles", topic: ["piaget", "cognitive development"], id: "profed-piaget-cognitive-development" },
      { subject: "tle home economics", topic: ["food safety", "cross contamination"], id: "he-food-safety-cross-contamination" }
    ];

    for (const rule of rules) {
      if (s.includes(normalize(rule.subject)) || normalize(rule.subject).includes(s)) {
        if (rule.topic.some(k => t.includes(normalize(k)) || normalize(k).includes(t))) {
          const exact = lessons.find(l => l.id === rule.id);
          if (exact) return exact;
        }
      }
    }

    // Safe fallback: match a lesson by its subject and title.
    return lessons.find(l =>
      normalize(l.subject) === s &&
      (t.includes(normalize(l.title)) || normalize(l.title).includes(t))
    ) || null;
  }

  function openPublishedLesson(lesson) {
    const nav = document.querySelector('[data-page="lessons"]');
    if (nav) nav.click();
    const launch = document.querySelector(`[data-lesson="${CSS.escape(lesson.id)}"]`);
    if (launch) launch.click();
  }

  function showUnpublishedLesson(subject, topic) {
    const list = document.getElementById("curriculumList");
    if (!list) return;

    let panel = document.getElementById("topicLessonNotice");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "topicLessonNotice";
      panel.className = "panel";
      panel.style.cssText = "margin:16px 0;padding:20px;border:1px solid #d8e4df;border-radius:14px;background:#fff";
      list.parentNode.insertBefore(panel, list);
    }

    panel.innerHTML = `
      <button type="button" class="btn btn-light" id="closeTopicLesson">← Back to topics</button>
      <p class="eyebrow" style="margin-top:16px">TOPIC LESSON</p>
      <h2 style="margin:6px 0">${escapeHtml(topic)}</h2>
      <p class="muted">${escapeHtml(subject)}</p>
      <div style="padding:14px;border-radius:10px;background:#fff7e6;border:1px solid #f0dfb7">
        <strong>Lesson not published yet</strong>
        <p style="margin:8px 0 0">This topic is included in the curriculum map, but its complete lesson, examples, references, and practice questions are still being developed and checked. We will not mark an unfinished topic as a completed lesson.</p>
      </div>
      <p style="margin-top:14px">You can still use the mastery tracker separately. Your topic progress will not be changed by opening this page.</p>`;
    list.hidden = true;
    panel.hidden = false;
    document.getElementById("closeTopicLesson").onclick = () => {
      panel.remove();
      list.hidden = false;
    };
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function addOpenButtons() {
    const rows = document.querySelectorAll("#curriculumList .topic-row");
    rows.forEach(row => {
      if (row.querySelector(".topic-open-lesson")) return;
      const checkbox = row.querySelector("[data-master]");
      const label = row.querySelector("label span");
      if (!checkbox || !label) return;

      const subject = checkbox.getAttribute("data-master");
      const topic = checkbox.getAttribute("data-topic") || label.textContent.trim();
      const actions = row.querySelector(".topic-actions");
      if (!actions) return;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-light topic-open-lesson";
      button.textContent = "Open lesson";
      button.style.cssText = "white-space:nowrap;margin-right:8px";
      button.addEventListener("click", () => {
        const lesson = findLesson(subject, topic);
        if (lesson) openPublishedLesson(lesson);
        else showUnpublishedLesson(subject, topic);
      });
      actions.prepend(button);
    });
  }

  function start() {
    const target = document.getElementById("curriculumList");
    if (!target) return;
    addOpenButtons();
    const observer = new MutationObserver(addOpenButtons);
    observer.observe(target, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
