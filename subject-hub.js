
/* LET Review Hub — Subject Hub
   Complete shared stylesheet.
   Supports all subject groups and lesson pages.
   Keeps existing colors, borders, and card design. */

/* =========================================
   MAIN SUBJECTS PAGE
========================================= */

#page-subjects {
  max-width: 1180px;
  margin: 0 auto;
}

#page-subjects > .page-heading {
  margin-bottom: 28px;
}

#page-subjects > .page-heading h1 {
  font-size: clamp(28px, 3.5vw, 36px);
  line-height: 1.2;
}

#page-subjects > .page-heading p.muted {
  font-size: 14px;
  line-height: 1.65;
}

/* =========================================
   SUBJECT GROUPS
========================================= */

.subject-hub-group {
  margin: 28px 0 36px;
}

.subject-hub-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 15px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--line);
}

.subject-hub-group-head > div {
  min-width: 0;
}

.subject-hub-group-head .eyebrow {
  margin-bottom: 6px;
}

.subject-hub-group-head h2 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 24px);
  line-height: 1.3;
}

.subject-hub-group-head p.muted {
  margin: 5px 0 0;
  font-size: 13px;
  line-height: 1.55;
}

.subject-hub-group-icon {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  padding: 0;
  font-size: 25px;
}

/* =========================================
   SUBJECT CARDS
========================================= */

.subject-hub-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}

.subject-hub-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: space-between;
  min-width: 0;
  min-height: 116px;
  width: 100%;
  padding: 16px 17px;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--ink);
  border-radius: 14px;
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
}

.subject-hub-card:hover {
  border-color: #a6cbb9;
  transform: translateY(-1px);
  box-shadow: 0 10px 25px rgba(25, 55, 46, .09);
}

.subject-hub-card:focus-visible,
.subject-hub-tool:focus-visible {
  outline: 3px solid #70a98d;
  outline-offset: 3px;
}

.subject-hub-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.subject-hub-card-top b {
  display: block;
  min-width: 0;
  font-size: 15px;
  line-height: 1.45;
  font-weight: 750;
}

.subject-hub-card-top span {
  flex: 0 0 auto;
  color: var(--green);
  font-size: 23px;
  line-height: 1;
}

.subject-hub-card small {
  display: inline-block;
  align-self: flex-start;
  margin-top: 12px;
  padding: 3px 8px;
  border-radius: 20px;
  background: var(--green2);
  color: var(--green);
  font-size: 11px;
  font-weight: 750;
}

.subject-hub-status {
  display: block;
  margin-top: 7px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.4;
}

/* =========================================
   INDIVIDUAL SUBJECT PAGE
========================================= */

.subject-hub-back {
  margin-bottom: 17px;
}

.subject-hub-title {
  margin-bottom: 18px;
  padding: 19px 20px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: #fff;
  box-shadow: var(--shadow);
}

.subject-hub-title .eyebrow {
  margin-bottom: 7px;
}

.subject-hub-title h2 {
  font-size: clamp(24px, 3vw, 30px);
  line-height: 1.25;
  margin: 0 0 6px;
}

.subject-hub-title p.muted {
  font-size: 13px;
  line-height: 1.55;
  margin: 0;
}

/* =========================================
   SUBJECT TOOLS
========================================= */

.subject-hub-tools {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 11px;
  margin: 18px 0;
}

.subject-hub-tool {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-width: 0;
  min-height: 90px;
  padding: 15px 16px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: #fff;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: background .15s ease, border-color .15s ease, transform .15s ease;
}

.subject-hub-tool:hover {
  background: #f8fbf9;
  border-color: #a6cbb9;
  transform: translateY(-1px);
}

.subject-hub-tool b {
  font-size: 14px;
  line-height: 1.4;
}

.subject-hub-tool small {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--muted);
  line-height: 1.5;
}

/* =========================================
   SUBJECT WORKSPACE
========================================= */

.subject-hub-workspace {
  min-width: 0;
  padding: 19px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: #fff;
  box-shadow: var(--shadow);
}

