/* Compatibility adapter: connects the expanded Phase 1 curriculum map
   to the current LET Review Hub app without replacing lessons or questions. */
(() => {
  const source = window.LET_REVIEW_CURRICULUM;
  if (!source || !Array.isArray(source.subjects)) {
    console.error("LET Review Hub: expanded curriculum data was not found.");
    return;
  }

  // The current app expects: [{ area, name, topics: [topic title, ...] }]
  window.CURRICULUM = source.subjects.map(subject => ({
    area: subject.group,
    name: subject.name,
    topics: (subject.topics || []).map(topic => topic.title)
  }));

  console.info(
    `LET Review Hub: connected ${window.CURRICULUM.length} subject groupings and ` +
    `${window.CURRICULUM.reduce((n, s) => n + s.topics.length, 0)} topics.`
  );
})();
