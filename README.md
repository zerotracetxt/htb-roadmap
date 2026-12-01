# HTB Roadmap

A structured, open-source roadmap for learning cybersecurity fundamentals and intermediate topics.

<p align="center">
  <a href="https://zerotracetxt.github.io/htb-roadmap/">Live site</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="FAQ.md">FAQ</a>
</p>

<p align="center">
  <a href="https://github.com/zerotracetxt/htb-roadmap/actions/workflows/pages.yml"><img src="https://github.com/zerotracetxt/htb-roadmap/actions/workflows/pages.yml/badge.svg?branch=main" alt="GitHub Pages deployment status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/zerotracetxt/htb-roadmap" alt="MIT license"></a>
</p>

<p align="center">
  <img src="docs/screenshots/htb-roadmap-promo.gif" width="900" alt="Animated preview of the HTB Roadmap interface">
</p>

HTB Roadmap is an independent community project. It is not affiliated with or endorsed by Hack The Box.

## Contents

[Overview](#overview) · [Learning phases](#learning-phases) · [Features](#features) · [Academy mapping](#htb-academy-mapping-status) · [Run locally](#run-locally) · [Development checks](#development-checks)

[Deployment](#deployment) · [Project structure](#project-structure) · [Contributing](#contributing) · [Responsible use](#responsible-use) · [License](#license)

## Overview

The roadmap organizes **55 topics across eight phases**, from computer and Linux fundamentals through networking, web security, reconnaissance, defensive security, and specialist paths. Each topic provides a learning objective, prerequisites, suggested practice, and an estimated study-time range.

The site is built with static HTML, CSS, and vanilla JavaScript. It needs no build step, framework, account, or server-side storage. Progress stays in the current browser and can be exported or imported as JSON.

## Learning phases

| Phase | Coverage |
| ---: | --- |
| 0 | Computer fundamentals |
| 1 | Linux fundamentals |
| 2 | Networking |
| 3 | Cybersecurity fundamentals |
| 4 | Web security |
| 5 | Reconnaissance and enumeration |
| 6 | Defensive security and incident response |
| 7 | Specialized paths, including penetration testing, SOC, and digital forensics |

## Features

- **Role-oriented routes:** Penetration Tester, SOC Analyst, and Digital Forensics.
- **Structured learning:** estimates, recommended starting topics, clickable prerequisites, and practice tasks.
- **Progress tools:** completion tracking, milestone badges, and JSON backup and restore.
- **Accessible interface:** keyboard-operable topic details, focus restoration, search, filters, themes, and print summary.
- **Quality checks:** automated content tests before Pages deployment and a scheduled weekly link check.

## HTB Academy mapping status

Academy module links are added only after checking the official module page. As of **2026-11-30**, nine of the 55 topics have a verified direct or related mapping. The other topics are marked **unverified** and contain no asserted Academy module link; they are not presented as topics with no matching module. Each checked mapping includes its status, evidence page, and verification date.

Module titles, availability, and access requirements may change. Recheck the official page before relying on a mapping.

## Run locally

```bash
git clone https://github.com/zerotracetxt/htb-roadmap.git
cd htb-roadmap
python3 -m http.server 8000
```

Open <http://localhost:8000> in a browser. The site can also be opened directly from `index.html`.

## Development checks

The project has no website runtime dependencies. Automated checks use Node.js; GitHub Actions currently runs them with Node.js 22.

```bash
node --test
node --check js/data.js
node --check js/achievements.js
node --check js/app.js
node --check scripts/check-links.js
node scripts/check-links.js
```

The link checker separates confirmed broken links from links it cannot verify because of access restrictions or network errors.

## Deployment

The **Deploy static site to GitHub Pages** workflow runs on pushes to `main`. It runs the test suite and JavaScript syntax checks before deploying. Set the repository's Pages source to **GitHub Actions** under **Settings → Pages → Build and deployment**.

The **Weekly link check** workflow runs every Monday and can also be started manually from the **Actions** tab.

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js                         # Roadmap content, estimates, routes, and Academy mappings
│   ├── achievements.js                 # Milestone and completion badge rules
│   └── app.js                          # Rendering, filtering, progress, and interactions
├── scripts/
│   └── check-links.js                  # External-link checker
├── tests/
│   ├── roadmap-data.test.js
│   ├── roadmap-achievements.test.js
│   ├── roadmap-content-expanded.test.js
│   └── link-checker.test.js
├── docs/screenshots/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       ├── pages.yml
│       └── link-check.yml
├── CONTRIBUTING.md
├── FAQ.md
├── LICENSE
└── README.md
```

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md) for data conventions, official Academy verification requirements, local checks, and the pull-request checklist. The [FAQ](FAQ.md) covers common questions. Use the repository issue templates to report bugs, accessibility problems, or content corrections.

## Responsible use

Use security skills only on systems you own, systems for which you have explicit permission, or platforms intentionally provided for training. Follow each lab's scope and rules.

## License

Released under the [MIT License](LICENSE).