.subject-hub-workspace h3 {
  margin: 0 0 14px;
  font-size: 19px;
  line-height: 1.4;
}

/* =========================================
   INDIVIDUAL SUBTOPIC CARDS
========================================= */

.subject-hub-topic-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;
}

.subject-hub-topic {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
  min-height: 100px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: #fff;
  box-shadow: var(--shadow);
  transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}

.subject-hub-topic:hover {
  border-color: #a6cbb9;
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(25, 55, 46, .07);
}

.subject-hub-topic-number {
  flex: 0 0 36px;
  width: 36px;
  padding: 7px 4px;
  border-radius: 9px;
  background: var(--green2);
  color: var(--green);
  font-size: 12px;
  font-weight: 800;
  text-align: center;
}

.subject-hub-topic-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.subject-hub-topic-info b {
  display: block;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.subject-hub-topic-status {
  display: block;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.4;
}

/* =========================================
   LESSON LIST — ALL SUBJECTS
========================================= */

.subject-hub-lesson-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 20px;
  counter-reset: lesson-card;
}

.subject-hub-lesson-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  min-width: 0;
  min-height: 120px;
  padding: 18px 18px 17px 64px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
  color: var(--ink);
  box-shadow: var(--shadow);
  text-align: left;
  cursor: pointer;
  counter-increment: lesson-card;
  transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}

.subject-hub-lesson-card::before {
  content: counter(lesson-card, decimal-leading-zero);
  position: absolute;
  top: 18px;
  left: 17px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--green2);
  color: var(--green);
  font-size: 11px;
  font-weight: 800;
}

.subject-hub-lesson-card:hover {
  border-color: #a6cbb9;
  transform: translateY(-2px);
  box-shadow: 0 9px 22px rgba(25, 55, 46, .08);
}

.subject-hub-lesson-card:focus-visible {
  outline: 3px solid #70a98d;
  outline-offset: 3px;
}

.subject-hub-lesson-card b {
  display: block;
  width: 100%;
  min-width: 0;
  font-size: 14px;
  line-height: 1.55;
  font-weight: 750;
  overflow-wrap: anywhere;
}

.subject-hub-lesson-card small {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}

/* Lesson section introduction */
.subject-hub-workspace > p.muted {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.65;
}

/* =========================================
   LESSON READER
========================================= */

#subjectHubLessonReader {
  min-width: 0;
  margin-top: 24px;
}

.subject-hub-lesson {
  min-width: 0;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.subject-hub-lesson-meta {
  margin-bottom: 10px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}

.subject-hub-lesson > h2 {
  margin: 0 0 22px;
  color: var(--ink);
  font-size: clamp(23px, 3vw, 30px);
  line-height: 1.3;
}

.subject-hub-lesson > h3 {
  margin: 24px 0 12px;
  font-size: 18px;
  line-height: 1.4;
}

.subject-hub-lesson p {
  margin: 10px 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink);
}

.subject-hub-lesson li {
  margin: 7px 0;
  font-size: 14px;
  line-height: 1.75;
}

.subject-hub-lesson ul {
  padding-left: 22px;
  margin: 10px 0 18px;
}

.subject-hub-lesson-section {
  margin: 22px 0;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: #fff;
}

.subject-hub-lesson-section h3 {
  margin: 0 0 12px;
  font-size: 17px;
  line-height: 1.45;
}

.subject-hub-lesson-section p:first-of-type {
  margin-top: 0;
}

.subject-hub-lesson-section p:last-child {
  margin-bottom: 0;
}

/* Study tip */
.subject-hub-callout {
  margin: 18px 0 22px;
  padding: 16px 18px;
  border-left: 4px solid var(--green);
  border-radius: 9px;
  background: var(--green2);
}

.subject-hub-callout b {
  display: block;
  margin-bottom: 5px;
  color: var(--green);
  font-size: 13px;
}

.subject-hub-callout p {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
}

/* Tables */
.subject-hub-table-wrap {
  width: 100%;
  overflow-x: auto;
  margin: 15px 0;
  border: 1px solid var(--line);
  border-radius: 10px;
}

