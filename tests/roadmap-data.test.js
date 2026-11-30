"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const dataPath = path.join(__dirname, "..", "js", "data.js");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(dataPath, "utf8"), sandbox, { filename: dataPath });
const roadmap = sandbox.window.HTB_ROADMAP;

function assertUnique(values, label) {
  assert.equal(new Set(values).size, values.length, `${label} must be unique`);
}

test("roadmap exposes its expected phases and learning paths", () => {
  assert.equal(roadmap.PHASES.length, 8);
  assert.equal(roadmap.TOPICS.length, 55);
  assert.ok(roadmap.PATHS.length > 0);
  assertUnique(roadmap.PHASES.map((phase) => phase.id), "phase IDs");
  assertUnique(roadmap.TOPICS.map((topic) => topic.id), "topic IDs");
  assertUnique(roadmap.TOPICS.map((topic) => topic.title), "topic titles");
});

test("every topic has valid phase, difficulty, path, practice, and resources", () => {
  const phaseIds = new Set(roadmap.PHASES.map((phase) => phase.id));
  const paths = new Set(roadmap.PATHS);

  for (const topic of roadmap.TOPICS) {
    assert.ok(phaseIds.has(topic.phase), `${topic.title}: unknown phase ${topic.phase}`);
    assert.ok(["Beginner", "Intermediate"].includes(topic.difficulty), `${topic.title}: invalid difficulty`);
    assert.ok(Array.isArray(topic.paths) && topic.paths.length > 0, `${topic.title}: at least one path is required`);
    for (const learningPath of topic.paths) {
      assert.ok(paths.has(learningPath), `${topic.title}: unknown learning path ${learningPath}`);
    }
    assert.ok(topic.what.trim(), `${topic.title}: missing learning description`);
    assert.ok(topic.why.trim(), `${topic.title}: missing rationale`);
    assert.ok(Array.isArray(topic.practice) && topic.practice.length > 0, `${topic.title}: practice task is required`);
    assert.ok(Array.isArray(topic.resources) && topic.resources.length > 0, `${topic.title}: at least one resource is required`);
  }
});

test("all prerequisites refer to existing topics", () => {
  const titles = new Set(roadmap.TOPICS.map((topic) => topic.title));
  for (const topic of roadmap.TOPICS) {
    for (const prerequisite of topic.prereqs) {
      assert.ok(titles.has(prerequisite), `${topic.title}: unknown prerequisite ${prerequisite}`);
    }
  }
});

test("all topic and resource links use HTTPS and approved resource labels", () => {
  const resources = [
    ...roadmap.TOPICS.flatMap((topic) => topic.resources),
    ...roadmap.RESOURCES.flatMap((group) => group.items),
  ];
  for (const resource of resources) {
    assert.equal(resource.kind === "official" || resource.kind === "community", true, `${resource.name}: invalid resource label`);
    assert.equal(new URL(resource.url).protocol, "https:", `${resource.name}: link should use HTTPS`);
  }
});
