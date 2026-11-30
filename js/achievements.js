/*
 * HTB Roadmap — achievements
 * Pure badge calculation based on the roadmap data and completed topic IDs.
 */
(function () {
  "use strict";

  function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function initials(value) {
    return value
      .split(/[^a-z0-9]+/i)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 3)
      .toUpperCase();
  }

  function getBadges(roadmap, completedTopicIds) {
    const completed = new Set(completedTopicIds);
    const total = roadmap.TOPICS.length;
    const completedCount = roadmap.TOPICS.filter((topic) => completed.has(topic.id)).length;
    const milestones = [
      { id: "first-topic", title: "First foothold", mark: ">_", threshold: 1, percent: null },
      { id: "quarter-way", title: "Quarter way", mark: "25%", threshold: 25, percent: 25 },
      { id: "halfway", title: "Halfway there", mark: "50%", threshold: 50, percent: 50 },
      { id: "three-quarters", title: "Deep dive", mark: "75%", threshold: 75, percent: 75 },
      { id: "roadmap-finisher", title: "Roadmap finisher", mark: "100%", threshold: 100, percent: 100 },
    ].map((item) => {
      const required = item.percent === null ? 1 : Math.ceil((total * item.percent) / 100);
      return {
        id: item.id,
        category: "Milestone",
        title: item.title,
        mark: item.mark,
        description: item.percent === null
          ? "Complete your first topic."
          : `Complete at least ${required} of ${total} topics (${item.percent}%).`,
        earned: total > 0 && completedCount >= required,
      };
    });

    const phases = roadmap.PHASES
      .map((phase) => {
        const topics = roadmap.TOPICS.filter((topic) => topic.phase === phase.id);
        if (topics.length === 0) return null;
        const done = topics.filter((topic) => completed.has(topic.id)).length;
        return {
          id: `phase-${slugify(phase.id)}`,
          category: "Phase mastery",
          title: `Phase ${String(phase.number).padStart(2, "0")} cleared`,
          mark: String(phase.number).padStart(2, "0"),
          description: `Complete all ${topics.length} topics in ${phase.title}.`,
          earned: done === topics.length,
        };
      })
      .filter(Boolean);

    const paths = roadmap.PATHS
      .map((path) => {
        const topics = roadmap.TOPICS.filter((topic) => topic.paths.includes(path));
        if (topics.length === 0) return null;
        const done = topics.filter((topic) => completed.has(topic.id)).length;
        return {
          id: `path-${slugify(path)}`,
          category: "Learning path",
          title: `${path} specialist`,
          mark: initials(path),
          description: `Complete all ${topics.length} topics tagged ${path}.`,
          earned: done === topics.length,
        };
      })
      .filter(Boolean);

    return [...milestones, ...phases, ...paths];
  }

  window.HTB_ROADMAP_ACHIEVEMENTS = { getBadges };
})();