.subject-hub-table-wrap table {
  width: 100%;
  min-width: 420px;
  border-collapse: collapse;
  font-size: 13px;
}

.subject-hub-table-wrap th,
.subject-hub-table-wrap td {
  padding: 11px 13px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  line-height: 1.6;
}

.subject-hub-table-wrap th {
  background: #f5f8f6;
  font-weight: 750;
}

.subject-hub-table-wrap tr:last-child td {
  border-bottom: 0;
}

/* LET exam reminders */
.subject-hub-traps {
  background: #f8fbf9;
  border-color: #dce9e1;
}

/* =========================================
   LESSON CHECK / QUESTIONS
========================================= */

.subject-hub-lesson-check {
  margin-top: 25px;
  padding: 19px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
}

.subject-hub-lesson-check > h3 {
  margin: 0 0 8px;
  font-size: 19px;
}

.subject-hub-question {
  margin: 17px 0;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fff;
}

.subject-hub-question > b {
  display: block;
  margin-bottom: 13px;
  font-size: 14px;
  line-height: 1.6;
}

.subject-hub-question label {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 9px 0;
  padding: 10px 11px;
  border: 1px solid var(--line);
  border-radius: 9px;
  cursor: pointer;
  font-size: 13px;
  line-height: 1.6;
}

.subject-hub-question label:hover {
  background: #f8fbf9;
  border-color: #a6cbb9;
}

.subject-hub-question label input {
  flex: 0 0 auto;
  margin-top: 4px;
  accent-color: var(--green);
}

.subject-hub-question-feedback {
  margin-top: 12px;
}

.subject-hub-feedback {
  padding: 13px;
  border-radius: 9px;
  font-size: 13px;
  line-height: 1.65;
}

.subject-hub-feedback.good {
  background: #eef8f1;
  border: 1px solid #cce7d4;
}

.subject-hub-feedback.bad {
  background: #fff4f2;
  border: 1px solid #f0d4ce;
}

.subject-hub-feedback p {
  margin: 7px 0;
  font-size: 13px;
}

.subject-hub-feedback ul {
  padding-left: 20px;
  margin: 8px 0 0;
}

.subject-hub-feedback li {
  font-size: 12px;
  margin: 5px 0;
}

.subject-hub-result {
  margin-top: 16px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #f8fbf9;
}

.subject-hub-result > b {
  font-size: 17px;
}

.subject-hub-result p {
  font-size: 13px;
  line-height: 1.65;
}

/* =========================================
   NOTES AND PLACEHOLDERS
========================================= */

.subject-hub-note,
.subject-hub-placeholder {
  margin-top: 15px;
  padding: 13px 15px;
  border-radius: 10px;
  background: #f5f8f6;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
}

.subject-hub-placeholder p {
  margin: 7px 0;
}

#englishAssessmentRoot {
  min-width: 0;
}

/* =========================================
   MOBILE RESPONSIVE DESIGN
========================================= */

