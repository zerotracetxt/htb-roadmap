# Contributing to HTB Roadmap

Thanks for helping make the roadmap more accurate and more useful. This project
is maintained by volunteers, and every good correction matters.

## Ways to help

- **Fix an error or broken link.** Use the "Content correction" issue template.
- **Improve a topic.** Clearer explanations, better practice tasks, better prerequisites.
- **Verify an HTB Academy mapping.** Open the official module page, confirm its coverage, and record the evidence and date.
- **Suggest a resource.** Add a free, reputable resource with a clear note on what it covers.
- **Report a bug or accessibility problem.** Use the "Bug report" template.
- **Propose a feature.** Check the roadmap in the README first, then open a feature request.

## Ground rules

1. **Stay in scope.** All content is for authorised, educational practice. Do not add
   instructions for attacking systems you do not own, and do not add anything that
   could be used against real-world targets.
2. **Verify Academy modules directly.** Open the official HTB Academy module page and confirm
   coverage; do not rely on search snippets. Use `direct` only for direct coverage and `partial`
   for related coverage. If no direct module exists, say so rather than guessing. Record the exact
   page title, direct URL, official evidence URL, match rationale, and verification date (`YYYY-MM-DD`).
3. **Label resources honestly.** Mark each resource as `official` (published by Hack The
   Box, a standards body, or the project that makes the tool) or `community`
   (independent or open educational content).
4. **Verify every link.** Links must open and point to the resource they describe.
   Prefer stable documentation and standards over blog posts that may disappear.
5. **Keep it simple.** This project uses plain HTML, CSS and JavaScript. Please do not add
   frameworks or build steps without a strong reason discussed in an issue first.
6. **Accessibility matters.** Keep controls keyboard-reachable, labelled, and visible
   when focused. Test colour contrast when changing colours.

## Topic format

Topics live in `js/data.js`. Each topic follows this shape:

```js
{
  id: "n2-dns",                 // unique, lowercase, phase prefix + slug
  phase: "phase-2",             // must match a phase id in PHASES
  title: "DNS",
  difficulty: "Beginner",       // "Beginner" or "Intermediate"
  estimatedMinutes: { min: 60, max: 90 }, // approximate focused-study range
  recommendedStart: true,        // true only for selected beginner entry points
  paths: ["Foundations"],       // one or more of PATHS
  what: "...",                  // what to learn
  why: "...",                   // why it matters
  prereqs: ["TCP/IP"],          // exact titles of other roadmap topics
  practice: ["..."],            // at least one concrete practice task
  resources: [
    { name: "...", url: "https://...", kind: "community" }  // or "official"
  ],
  academy: {
    status: "direct_match",     // direct_match | related_match | no_direct_match | unverified
    checkedOn: "2026-11-30",    // null only while status is unverified
    evidenceUrl: "<official HTB Academy page URL you opened>", // null while unverified
    verificationNote: "...",
    modules: [
      { title: "Exact page title", url: "<direct verified Academy module URL>", relationship: "direct" }
    ]
  }
}
```

For a topic not yet checked against an official Academy page, use `status: "unverified"`, set
`checkedOn` and `evidenceUrl` to `null`, and leave `modules` empty. Do not guess a course title,
URL, or verification date.

Guidelines for each field:

- `what` and `why` are one or two sentences each, written for a beginner.
- `practice` tasks should be doable in a lab you control or on a platform built for learning.
- `estimatedMinutes` should be a reasonable positive range; these values are estimates, not guarantees.
- `recommendedStart` should only mark beginner-friendly entry points, not every beginner topic.
- `prereqs` must use exact titles of existing topics. Tests ensure there are no broken or cyclic prerequisite links.
- `academy.modules` must contain only directly verified Academy module pages. For `no_direct_match` and `unverified`, use an empty list; only `unverified` records omit the date and evidence URL. Keep career-route `topicIds` valid and place in-route prerequisites first.

## Local development

No build step is needed.

```bash
git clone https://github.com/zerotracetxt/htb-roadmap.git
cd htb-roadmap
# open index.html in your browser, or serve the folder:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Run the automated roadmap-data checks with Node.js (no dependencies required):

```bash
node --test
node --check js/data.js
node --check js/app.js
node scripts/check-links.js
```

Before opening a pull request:

- [ ] The page loads with no errors in the browser console.
- [ ] Progress tracking, search, filters, career routes, prerequisites, import/export, and reset still work.
- [ ] Keyboard focus is visible and the topic dialog returns focus to its opener.
- [ ] The layout works at phone width (about 375px) and at desktop width.
- [ ] Every link you added or changed opens the intended page.
- [ ] `node --test` and both JavaScript syntax checks pass.
- [ ] Each Academy mapping has a valid status; verified entries include exact titles, official URLs, evidence, and dates, while unchecked entries are explicitly marked `unverified` with no module links.

## Commit messages

We use short, imperative subjects, with an optional scope:

- `content(phase-4): add CSRF concepts topic`
- `fix(app): keep progress when the search is cleared`
- `style(css): improve focus ring contrast`
- `docs(readme): document GitHub Pages deployment`
- `chore: update OWASP link to current Top 10`

## Pull requests

- Keep each pull request focused on one change.
- Describe what changed and why.
- Link the issue it resolves, if there is one.
- For content changes, list the sources you used and when you checked them.

## Code of conduct

Be respectful and constructive. Assume good intent, give specific feedback, and
keep discussions focused on the work. Harassment or unsafe requests will not be accepted.
