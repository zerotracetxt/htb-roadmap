"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8"), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(root, "js/achievements.js"), "utf8"), sandbox);
const roadmap = sandbox.window.HTB_ROADMAP;
const { getBadges } = sandbox.window.HTB_ROADMAP_ACHIEVEMENTS;

function badgesFor(ids) {
  return JSON.parse(JSON.stringify(getBadges(roadmap, ids)));
}

test("achievement badges are unique and cover milestones, phases, and learning paths", () => {
  const badges = badgesFor([]);
  assert.equal(new Set(badges.map((badge) => badge.id)).size, badges.length);
  assert.equal(badges.filter((badge) => badge.category === "Milestone").length, 5);
  assert.equal(badges.filter((badge) => badge.category === "Phase mastery").length, roadmap.PHASES.length);
  assert.equal(badges.filter((badge) => badge.category === "Learning path").length, roadmap.PATHS.length);
  assert.equal(badges.filter((badge) => badge.earned).length, 0);
});

test("first-topic and percentage milestone badges unlock at their exact thresholds", () => {
  const firstId = roadmap.TOPICS[0].id;
  assert.equal(badgesFor([firstId]).find((badge) => badge.id === "first-topic").earned, true);
  const quarterThreshold = Math.ceil(roadmap.TOPICS.length * 0.25);
  const ids = roadmap.TOPICS.slice(0, quarterThreshold).map((topic) => topic.id);
  assert.equal(badgesFor(ids).find((badge) => badge.id === "quarter-way").earned, true);
  assert.equal(badgesFor(ids.slice(0, quarterThreshold - 1)).find((badge) => badge.id === "quarter-way").earned, false);
  assert.equal(badgesFor(roadmap.TOPICS.map((topic) => topic.id)).find((badge) => badge.id === "roadmap-finisher").earned, true);
});

test("phase and learning-path badges require every topic in that group", () => {
  const phase = roadmap.PHASES[0];
  const phaseTopics = roadmap.TOPICS.filter((topic) => topic.phase === phase.id);
  const phaseBadgeId = `phase-${phase.id}`;
  assert.equal(badgesFor(phaseTopics.map((topic) => topic.id)).find((badge) => badge.id === phaseBadgeId).earned, true);
  assert.equal(badgesFor(phaseTopics.slice(0, -1).map((topic) => topic.id)).find((badge) => badge.id === phaseBadgeId).earned, false);

  const path = roadmap.PATHS[0];
  const pathTopics = roadmap.TOPICS.filter((topic) => topic.paths.includes(path));
  const pathBadgeId = `path-${path.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
  assert.equal(badgesFor(pathTopics.map((topic) => topic.id)).find((badge) => badge.id === pathBadgeId).earned, true);
  assert.equal(badgesFor(pathTopics.slice(0, -1).map((topic) => topic.id)).find((badge) => badge.id === pathBadgeId).earned, false);
});