@media (max-width: 760px) {

  #page-subjects > .page-heading {
    margin-bottom: 23px;
  }

  .subject-hub-group {
    margin: 24px 0 31px;
  }

  .subject-hub-group-head {
    gap: 12px;
    margin-bottom: 12px;
    padding-bottom: 11px;
  }

  .subject-hub-group-head h2 {
    font-size: 20px;
  }

  .subject-hub-group-head p.muted {
    font-size: 12px;
  }

  .subject-hub-group-icon {
    width: 43px;
    height: 43px;
    font-size: 22px;
  }

  .subject-hub-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .subject-hub-card {
    min-height: 0;
    padding: 15px 16px;
  }

  .subject-hub-card-top b {
    font-size: 15px;
  }

  .subject-hub-card small {
    margin-top: 9px;
  }

  .subject-hub-title {
    padding: 16px;
    margin-bottom: 14px;
  }

  .subject-hub-tools {
    gap: 9px;
    margin: 14px 0;
  }

  .subject-hub-tool {
    min-height: 82px;
    padding: 13px;
  }

  .subject-hub-workspace {
    padding: 15px;
  }

  .subject-hub-workspace h3 {
    font-size: 18px;
  }

  .subject-hub-topic-list {
    grid-template-columns: 1fr;
    gap: 11px;
  }

  .subject-hub-topic {
    min-height: 85px;
    padding: 15px;
  }

  .subject-hub-topic-info b {
    font-size: 13px;
  }

  .subject-hub-lesson-list {
    grid-template-columns: 1fr;
    gap: 11px;
    margin-top: 15px;
  }

  .subject-hub-lesson-card {
    min-height: 96px;
    padding: 15px 15px 14px 58px;
  }

  .subject-hub-lesson-card::before {
    top: 15px;
    left: 14px;
  }

  .subject-hub-lesson-card b {
    font-size: 14px;
  }

  .subject-hub-lesson {
    padding-top: 18px;
  }

  .subject-hub-lesson > h2 {
    font-size: 23px;
  }

  .subject-hub-lesson-section {
    padding: 15px;
    margin: 17px 0;
  }

  .subject-hub-lesson-check {
    padding: 14px;
  }

  .subject-hub-question {
    padding: 13px;
  }
}

@media (max-width: 420px) {

  .subject-hub-group-head h2 {
    font-size: 18px;
  }

  .subject-hub-group-icon {
    width: 40px;
    height: 40px;
  }

  .subject-hub-card-top b {
    font-size: 14px;
  }

  .subject-hub-tools {
    grid-template-columns: 1fr;
  }

  .subject-hub-tool {
    min-height: 72px;
  }

  .subject-hub-lesson-card {
    padding-right: 13px;
  }

  .subject-hub-lesson-card b {
    font-size: 13px;
  }

  .subject-hub-lesson p,
  .subject-hub-lesson li {
    font-size: 13px;
  }
}
/* LET Review Hub — Subject Hub
   Complete shared stylesheet.
   Supports all subject groups and lesson pages.
   Keeps existing colors, borders, and card design. */

/* =========================================
   MAIN SUBJECTS PAGE
========================================= */

#page-subjects {
  max-width: 1180px;
  margin: 0 auto;
}

#page-subjects > .page-heading {
  margin-bottom: 28px;
}

#page-subjects > .page-heading h1 {
  font-size: clamp(28px, 3.5vw, 36px);
  line-height: 1.2;
}

#page-subjects > .page-heading p.muted {
  font-size: 14px;
  line-height: 1.65;
}

/* =========================================
   SUBJECT GROUPS
========================================= */

.subject-hub-group {
  margin: 28px 0 36px;
}

.subject-hub-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 15px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--line);
}

.subject-hub-group-head > div {
  min-width: 0;
}

.subject-hub-group-head .eyebrow {
  margin-bottom: 6px;
}

.subject-hub-group-head h2 {
  margin: 0;
  font-size: clamp(20px, 2.2vw, 24px);
  line-height: 1.3;
}

.subject-hub-group-head p.muted {
  margin: 5px 0 0;
  font-size: 13px;
  line-height: 1.55;
}

.subject-hub-group-icon {
  flex: 0 0 auto;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  padding: 0;
  font-size: 25px;
}

/* =========================================
   SUBJECT CARDS
========================================= */

.subject-hub-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}

.subject-hub-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: space-between;
  min-width: 0;
  min-height: 116px;
  width: 100%;
  padding: 16px 17px;
  border: 1px solid var(--line);
  background: #fff;
  color: var(--ink);
  border-radius: 14px;
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
}

.subject-hub-card:hover {
  border-color: #a6cbb9;
  transform: translateY(-1px);
  box-shadow: 0 10px 25px rgba(25, 55, 46, .09);
}

.subject-hub-card:focus-visible,
.subject-hub-tool:focus-visible {
  outline: 3px solid #70a98d;
  outline-offset: 3px;
}

.subject-hub-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.subject-hub-card-top b {
  display: block;
  min-width: 0;
  font-size: 15px;
  line-height: 1.45;
  font-weight: 750;
}

