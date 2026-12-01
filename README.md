# HTB Roadmap

A structured, browser-based learning roadmap for cybersecurity fundamentals and intermediate topics.

**Live site:** [Open HTB Roadmap](https://zerotracetxt.github.io/htb-roadmap/)

HTB Roadmap is an independent community project. It is not affiliated with or endorsed by Hack The Box.

## Overview

The roadmap organizes 55 topics into eight phases, from computer and Linux fundamentals through networking, web security, reconnaissance, defensive security, and specialized study paths. Each topic includes a learning objective, prerequisites, suggested practice, and an estimated study-time range.

The application is a static site built with HTML, CSS, and vanilla JavaScript. It requires no build step, framework, account, or server-side storage. Progress is saved in the current browser and can be exported or imported as JSON.

## Features

- Eight sequenced learning phases and three role-oriented routes: Penetration Tester, SOC Analyst, and Digital Forensics.
- Topic-level study estimates, selected beginner starting points, and clickable prerequisites.
- HTB Academy status, official evidence page, and verification date in topic details.
- Browser-based progress tracking, milestone badges, and JSON backup and restore.
- Search, learning-path and difficulty filters, light and dark themes, and a one-page print view.
- Keyboard-accessible topic details with focus returned to the opener when closed.
- Automated content tests before GitHub Pages deployment and a weekly external-link check.

## HTB Academy verification

Academy links are added only after checking the official module page. As of 2026-11-30, nine of the 55 topics have a verified direct or related Academy mapping. The other topics are explicitly marked **unverified** and have no asserted Academy module link; they are not presented as topics with no matching module.

Module availability, titles, and access requirements may change. The status, evidence page, and verification date are shown in each topic's details.

## Preview

![HTB Roadmap desktop interface](docs/screenshots/desktop-hero.png)

## Run locally

The website can be opened directly from `index.html`. To serve the repository locally:

```bash
git clone https://github.com/zerotracetxt/htb-roadmap.git
cd htb-roadmap
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Run checks

The website has no runtime dependencies. The test and link-check scripts use Node.js; CI currently uses Node.js 22.

```bash
node --test
node --check js/data.js
node --check js/achievements.js
node --check js/app.js
node --check scripts/check-links.js
node scripts/check-links.js
```

The link checker distinguishes confirmed broken links from links it cannot verify because of access restrictions or network errors.

## GitHub Pages deployment

The `Deploy static site to GitHub Pages` workflow runs on pushes to `main`. It runs the tests and JavaScript syntax checks before deployment. In repository settings, configure **Settings → Pages → Build and deployment → GitHub Actions** as the source.

The `Weekly link check` workflow runs every Monday and can also be started manually from the Actions tab.

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js                         # Phases, topics, routes, estimates, and Academy mappings
│   ├── achievements.js                 # Milestone and completion badge rules
│   └── app.js                          # Rendering, filtering, progress, and interaction logic
├── scripts/
│   └── check-links.js                  # External-link checker
├── tests/
│   ├── roadmap-data.test.js
│   ├── roadmap-achievements.test.js
│   ├── roadmap-content-expanded.test.js
│   └── link-checker.test.js
├── docs/screenshots/                   # Static README previews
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

See [CONTRIBUTING.md](CONTRIBUTING.md) for the topic data format, Academy verification requirements, local checks, and pull-request checklist. See [FAQ.md](FAQ.md) for common questions. Use the repository issue templates to report bugs, accessibility problems, or content corrections.

## Responsible use

Use security skills only on systems you own, systems for which you have explicit permission, or platforms intentionally provided for training. Follow the scope and rules of each lab.

## License

This project is released under the [MIT License](LICENSE).
