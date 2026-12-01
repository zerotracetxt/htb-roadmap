"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8"), sandbox);
const roadmap = sandbox.window.HTB_ROADMAP;
const topicById = new Map(roadmap.TOPICS.map((topic) => [topic.id, topic]));
const topicByTitle = new Map(roadmap.TOPICS.map((topic) => [topic.title, topic]));

test("all topics have valid, bounded study-time estimates and beginner flags", () => {
  for (const topic of roadmap.TOPICS) {
    assert.equal(typeof topic.recommendedStart, "boolean", `${topic.title}: recommendedStart must be boolean`);
    assert.ok(topic.estimatedMinutes && Number.isInteger(topic.estimatedMinutes.min), `${topic.title}: min estimate must be an integer`);
    assert.ok(Number.isInteger(topic.estimatedMinutes.max), `${topic.title}: max estimate must be an integer`);
    assert.ok(topic.estimatedMinutes.min > 0, `${topic.title}: estimate must be positive`);
    assert.ok(topic.estimatedMinutes.max >= topic.estimatedMinutes.min, `${topic.title}: max estimate must be at least min`);
    assert.ok(topic.estimatedMinutes.max <= 480, `${topic.title}: a single topic should not exceed eight estimated hours`);
    if (topic.recommendedStart) assert.equal(topic.difficulty, "Beginner", `${topic.title}: only beginner topics may be recommended as a start`);
  }
  assert.ok(roadmap.TOPICS.some((topic) => topic.recommendedStart), "at least one beginner entry point should be marked");
});

test("Academy mappings use official verified pages and disclose unverified topics", () => {
  const allowedStatuses = new Set(["direct_match", "related_match", "no_direct_match", "unverified"]);
  for (const topic of roadmap.TOPICS) {
    const mapping = topic.academy;
    assert.ok(mapping, `${topic.title}: Academy mapping status is required`);
    assert.ok(allowedStatuses.has(mapping.status), `${topic.title}: unsupported Academy mapping status`);
    assert.ok(Array.isArray(mapping.modules), `${topic.title}: modules must be an array`);
    assert.ok(mapping.verificationNote.trim(), `${topic.title}: explain the verification result`);

    if (mapping.status === "unverified") {
      assert.equal(mapping.checkedOn, null, `${topic.title}: do not invent a verification date`);
      assert.equal(mapping.evidenceUrl, null, `${topic.title}: do not imply there is verification evidence`);
      assert.equal(mapping.modules.length, 0, `${topic.title}: do not assert unverified module links`);
      continue;
    }

    assert.match(mapping.checkedOn, /^\d{4}-\d{2}-\d{2}$/, `${topic.title}: use YYYY-MM-DD verification dates`);
    assert.match(mapping.evidenceUrl, /^https:\/\/academy\.hackthebox\.com\//, `${topic.title}: evidence must be on the official Academy domain`);
    const evidenceUrl = new URL(mapping.evidenceUrl);
    assert.equal(evidenceUrl.hostname, "academy.hackthebox.com");
    if (mapping.status === "no_direct_match") {
      assert.equal(mapping.modules.length, 0, `${topic.title}: no-direct-match records must not list modules`);
    } else {
      assert.ok(mapping.modules.length > 0, `${topic.title}: matched topics need at least one verified module`);
    }
    for (const module of mapping.modules) {
      assert.ok(module.title.trim(), `${topic.title}: module title is required`);
      assert.equal(new URL(module.url).hostname, "academy.hackthebox.com", `${topic.title}: module URL must use the official domain`);
      assert.ok(["direct", "partial"].includes(module.relationship), `${topic.title}: module relationship must be direct or partial`);
    }
    if (mapping.status === "direct_match") {
      assert.ok(mapping.modules.some((module) => module.relationship === "direct"), `${topic.title}: direct match needs a directly covering module`);
    }
  }
  assert.ok(roadmap.TOPICS.some((topic) => topic.academy.status !== "unverified"), "include at least one evidence-backed mapping");
});

test("prerequisite references are unique, non-self, and form an acyclic graph", () => {
  const visiting = new Set();
  const visited = new Set();
  function visit(topic) {
    if (visited.has(topic.id)) return;
    assert.equal(visiting.has(topic.id), false, `${topic.title}: prerequisite cycle detected`);
    visiting.add(topic.id);
    for (const title of topic.prereqs) {
      const prerequisite = topicByTitle.get(title);
      assert.ok(prerequisite, `${topic.title}: missing prerequisite topic ${title}`);
      assert.notEqual(prerequisite.id, topic.id, `${topic.title}: cannot require itself`);
      visit(prerequisite);
    }
    visiting.delete(topic.id);
    visited.add(topic.id);
  }
  for (const topic of roadmap.TOPICS) {
    assert.equal(new Set(topic.prereqs).size, topic.prereqs.length, `${topic.title}: duplicate prerequisite`);
    visit(topic);
  }
});

test("career routes contain known unique IDs and put in-route prerequisites first", () => {
  assert.ok(roadmap.CAREER_PATHS.length >= 3, "include multiple role-specific learning routes");
  assert.equal(new Set(roadmap.CAREER_PATHS.map((route) => route.id)).size, roadmap.CAREER_PATHS.length);
  for (const route of roadmap.CAREER_PATHS) {
    assert.ok(route.title.trim() && route.description.trim(), `${route.id}: title and description are required`);
    assert.ok(route.topicIds.length > 0, `${route.id}: route must include topics`);
    assert.equal(new Set(route.topicIds).size, route.topicIds.length, `${route.id}: duplicate topic ID`);
    const position = new Map(route.topicIds.map((id, index) => [id, index]));
    for (const id of route.topicIds) {
      const topic = topicById.get(id);
      assert.ok(topic, `${route.id}: unknown topic ID ${id}`);
      for (const prerequisiteTitle of topic.prereqs) {
        const prerequisite = topicByTitle.get(prerequisiteTitle);
        if (position.has(prerequisite.id)) {
          assert.ok(position.get(prerequisite.id) < position.get(id), `${route.id}: ${prerequisite.title} must appear before ${topic.title}`);
        }
      }
    }
  }
});

test("the interface contains all required controls referenced by the application", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const id of ["careerPathGrid", "printRoadmapBtn", "printSummaryTotals", "printPhaseGrid", "topicDialog", "dialogContent", "academyCoverageSummary", "faq"]) {
    assert.match(html, new RegExp(`\\bid=[\"']${id}[\"']`), `index.html: missing #${id}`);
  }
});