.subject-hub-card-top span {
  flex: 0 0 auto;
  color: var(--green);
  font-size: 23px;
  line-height: 1;
}

.subject-hub-card small {
  display: inline-block;
  align-self: flex-start;
  margin-top: 12px;
  padding: 3px 8px;
  border-radius: 20px;
  background: var(--green2);
  color: var(--green);
  font-size: 11px;
  font-weight: 750;
}

.subject-hub-status {
  display: block;
  margin-top: 7px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.4;
}

/* =========================================
   INDIVIDUAL SUBJECT PAGE
========================================= */

.subject-hub-back {
  margin-bottom: 17px;
}

.subject-hub-title {
  margin-bottom: 18px;
  padding: 19px 20px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: #fff;
  box-shadow: var(--shadow);
}

.subject-hub-title .eyebrow {
  margin-bottom: 7px;
}

.subject-hub-title h2 {
  font-size: clamp(24px, 3vw, 30px);
  line-height: 1.25;
  margin: 0 0 6px;
}

.subject-hub-title p.muted {
  font-size: 13px;
  line-height: 1.55;
  margin: 0;
}

/* =========================================
   SUBJECT TOOLS
========================================= */

.subject-hub-tools {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 11px;
  margin: 18px 0;
}

.subject-hub-tool {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-width: 0;
  min-height: 90px;
  padding: 15px 16px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: #fff;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: background .15s ease, border-color .15s ease, transform .15s ease;
}

.subject-hub-tool:hover {
  background: #f8fbf9;
  border-color: #a6cbb9;
  transform: translateY(-1px);
}

.subject-hub-tool b {
  font-size: 14px;
  line-height: 1.4;
}

.subject-hub-tool small {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--muted);
  line-height: 1.5;
}

/* =========================================
   SUBJECT WORKSPACE
========================================= */

.subject-hub-workspace {
  min-width: 0;
  padding: 19px;
  border: 1px solid var(--line);
  border-radius: 15px;
  background: #fff;
  box-shadow: var(--shadow);
}

.subject-hub-workspace h3 {
  margin: 0 0 14px;
  font-size: 19px;
  line-height: 1.4;
}

/* =========================================
   INDIVIDUAL SUBTOPIC CARDS
========================================= */

.subject-hub-topic-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;
}

.subject-hub-topic {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
  min-height: 100px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: #fff;
  box-shadow: var(--shadow);
  transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}

.subject-hub-topic:hover {
  border-color: #a6cbb9;
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(25, 55, 46, .07);
}

.subject-hub-topic-number {
  flex: 0 0 36px;
  width: 36px;
  padding: 7px 4px;
  border-radius: 9px;
  background: var(--green2);
  color: var(--green);
  font-size: 12px;
  font-weight: 800;
  text-align: center;
}

.subject-hub-topic-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.subject-hub-topic-info b {
  display: block;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.subject-hub-topic-status {
  display: block;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.4;
}

/* =========================================
   LESSON LIST — ALL SUBJECTS
========================================= */

.subject-hub-lesson-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 20px;
  counter-reset: lesson-card;
}

.subject-hub-lesson-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  min-width: 0;
  min-height: 120px;
  padding: 18px 18px 17px 64px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
  color: var(--ink);
  box-shadow: var(--shadow);
  text-align: left;
  cursor: pointer;
  counter-increment: lesson-card;
  transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease;
}

.subject-hub-lesson-card::before {
  content: counter(lesson-card, decimal-leading-zero);
  position: absolute;
  top: 18px;
  left: 17px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--green2);
  color: var(--green);
  font-size: 11px;
  font-weight: 800;
}

.subject-hub-lesson-card:hover {
  border-color: #a6cbb9;
  transform: translateY(-2px);
  box-shadow: 0 9px 22px rgba(25, 55, 46, .08);
}

.subject-hub-lesson-card:focus-visible {
  outline: 3px solid #70a98d;
  outline-offset: 3px;
}

