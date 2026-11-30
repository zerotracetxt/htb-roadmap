# HTB Roadmap

An open-source, beginner-friendly learning roadmap for cybersecurity. It takes you from
computer fundamentals to intermediate skills, shows what to learn and in what order, and
explains how each topic connects to hands-on [Hack The Box](https://www.hackthebox.com) labs.

HTB Roadmap is an independent community project. It is not affiliated with or endorsed by Hack The Box.

## Features

- **Eight learning phases**, from computer fundamentals to specialised paths
- **Interactive roadmap** with clickable nodes and connected learning paths
- **Next-topic suggestion** that points learners to the next unfinished item in roadmap order
- **Achievement badges** for milestones, completed phases, and finished learning paths, with unlock notices
- **Topic details** covering what to learn, why it matters, prerequisites, practice tasks and resources
- **Progress tracking** with completion checkboxes, a progress percentage and per-phase counts
- **Progress backup** with JSON export and import to move progress between browsers or devices
- **Search** across titles, descriptions and practice tasks
- **Filters** by difficulty and by learning path
- **Clear filters** button and `/` keyboard shortcut to jump to topic search
- **Light and dark themes** with the selected appearance saved in this browser
- **Start Here** guide for absolute beginners
- **Resources section** with every link labelled as *official* or *community*
- **Saved in your browser.** Progress lives in `localStorage`; export/import files stay on your device and are never sent to a server
- **Reset progress** with a confirmation step
- **Responsive and accessible.** Works on phones, tablets and desktops, with keyboard navigation and reduced-motion support

No frameworks, no build step, no tracking.

## Quick start

### Open it locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

That is all. Everything runs from static files.

### Run a local server (optional)

```bash
cd htb-roadmap
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### Run the data checks

The roadmap content has a small test suite using Node.js's built-in test runner; no dependencies are required.

```bash
node --test
node --check js/data.js && node --check js/achievements.js && node --check js/app.js
```

These checks validate roadmap data and JavaScript syntax. Browser interactions such as progress tracking and filters should still be tested manually.

## Deploy with GitHub Pages

The included GitHub Actions workflow deploys the static site whenever a change is pushed to `main`.

1. Push this repository to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The `Deploy static site to GitHub Pages` workflow runs automatically; you can also start it from **Actions → Deploy static site to GitHub Pages → Run workflow**.
4. After the workflow succeeds, the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Project structure

```
htb-roadmap/
├── index.html                  # Page structure and sections
├── css/
│   └── style.css               # Themes, layout, responsive rules
├── js/
│   ├── data.js                 # All roadmap content (phases, topics, resources)
│   ├── achievements.js         # Milestone, phase, and learning-path badge rules
│   └── app.js                  # Rendering, filters, progress, dialog, navigation
├── tests/
│   ├── roadmap-data.test.js    # Roadmap content validation tests
│   └── roadmap-achievements.test.js # Badge unlock rule tests
├── docs/
│   └── screenshots/            # README previews and screenshots
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug, content and feature templates
│   └── workflows/
│       └── pages.yml           # Deploy the static site to GitHub Pages
├── CONTRIBUTING.md             # How to contribute
├── LICENSE                     # MIT License
└── README.md
```

Content lives in `js/data.js`. To correct or add a topic, edit that file. You do not need to touch the rendering code.

## The roadmap

| Phase | Topic | Focus |
|------:|-------|-------|
| 0 | Computer Fundamentals | How computers work, operating systems, filesystems, the command line |
| 1 | Linux Fundamentals | Filesystem layout, permissions, users, processes, Bash, essential commands |
| 2 | Networking | TCP/IP, OSI, subnetting, DNS, HTTP/HTTPS, ports, troubleshooting |
| 3 | Cybersecurity Fundamentals | Core concepts, authentication, encryption, vulnerability families, threat modeling, ethics |
| 4 | Web Security | HTTP, sessions, authentication, SQL injection, XSS, IDOR, path traversal, OWASP Top 10 |
| 5 | Reconnaissance & Enumeration | Information gathering, asset discovery, service identification, attack surface mapping |
| 6 | Defensive Security | Log analysis, SIEM, incident response, detection, SOC workflows, basic forensics |
| 7 | Specialized Paths | Penetration testing, SOC / blue team, digital forensics, web security, reverse engineering, cryptography |

Each topic is tagged with a difficulty (**Beginner** or **Intermediate**) and one or more
learning paths. Use the filters to focus on what matters to you.

### How to use it

1. Read **Start here** and set up a safe practice environment.
2. Work through Phases 0 to 3 in order. They build the vocabulary and skills everything else depends on.
3. Continue with Phases 4 to 6, then choose a specialised path in Phase 7.
4. Tick a topic only when you can explain it and have done at least one practice task.

## Hack The Box and the resources

Hack The Box labs and the Academy are the main hands-on practice environment for this roadmap.
Module and machine titles change over time, so this project does not list specific ones unless
they have been verified against the live catalog. Search the [HTB Academy](https://academy.hackthebox.com)
catalog for the topics in each phase.

Resources are labelled as:

- **official**: published by Hack The Box, a standards body (such as OWASP or NIST), or the project that makes the tool
- **community**: independent or open educational content

## Responsible use

All material here is for **authorised, educational practice**. Only test systems you own or
have explicit written permission to assess, and use platforms built for learning. Do not use
these skills against systems you do not control.

## Preview

![HTB Roadmap in action](docs/screenshots/htb-roadmap-promo.gif)

## Screenshots

**Desktop: hero section**

![Desktop hero](docs/screenshots/desktop-hero.png)

**Desktop: roadmap with connected phases and topic nodes**

![Desktop roadmap](docs/screenshots/desktop-roadmap.png)

**Topic details dialog**

![Topic details dialog](docs/screenshots/desktop-topic-dialog.png)

**Mobile**

<img src="docs/screenshots/mobile-hero.png" alt="HTB Roadmap on a phone" width="320" />

## Feature roadmap

- [x] Phase-based roadmap with connected nodes
- [x] Topic details dialog
- [x] Progress tracking with localStorage persistence
- [x] Search, difficulty and path filters
- [x] Start Here guide and resources section
- [ ] Verified Hack The Box module links, added once checked against the live catalog
- [x] Export and import of progress as a file
- [ ] Printable one-page view of the roadmap
- [ ] Translations

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the content format,
ground rules and the pull request checklist. Use the issue templates for bugs, content corrections
and feature requests.

## Suggested commit history

For a clean project history, consider committing in this order:

```
chore: scaffold project structure and MIT license
feat(ui): add dark theme, layout and responsive styles
content: add phases 0-3 fundamentals topics
content: add web security and reconnaissance topics
content: add defensive security and specialised paths
feat(app): render roadmap nodes and topic dialog
feat(app): add progress tracking with localStorage
feat(app): add search, difficulty and path filters
feat(app): add reset progress with confirmation
docs: add README, contributing guide and issue templates
```

## License

Released under the [MIT License](LICENSE).
