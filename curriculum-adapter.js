/* Converts the detailed master curriculum into the lightweight structure used by the app. */
(() => {
 const source = window.LET_REVIEW_CURRICULUM;
 if (!source || !Array.isArray(source.subjects)) { console.error("LET curriculum data is missing or invalid."); window.CURRICULUM = []; return; }
 window.CURRICULUM = source.subjects.map(s => ({ area:s.group, name:s.name, topics:(s.topics||[]).map(t => typeof t === "string" ? t : t.title).filter(Boolean) }));
})();
