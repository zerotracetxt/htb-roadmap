/*
 * HTB Roadmap — application logic
 * Vanilla JavaScript. Renders the content from data.js and manages progress,
 * search, filters, the topic dialog and mobile navigation.
 */
(function () {
  "use strict";

  const DATA = window.HTB_ROADMAP;
  if (!DATA) {
    console.error("HTB Roadmap: data.js did not load.");
    return;
  }
  const BADGES = window.HTB_ROADMAP_ACHIEVEMENTS;
  if (!BADGES) {
    console.error("HTB Roadmap: achievements.js did not load.");
    return;
  }

  const STORAGE_KEY = "htb-roadmap:progress:v1";
  const THEME_KEY = "htb-roadmap:theme:v1";
  const PROGRESS_FORMAT = "htb-roadmap-progress";
  const PROGRESS_VERSION = 1;
  const knownTopicIds = new Set(DATA.TOPICS.map((topic) => topic.id));

  const state = {
    done: loadProgress(),
    query: "",
    difficulty: "all",
    path: "all",
    hideDone: false,
    careerPath: "all",
  };

  const els = {
    statTopics: document.getElementById("statTopics"),
    statDone: document.getElementById("statDone"),
    statPercent: document.getElementById("statPercent"),
    themeToggle: document.getElementById("themeToggle"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    badgeSummary: document.getElementById("badgeSummary"),
    badgesGrid: document.getElementById("badgesGrid"),
    progressBar: document.getElementById("progressBar"),
    progressFill: document.getElementById("progressFill"),
    startList: document.getElementById("startList"),
    searchInput: document.getElementById("searchInput"),
    difficultyFilter: document.getElementById("difficultyFilter"),
    pathFilter: document.getElementById("pathFilter"),
    hideDone: document.getElementById("hideDone"),
    resetBtn: document.getElementById("resetBtn"),
    exportProgressBtn: document.getElementById("exportProgressBtn"),
    importProgressBtn: document.getElementById("importProgressBtn"),
    importProgressFile: document.getElementById("importProgressFile"),
    progressMessage: document.getElementById("progressMessage"),
    nextTopic: document.getElementById("nextTopic"),
    resultCount: document.getElementById("resultCount"),
    roadmapBody: document.getElementById("roadmapBody"),
    academyCoverageSummary: document.getElementById("academyCoverageSummary"),
    careerPathGrid: document.getElementById("careerPathGrid"),
    printRoadmapBtn: document.getElementById("printRoadmapBtn"),
    printSummaryTotals: document.getElementById("printSummaryTotals"),
    printPhaseGrid: document.getElementById("printPhaseGrid"),
    emptyState: document.getElementById("emptyState"),
    resourceGrid: document.getElementById("resourceGrid"),
    navToggle: document.getElementById("navToggle"),
    siteNav: document.getElementById("siteNav"),
    dialog: document.getElementById("topicDialog"),
    dialogContent: document.getElementById("dialogContent"),
  };

  const topicById = new Map(DATA.TOPICS.map((t) => [t.id, t]));
  const topicByTitle = new Map(DATA.TOPICS.map((t) => [t.title, t]));
  let dialogReturnFocus = null;

  /* ---------- Utilities ---------- */

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function applyTheme(theme, persist = true) {
    const selected = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = selected;
    const light = selected === "light";
    els.themeToggle.setAttribute("aria-pressed", String(light));
    els.themeToggle.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
    els.themeToggle.querySelector(".theme-toggle-label").textContent = light ? "Dark mode" : "Light mode";
    els.themeToggle.querySelector(".theme-toggle-icon").textContent = light ? "☾" : "◐";
    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, selected);
      } catch (err) {
        // Theme still changes for this session when storage is unavailable.
      }
    }
  }

  function loadTheme() {
    let saved = "dark";
    try {
      saved = window.localStorage.getItem(THEME_KEY) || "dark";
    } catch (err) {
      // Keep the default theme if storage is unavailable.
    }
    applyTheme(saved, false);
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed)
        ? parsed.filter((id) => typeof id === "string" && knownTopicIds.has(id))
        : []);
    } catch (err) {
      return new Set();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.done]));
    } catch (err) {
      // Storage may be unavailable (private mode, blocked). Progress still works for this session.
    }
  }

  function setProgressMessage(message, status = "success") {
    els.progressMessage.textContent = message;
    els.progressMessage.dataset.state = status;
  }

  function exportProgress() {
    const backup = {
      format: PROGRESS_FORMAT,
      version: PROGRESS_VERSION,
      exportedAt: new Date().toISOString(),
      completedTopicIds: DATA.TOPICS.filter((topic) => isDone(topic.id)).map((topic) => topic.id),
    };
    const blob = new Blob([`${JSON.stringify(backup, null, 2)}\n`], { type: "application/json" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `htb-roadmap-progress-${backup.exportedAt.slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    setProgressMessage(`Exported progress for ${backup.completedTopicIds.length} completed topics.`);
  }

  async function importProgress(file) {
    if (file.size > 1024 * 1024) throw new Error("File is too large.");
    const backup = JSON.parse(await file.text());
    if (
      !backup ||
      backup.format !== PROGRESS_FORMAT ||
      backup.version !== PROGRESS_VERSION ||
      !Array.isArray(backup.completedTopicIds) ||
      backup.completedTopicIds.some((id) => typeof id !== "string")
    ) {
      throw new Error("Invalid progress backup.");
    }

    const importedIds = new Set(backup.completedTopicIds.filter((id) => knownTopicIds.has(id)));
    const earnedBefore = new Set(BADGES.getBadges(DATA, state.done).filter((badge) => badge.earned).map((badge) => badge.id));
    const skippedCount = backup.completedTopicIds.filter((id) => !knownTopicIds.has(id)).length;
    if (backup.completedTopicIds.length > 0 && importedIds.size === 0) {
      throw new Error("Backup contains no topic IDs from this roadmap.");
    }
    if (state.done.size > 0 && !window.confirm("Importing this backup will replace the progress saved in this browser. Continue?")) {
      setProgressMessage("Import cancelled. Your current progress was kept.", "info");
      return;
    }

    state.done = importedIds;
    saveProgress();
    updateStats();
    renderRoadmap();
    const skippedNote = skippedCount ? ` Ignored ${skippedCount} unknown topic IDs.` : "";
    const newlyEarned = BADGES.getBadges(DATA, state.done)
      .filter((badge) => badge.earned && !earnedBefore.has(badge.id));
    const badgeNote = newlyEarned.length ? ` Badges unlocked: ${newlyEarned.map((badge) => badge.title).join(", ")}.` : "";
    setProgressMessage(`Imported ${state.done.size} completed topics.${skippedNote}${badgeNote}`, newlyEarned.length ? "badge" : "success");
  }

  function isDone(id) {
    return state.done.has(id);
  }

  function setDone(id, value) {
    const wasDone = isDone(id);
    if (wasDone === value) return;
    const earnedBefore = new Set(BADGES.getBadges(DATA, state.done).filter((badge) => badge.earned).map((badge) => badge.id));
    if (value) {
      state.done.add(id);
    } else {
      state.done.delete(id);
    }
    saveProgress();
    updateStats();
    refreshNodeStates(id);
    renderPhaseMeters();
    const newlyEarned = BADGES.getBadges(DATA, state.done)
      .filter((badge) => badge.earned && !earnedBefore.has(badge.id));
    if (newlyEarned.length) {
      setProgressMessage(`Badge${newlyEarned.length === 1 ? "" : "s"} unlocked: ${newlyEarned.map((badge) => badge.title).join(", ")}!`, "badge");
    }
  }

  function doneCount() {
    let count = 0;
    DATA.TOPICS.forEach((t) => {
      if (isDone(t.id)) count += 1;
    });
    return count;
  }

  function formatEstimate(range) {
    const minHours = range.min / 60;
    const maxHours = range.max / 60;
    const format = (hours) => Number.isInteger(hours) ? String(hours) : String(Number(hours.toFixed(1)));
    return `${format(minHours)}–${format(maxHours)} h`;
  }
  function careerPathEstimate(path) {
    return path.topicIds.reduce((total, id) => {
      const topic = topicById.get(id);
      return topic
        ? { min: total.min + topic.estimatedMinutes.min, max: total.max + topic.estimatedMinutes.max }
        : total;
    }, { min: 0, max: 0 });
  }
  function renderCareerPaths() {
    els.careerPathGrid.innerHTML = DATA.CAREER_PATHS.map((path) => {
      const active = state.careerPath === path.id;
      return `<article class="career-path-card${active ? " is-active" : ""}">
        <div class="career-path-card-heading"><h4>${esc(path.title)}</h4><span>${path.topicIds.length} topics · ${formatEstimate(careerPathEstimate(path))}</span></div>
        <p>${esc(path.description)}</p>
        <button class="btn btn-ghost career-path-button" type="button" data-career-path="${esc(path.id)}" aria-pressed="${active}">${active ? "Selected · show all topics" : "Follow this route"}</button>
      </article>`;
    }).join("");
  }
  function renderPrintSummary() {
    const totalMin = DATA.TOPICS.reduce((sum, topic) => sum + topic.estimatedMinutes.min, 0);
    const totalMax = DATA.TOPICS.reduce((sum, topic) => sum + topic.estimatedMinutes.max, 0);
    els.printSummaryTotals.textContent = `${DATA.TOPICS.length} topics · ${DATA.PHASES.length} phases · ${formatEstimate({min:totalMin,max:totalMax})} total study time`;
    els.printPhaseGrid.innerHTML = DATA.PHASES.map((phase) => {
      const topics = DATA.TOPICS.filter((topic) => topic.phase === phase.id);
      return `<article class="print-phase"><h3>${String(phase.number).padStart(2, "0")} · ${esc(phase.title)}</h3><ul>${topics.map((topic) => `<li>${esc(topic.title)}</li>`).join("")}</ul></article>`;
    }).join("");
  }

  function renderAcademyCoverageSummary() {
    const verified = DATA.TOPICS.filter((topic) => topic.academy && topic.academy.status !== "unverified").length;
    const unverified = DATA.TOPICS.length - verified;
    els.academyCoverageSummary.textContent = `${verified} of ${DATA.TOPICS.length} topics have verified HTB Academy mapping data; ${unverified} are not verified yet. Unverified topics have no asserted Academy module links.`;
  }

  /* ---------- Static sections ---------- */

  function renderStartHere() {
    els.startList.innerHTML = DATA.START_HERE.map((step) => `<li>${esc(step)}</li>`).join("");
  }

  function renderResources() {
    els.resourceGrid.innerHTML = DATA.RESOURCES.map((group) => {
      const items = group.items
        .map((item) => {
          const kindLabel = item.kind === "official" ? "official" : "community";
          const kindClass = item.kind === "official" ? "kind kind-official" : "kind";
          return `
            <li>
              <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.name)}</a><span class="${kindClass}">${kindLabel}</span>
              <small>${esc(item.note)}</small>
            </li>`;
        })
        .join("");
      return `
        <article class="resource-card">
          <h3>${esc(group.category)}</h3>
          <ul class="resource-list">${items}</ul>
        </article>`;
    }).join("");
  }

  function renderPathOptions() {
    const options = DATA.PATHS.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join("");
    els.pathFilter.insertAdjacentHTML("beforeend", options);
  }

  /* ---------- Stats ---------- */

  function updateStats() {
    const total = DATA.TOPICS.length;
    const done = doneCount();
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);

    els.statTopics.textContent = String(total);
    els.statDone.textContent = String(done);
    els.statPercent.textContent = `${percent}%`;
    els.progressFill.style.width = `${percent}%`;
    els.progressBar.setAttribute("aria-valuenow", String(percent));
    renderNextRecommendation();
    renderBadges();
  }

  function renderBadges() {
    const badges = BADGES.getBadges(DATA, state.done);
    const earned = badges.filter((badge) => badge.earned).length;
    els.badgeSummary.textContent = `${earned} of ${badges.length} badges earned.`;
    els.badgesGrid.innerHTML = badges.map((badge) => `
      <article class="badge-card${badge.earned ? " is-earned" : " is-locked"}" aria-label="${esc(badge.title)}: ${badge.earned ? "earned" : "locked"}">
        <span class="badge-mark" aria-hidden="true">${esc(badge.mark)}</span>
        <div class="badge-copy">
          <p class="badge-category">${esc(badge.category)}</p>
          <h3>${esc(badge.title)}</h3>
          <p class="badge-description">${esc(badge.description)}</p>
        </div>
        <span class="badge-state">${badge.earned ? "Earned" : "Locked"}</span>
      </article>`).join("");
  }

  function renderNextRecommendation() {
    const selectedCareer = DATA.CAREER_PATHS.find((path) => path.id === state.careerPath);
    const routeTopics = selectedCareer ? new Set(selectedCareer.topicIds) : null;
    const next = DATA.TOPICS.find((topic) => (!routeTopics || routeTopics.has(topic.id)) && !isDone(topic.id));
    if (!next) {
      const completionTitle = selectedCareer
        ? `You have completed every topic in ${selectedCareer.title}.`
        : "You have completed every topic.";
      const completionLabel = selectedCareer ? "Career route complete" : "Roadmap complete";
      els.nextTopic.innerHTML = `
        <article class="next-topic-card">
          <div class="next-topic-main">
            <p class="next-topic-label">${esc(completionLabel)}</p>
            <h3>${esc(completionTitle)}</h3>
            <p class="next-topic-summary">Keep practising in authorised labs and revisit any topic whenever you need a refresher.</p>
          </div>
        </article>`;
      return;
    }

    const phase = DATA.PHASES.find((item) => item.id === next.phase);
    els.nextTopic.innerHTML = `
      <article class="next-topic-card">
        <div class="next-topic-main">
          <p class="next-topic-label">Suggested next topic</p>
          <h3>${esc(next.title)}</h3>
          <p class="next-topic-meta">Phase ${phase.number} · ${esc(next.difficulty)} · ${formatEstimate(next.estimatedMinutes)}</p>
          <p class="next-topic-summary">${esc(next.what)}</p>
        </div>
        <button class="btn btn-primary next-topic-action" type="button" data-next-topic="${esc(next.id)}">View topic</button>
      </article>`;
  }

  /* ---------- Filtering ---------- */

  function matchesFilters(topic) {
    if (state.difficulty !== "all" && topic.difficulty !== state.difficulty) return false;
    if (state.path !== "all" && !topic.paths.includes(state.path)) return false;
    if (state.careerPath !== "all") {
      const career = DATA.CAREER_PATHS.find((path) => path.id === state.careerPath);
      if (!career || !career.topicIds.includes(topic.id)) return false;
    }
    if (state.hideDone && isDone(topic.id)) return false;

    if (state.query) {
      const haystack = [
        topic.title,
        topic.what,
        topic.why,
        topic.difficulty,
        topic.paths.join(" "),
        topic.practice.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      const terms = state.query.toLowerCase().split(/\s+/).filter(Boolean);
      return terms.every((term) => haystack.includes(term));
    }
    return true;
  }

  /* ---------- Roadmap rendering ---------- */

  function phaseTopics(phaseId) {
    return DATA.TOPICS.filter((t) => t.phase === phaseId);
  }

  function renderNode(topic) {
    const done = isDone(topic.id);
    const diffClass = topic.difficulty === "Beginner" ? "chip-beginner" : "chip-intermediate";
    const recommended = topic.recommendedStart ? `<span class="chip chip-recommended">Recommended start</span>` : "";
    const timeChip = `<span class="chip chip-time">${formatEstimate(topic.estimatedMinutes)}</span>`;
    const pathChips = topic.paths
      .slice(0, 2)
      .map((p) => `<span class="chip chip-path">${esc(p)}</span>`)
      .join("");
    const checkId = `check-${topic.id}`;

    return `
      <li class="node${done ? " is-done" : ""}" data-topic="${esc(topic.id)}">
        <button type="button" class="node-open" data-open="${esc(topic.id)}" aria-haspopup="dialog">
          <span class="node-title">${esc(topic.title)}</span>
          <span class="node-meta">
            <span class="chip ${diffClass}">${esc(topic.difficulty)}</span>
            ${pathChips}
            ${timeChip}
            ${recommended}
          </span>
        </button>
        <label class="node-check" for="${checkId}">
          <span class="sr-only">Mark "${esc(topic.title)}" as complete</span>
          <input type="checkbox" id="${checkId}" data-check="${esc(topic.id)}" ${done ? "checked" : ""} />
        </label>
      </li>`;
  }

  function renderRoadmap() {
    const sections = DATA.PHASES.map((phase) => {
      const all = phaseTopics(phase.id);
      const visible = all.filter(matchesFilters);
      if (visible.length === 0) return "";

      const doneInPhase = all.filter((t) => isDone(t.id)).length;
      const headingId = `phase-heading-${slugify(phase.id)}`;

      return `
        <article class="phase" id="${esc(phase.id)}" aria-labelledby="${headingId}" data-phase="${esc(phase.id)}">
          <header class="phase-head">
            <div>
              <div class="phase-title">
                <span class="phase-number" aria-hidden="true">${String(phase.number).padStart(2, "0")}</span>
                <div>
                  <h3 id="${headingId}">${esc(phase.title)}</h3>
                  <p class="phase-summary">${esc(phase.summary)}</p>
                </div>
              </div>
            </div>
            <span class="phase-meter" data-meter="${esc(phase.id)}">${doneInPhase} / ${all.length} done</span>
          </header>
          <p class="phase-note">${esc(phase.htbNote)}</p>
          <ul class="nodes">
            ${visible.map(renderNode).join("")}
          </ul>
        </article>`;
    });

    const html = sections.join("");
    els.roadmapBody.innerHTML = html;

    const visibleCount = DATA.TOPICS.filter(matchesFilters).length;
    renderNextRecommendation();
    els.resultCount.textContent =
      visibleCount === DATA.TOPICS.length
        ? `Showing all ${visibleCount} topics`
        : `Showing ${visibleCount} of ${DATA.TOPICS.length} topics`;
    els.emptyState.hidden = visibleCount !== 0;
  }

  function renderPhaseMeters() {
    DATA.PHASES.forEach((phase) => {
      const meter = els.roadmapBody.querySelector(`[data-meter="${phase.id}"]`);
      if (!meter) return;
      const all = phaseTopics(phase.id);
      const doneInPhase = all.filter((t) => isDone(t.id)).length;
      meter.textContent = `${doneInPhase} / ${all.length} done`;
    });
  }

  function refreshNodeStates(id) {
    const node = els.roadmapBody.querySelector(`[data-topic="${id}"]`);
    if (!node) return;
    const done = isDone(id);
    node.classList.toggle("is-done", done);
    const checkbox = node.querySelector("[data-check]");
    if (checkbox) checkbox.checked = done;
  }

  /* ---------- Topic dialog ---------- */

  function resourceList(resources) {
    if (!resources || resources.length === 0) return "<p class=\"muted\">No resources listed yet.</p>";
    return `<ul>${resources
      .map((r) => {
        const kindLabel = r.kind === "official" ? "official" : "community";
        return `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a> <span class="kind ${r.kind === "official" ? "kind-official" : ""}">${kindLabel}</span></li>`;
      })
      .join("")}</ul>`;
  }

  function prerequisiteList(prerequisites) {
    if (!prerequisites || prerequisites.length === 0) return "<p class=\"muted\">None. This is a good starting point.</p>";
    return `<ul>${prerequisites.map((title) => {
      const prerequisite = topicByTitle.get(title);
      if (!prerequisite) return `<li>${esc(title)}</li>`;
      return `<li><button type=\"button\" class=\"dialog-topic-link\" data-topic-link=\"${esc(prerequisite.id)}\">${esc(title)}<span class=\"sr-only\"> — open prerequisite details</span></button></li>`;
    }).join("")}</ul>`;
  }
  function listOrText(items) {
    if (!items || items.length === 0) return "<p class=\"muted\">None listed.</p>";
    return `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  }

  function academySection(academy) {
    const record = academy || { status: "unverified", modules: [], checkedOn: null };
    const labels = {
      direct_match: "Direct match",
      related_match: "Partial match",
      no_direct_match: "No direct match",
      unverified: "Not verified yet",
    };
    const label = labels[record.status] || "Status unavailable";
    const modules = record.modules && record.modules.length
      ? `<ul class="academy-modules">${record.modules.map((module) => {
        const coverage = module.relationship === "direct" ? "Direct coverage" : "Partial coverage";
        return `<li><a href="${esc(module.url)}" target="_blank" rel="noopener noreferrer">${esc(module.title)}</a><span class="academy-coverage">${coverage}</span></li>`;
      }).join("")}</ul>`
      : `<p class="muted">${record.status === "unverified" ? "No Academy module link is asserted for this topic yet." : "No direct module match was identified."}</p>`;
    const checked = record.checkedOn ? `<p class="academy-checked">Checked on ${esc(record.checkedOn)}.</p>` : "";
    const evidence = record.evidenceUrl
      ? `<p><a href="${esc(record.evidenceUrl)}" target="_blank" rel="noopener noreferrer">Official verification page</a></p>`
      : "";
    return `<section class="dialog-section academy-section">
      <h4>HTB Academy mapping</h4>
      <p><span class="academy-status" role="status">${esc(label)}</span></p>
      ${record.verificationNote ? `<p>${esc(record.verificationNote)}</p>` : ""}
      ${modules}
      ${checked}
      ${evidence}
    </section>`;
  }

  function openTopic(id, trigger) {
    const topic = topicById.get(id);
    if (!topic) return;
    const phase = DATA.PHASES.find((p) => p.id === topic.phase);
    const done = isDone(id);
    const diffClass = topic.difficulty === "Beginner" ? "chip-beginner" : "chip-intermediate";
    if (!els.dialog.open) dialogReturnFocus = trigger || document.activeElement;

    els.dialogContent.innerHTML = `
      <button type="button" class="dialog-close" data-close aria-label="Close topic details">&times;</button>
      <p class="eyebrow">${esc(phase ? `Phase ${phase.number} · ${phase.title}` : "")}</p>
      <h2 class="dialog-title" id="dialogTitle">${esc(topic.title)}</h2>
      <div class="node-meta">
        <span class="chip ${diffClass}">${esc(topic.difficulty)}</span>
        ${topic.paths.map((p) => `<span class="chip chip-path">${esc(p)}</span>`).join("")}
        <span class="chip chip-time">Estimated ${formatEstimate(topic.estimatedMinutes)}</span>
        ${topic.recommendedStart ? `<span class="chip chip-recommended">Recommended start</span>` : ""}
      </div>

      <section class="dialog-section">
        <h4>What to learn</h4>
        <p>${esc(topic.what)}</p>
      </section>

      <section class="dialog-section">
        <h4>Why it matters</h4>
        <p>${esc(topic.why)}</p>
      </section>

      <section class="dialog-section">
        <h4>Prerequisites</h4>
        ${prerequisiteList(topic.prereqs)}
      </section>

      <section class="dialog-section">
        <h4>Suggested practice</h4>
        ${listOrText(topic.practice)}
      </section>

      ${academySection(topic.academy)}

      <section class="dialog-section">
        <h4>External resources</h4>
        ${resourceList(topic.resources)}
      </section>

      <div class="dialog-footer">
        <label class="done-toggle">
          <input type="checkbox" data-dialog-check="${esc(topic.id)}" ${done ? "checked" : ""} />
          <span>Mark as completed</span>
        </label>
        <button type="button" class="btn btn-primary" data-close>Close</button>
      </div>`;

    els.dialog.dataset.topic = id;
    if (!els.dialog.open) els.dialog.showModal();
    els.dialog.setAttribute("aria-labelledby", "dialogTitle");
    els.dialogContent.querySelector(".dialog-close").focus();
  }

  function closeDialog() {
    if (els.dialog.open) els.dialog.close();
  }

  /* ---------- Reset ---------- */

  function resetProgress() {
    const total = doneCount();
    if (total === 0) return;
    const confirmed = window.confirm(
      `Reset all progress? This will clear ${total} completed topic${total === 1 ? "" : "s"} saved in this browser. This cannot be undone.`
    );
    if (!confirmed) return;
    state.done.clear();
    saveProgress();
    updateStats();
    renderRoadmap();
  }

  function clearFilters() {
    state.query = "";
    state.difficulty = "all";
    state.path = "all";
    state.hideDone = false;
    state.careerPath = "all";
    renderCareerPaths();
    els.searchInput.value = "";
    els.difficultyFilter.value = "all";
    els.pathFilter.value = "all";
    els.hideDone.checked = false;
    renderRoadmap();
    setProgressMessage("Filters cleared.", "info");
  }

  /* ---------- Navigation ---------- */

  function setNavOpen(open) {
    els.navToggle.setAttribute("aria-expanded", String(open));
    els.siteNav.classList.toggle("is-open", open);
  }

  /* ---------- Event wiring ---------- */

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      renderRoadmap();
    });

    els.difficultyFilter.addEventListener("change", (e) => {
      state.difficulty = e.target.value;
      renderRoadmap();
    });

    els.pathFilter.addEventListener("change", (e) => {
      state.path = e.target.value;
      renderRoadmap();
    });

    els.hideDone.addEventListener("change", (e) => {
      state.hideDone = e.target.checked;
      renderRoadmap();
    });

    els.resetBtn.addEventListener("click", resetProgress);
    els.clearFiltersBtn.addEventListener("click", clearFilters);
    els.printRoadmapBtn.addEventListener("click", () => window.print());
    els.careerPathGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-career-path]");
      if (!button) return;
      state.careerPath = state.careerPath === button.dataset.careerPath ? "all" : button.dataset.careerPath;
      renderCareerPaths();
      renderRoadmap();
    });
    els.themeToggle.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
    });
    els.exportProgressBtn.addEventListener("click", exportProgress);
    els.importProgressBtn.addEventListener("click", () => els.importProgressFile.click());
    els.importProgressFile.addEventListener("change", async (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        await importProgress(file);
      } catch (err) {
        setProgressMessage("Import failed. Choose a valid HTB Roadmap progress backup (JSON).", "error");
      } finally {
        event.target.value = "";
      }
    });

    els.nextTopic.addEventListener("click", (event) => {
      const opener = event.target.closest("[data-next-topic]");
      if (opener) openTopic(opener.dataset.nextTopic, opener);
    });

    // Delegated handlers for the roadmap: open details, toggle completion.
    els.roadmapBody.addEventListener("click", (e) => {
      const opener = e.target.closest("[data-open]");
      if (opener) {
        openTopic(opener.dataset.open, opener);
      }
    });

    els.roadmapBody.addEventListener("change", (e) => {
      const checkbox = e.target.closest("[data-check]");
      if (!checkbox) return;
      const id = checkbox.dataset.check;
      setDone(id, checkbox.checked);
      // Hiding completed topics changes the list, so re-render when that filter is on.
      if (state.hideDone) renderRoadmap();
    });

    // Dialog interactions.
    els.dialogContent.addEventListener("click", (e) => {
      const topicLink = e.target.closest("[data-topic-link]");
      if (topicLink) {
        openTopic(topicLink.dataset.topicLink, topicLink);
        return;
      }
      if (e.target.closest("[data-close]")) closeDialog();
    });

    els.dialogContent.addEventListener("change", (e) => {
      const checkbox = e.target.closest("[data-dialog-check]");
      if (!checkbox) return;
      const id = checkbox.dataset.dialogCheck;
      setDone(id, checkbox.checked);
      if (state.hideDone) renderRoadmap();
    });

    // Close when clicking the backdrop (the dialog element itself receives the click).
    els.dialog.addEventListener("click", (e) => {
      if (e.target === els.dialog) closeDialog();
    });

    els.dialog.addEventListener("close", () => {
      if (dialogReturnFocus && dialogReturnFocus.isConnected) {
        dialogReturnFocus.focus({ preventScroll: true });
      }
      dialogReturnFocus = null;
    });

    // Mobile navigation.
    els.navToggle.addEventListener("click", () => {
      setNavOpen(els.navToggle.getAttribute("aria-expanded") !== "true");
    });

    els.siteNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setNavOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setNavOpen(false);
      const target = e.target;
      const editing = target instanceof HTMLElement && (
        target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      );
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !editing && !els.dialog.open) {
        e.preventDefault();
        els.searchInput.focus();
      }
    });

    // Close the mobile menu if the viewport grows to desktop size.
    const mq = window.matchMedia("(min-width: 761px)");
    const handleMq = (event) => {
      if (event.matches) setNavOpen(false);
    };
    if (mq.addEventListener) {
      mq.addEventListener("change", handleMq);
    } else if (mq.addListener) {
      mq.addListener(handleMq);
    }

    // Keep the progress consistent if another tab changes it.
    window.addEventListener("storage", (e) => {
      if (e.key !== STORAGE_KEY) return;
      state.done = loadProgress();
      updateStats();
      renderRoadmap();
    });
  }

  /* ---------- Init ---------- */

  function init() {
    loadTheme();
    renderStartHere();
    renderResources();
    renderPathOptions();
    renderCareerPaths();
    renderPrintSummary();
    renderAcademyCoverageSummary();
    updateStats();
    renderRoadmap();
    bindEvents();
  }

  init();
})();