.subject-hub-lesson-card b {
  display: block;
  width: 100%;
  min-width: 0;
  font-size: 14px;
  line-height: 1.55;
  font-weight: 750;
  overflow-wrap: anywhere;
}

.subject-hub-lesson-card small {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}

/* Lesson section introduction */
.subject-hub-workspace > p.muted {
  margin: 0 0 8px;
  font-size: 13px;
  line-height: 1.65;
}

/* =========================================
   LESSON READER
========================================= */

#subjectHubLessonReader {
  min-width: 0;
  margin-top: 24px;
}

.subject-hub-lesson {
  min-width: 0;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.subject-hub-lesson-meta {
  margin-bottom: 10px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}

.subject-hub-lesson > h2 {
  margin: 0 0 22px;
  color: var(--ink);
  font-size: clamp(23px, 3vw, 30px);
  line-height: 1.3;
}

.subject-hub-lesson > h3 {
  margin: 24px 0 12px;
  font-size: 18px;
  line-height: 1.4;
}

.subject-hub-lesson p {
  margin: 10px 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--ink);
}

.subject-hub-lesson li {
  margin: 7px 0;
  font-size: 14px;
  line-height: 1.75;
}

.subject-hub-lesson ul {
  padding-left: 22px;
  margin: 10px 0 18px;
}

.subject-hub-lesson-section {
  margin: 22px 0;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: #fff;
}

.subject-hub-lesson-section h3 {
  margin: 0 0 12px;
  font-size: 17px;
  line-height: 1.45;
}

.subject-hub-lesson-section p:first-of-type {
  margin-top: 0;
}

.subject-hub-lesson-section p:last-child {
  margin-bottom: 0;
}

/* Study tip */
.subject-hub-callout {
  margin: 18px 0 22px;
  padding: 16px 18px;
  border-left: 4px solid var(--green);
  border-radius: 9px;
  background: var(--green2);
}

.subject-hub-callout b {
  display: block;
  margin-bottom: 5px;
  color: var(--green);
  font-size: 13px;
}

.subject-hub-callout p {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
}

/* Tables */
.subject-hub-table-wrap {
  width: 100%;
  overflow-x: auto;
  margin: 15px 0;
  border: 1px solid var(--line);
  border-radius: 10px;
}

.subject-hub-table-wrap table {
  width: 100%;
  min-width: 420px;
  border-collapse: collapse;
  font-size: 13px;
}

.subject-hub-table-wrap th,
.subject-hub-table-wrap td {
  padding: 11px 13px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  line-height: 1.6;
}

.subject-hub-table-wrap th {
  background: #f5f8f6;
  font-weight: 750;
}

.subject-hub-table-wrap tr:last-child td {
  border-bottom: 0;
}

/* LET exam reminders */
.subject-hub-traps {
  background: #f8fbf9;
  border-color: #dce9e1;
}

/* =========================================
   LESSON CHECK / QUESTIONS
========================================= */

.subject-hub-lesson-check {
  margin-top: 25px;
  padding: 19px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
}

.subject-hub-lesson-check > h3 {
  margin: 0 0 8px;
  font-size: 19px;
}

.subject-hub-question {
  margin: 17px 0;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #fff;
}

.subject-hub-question > b {
  display: block;
  margin-bottom: 13px;
  font-size: 14px;
  line-height: 1.6;
}

.subject-hub-question label {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 9px 0;
  padding: 10px 11px;
  border: 1px solid var(--line);
  border-radius: 9px;
  cursor: pointer;
  font-size: 13px;
  line-height: 1.6;
}

.subject-hub-question label:hover {
  background: #f8fbf9;
  border-color: #a6cbb9;
}

.subject-hub-question label input {
  flex: 0 0 auto;
  margin-top: 4px;
  accent-color: var(--green);
}

.subject-hub-question-feedback {
  margin-top: 12px;
}

.subject-hub-feedback {
  padding: 13px;
  border-radius: 9px;
  font-size: 13px;
  line-height: 1.65;
}

.subject-hub-feedback.good {
  background: #eef8f1;
  border: 1px solid #cce7d4;
}

.subject-hub-feedback.bad {
  background: #fff4f2;
  border: 1px solid #f0d4ce;
}

.subject-hub-feedback p {
  margin: 7px 0;
  font-size: 13px;
}

.subject-hub-feedback ul {
  padding-left: 20px;
  margin: 8px 0 0;
}

.subject-hub-feedback li {
  font-size: 12px;
  margin: 5px 0;
}

.subject-hub-result {
  margin-top: 16px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #f8fbf9;
}

.subject-hub-result > b {
  font-size: 17px;
}

.subject-hub-result p {
  font-size: 13px;
  line-height: 1.65;
}

/* =========================================
   NOTES AND PLACEHOLDERS
========================================= */

.subject-hub-note,
.subject-hub-placeholder {
  margin-top: 15px;
  padding: 13px 15px;
  border-radius: 10px;
  background: #f5f8f6;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.65;
}

.subject-hub-placeholder p {
  margin: 7px 0;
}

#englishAssessmentRoot {
  min-width: 0;
}

/* =========================================
   MOBILE RESPONSIVE DESIGN
========================================= */

@media (max-width: 760px) {

  #page-subjects > .page-heading {
    margin-bottom: 23px;
  }

  .subject-hub-group {
    margin: 24px 0 31px;
  }

  .subject-hub-group-head {
    gap: 12px;
    margin-bottom: 12px;
    padding-bottom: 11px;
  }

  .subject-hub-group-head h2 {
    font-size: 20px;
  }

  .subject-hub-group-head p.muted {
    font-size: 12px;
  }

  .subject-hub-group-icon {
    width: 43px;
    height: 43px;
    font-size: 22px;
  }

  .subject-hub-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .subject-hub-card {
    min-height: 0;
    padding: 15px 16px;
  }

  .subject-hub-card-top b {
    font-size: 15px;
  }

  .subject-hub-card small {
    margin-top: 9px;
  }

  .subject-hub-title {
    padding: 16px;
    margin-bottom: 14px;
  }

  .subject-hub-tools {
    gap: 9px;
    margin: 14px 0;
  }

  .subject-hub-tool {
    min-height: 82px;
    padding: 13px;
  }

  .subject-hub-workspace {
    padding: 15px;
  }

  .subject-hub-workspace h3 {
    font-size: 18px;
  }

  .subject-hub-topic-list {
    grid-template-columns: 1fr;
    gap: 11px;
  }

  .subject-hub-topic {
    min-height: 85px;
    padding: 15px;
  }

  .subject-hub-topic-info b {
    font-size: 13px;
  }

  .subject-hub-lesson-list {
    grid-template-columns: 1fr;
    gap: 11px;
    margin-top: 15px;
  }

  .subject-hub-lesson-card {
    min-height: 96px;
    padding: 15px 15px 14px 58px;
  }

  .subject-hub-lesson-card::before {
    top: 15px;
    left: 14px;
  }

  .subject-hub-lesson-card b {
    font-size: 14px;
  }

  .subject-hub-lesson {
    padding-top: 18px;
  }

  .subject-hub-lesson > h2 {
    font-size: 23px;
  }

  .subject-hub-lesson-section {
    padding: 15px;
    margin: 17px 0;
  }

  .subject-hub-lesson-check {
    padding: 14px;
  }

  .subject-hub-question {
    padding: 13px;
  }
}

@media (max-width: 420px) {

  .subject-hub-group-head h2 {
    font-size: 18px;
  }

  .subject-hub-group-icon {
    width: 40px;
    height: 40px;
  }

  .subject-hub-card-top b {
    font-size: 14px;
  }

  .subject-hub-tools {
    grid-template-columns: 1fr;
  }

  .subject-hub-tool {
    min-height: 72px;
  }

  .subject-hub-lesson-card {
    padding-right: 13px;
  }

  .subject-hub-lesson-card b {
    font-size: 13px;
  }

  .subject-hub-lesson p,
  .subject-hub-lesson li {
    font-size: 13px;
  }
}
