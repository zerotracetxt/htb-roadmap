/*
 * HTB Roadmap — content data
 *
 * Every topic follows the same shape so the UI can render it consistently:
 *   id, phase, title, difficulty ("Beginner" | "Intermediate"), paths[],
 *   what, why, prereqs[], practice[], resources[{ name, url, kind }]
 *
 * kind:  "official"  = published by Hack The Box or the project maintainers of a standard
 *        "community" = independent or open educational resource
 *
 * HTB module and machine names are intentionally NOT listed here. Module titles
 * change over time, so contributors should verify them against the live catalog
 * before adding them (see CONTRIBUTING.md).
 */
(function () {
  "use strict";

  const PATHS = [
    "Foundations",
    "Penetration Testing",
    "SOC / Blue Team",
    "Digital Forensics",
    "Web Security",
    "Reverse Engineering",
    "Cryptography",
  ];

  const HTB_OFFICIAL = { name: "Hack The Box Academy", url: "https://academy.hackthebox.com", kind: "official" };

  const CAREER_PATHS = [
    { id: "pentester", title: "Penetration Tester", description: "Build a safe, methodical testing workflow from computer and network fundamentals through web testing, reconnaissance, reporting, and Linux privilege escalation.", topicIds: ["p0-how-computers-work", "p0-operating-systems", "p0-filesystems", "p0-command-line-basics", "l1-filesystem-hierarchy", "l1-permissions", "l1-users-groups", "l1-processes-services", "l1-essential-commands", "l1-bash-basics", "n2-tcp-ip", "n2-osi-model", "n2-ip-subnetting", "n2-dns", "n2-http-https", "n2-ports-protocols", "n2-troubleshooting", "s3-security-concepts", "s3-auth-authz", "s3-encryption-basics", "s3-vulnerability-categories", "s3-threat-modeling", "s3-security-ethics", "w4-http-requests-responses", "w4-cookies-sessions", "w4-auth-security", "w4-sql-injection", "w4-xss", "w4-idor", "w4-path-traversal", "w4-owasp-top-10", "r5-information-gathering", "r5-asset-discovery", "r5-service-identification", "r5-web-enumeration", "r5-reading-scan-results", "r5-attack-surface-map", "pt-methodology", "pt-privilege-escalation"] },
    { id: "soc-analyst", title: "SOC Analyst", description: "Follow a defensive route through operating systems, networking, security concepts, logs, SIEM workflows, detection, triage, and incident response.", topicIds: ["p0-how-computers-work", "p0-operating-systems", "p0-filesystems", "p0-command-line-basics", "l1-filesystem-hierarchy", "l1-permissions", "l1-users-groups", "l1-processes-services", "l1-essential-commands", "n2-tcp-ip", "n2-osi-model", "n2-ip-subnetting", "n2-dns", "n2-http-https", "n2-ports-protocols", "n2-troubleshooting", "s3-security-concepts", "s3-auth-authz", "s3-encryption-basics", "s3-vulnerability-categories", "s3-threat-modeling", "s3-security-ethics", "w4-http-requests-responses", "r5-service-identification", "r5-reading-scan-results", "d6-log-analysis", "d6-siem-fundamentals", "d6-incident-response", "d6-threat-detection", "d6-soc-workflows", "d6-basic-forensics", "soc-alert-triage", "soc-detection-engineering", "df-timeline-analysis"] },
    { id: "digital-forensics", title: "Digital Forensics", description: "Learn to preserve and interpret file, system, and log evidence before moving into disk and memory examination and timeline analysis.", topicIds: ["p0-how-computers-work", "p0-operating-systems", "p0-filesystems", "p0-command-line-basics", "l1-filesystem-hierarchy", "l1-permissions", "l1-users-groups", "l1-processes-services", "l1-essential-commands", "n2-tcp-ip", "n2-ports-protocols", "s3-security-concepts", "s3-threat-modeling", "s3-security-ethics", "d6-log-analysis", "d6-incident-response", "d6-basic-forensics", "df-disk-memory", "df-timeline-analysis"] }
  ];
  const PHASES = [
    {
      id: "phase-0",
      number: 0,
      title: "Computer Fundamentals",
      summary: "How a computer actually runs your programs, stores your files and talks to the terminal.",
      htbNote: "HTB Academy has beginner modules that cover these basics. Search the catalog for the topic names above.",
    },
    {
      id: "phase-1",
      number: 1,
      title: "Linux Fundamentals",
      summary: "Linux runs most servers and many security tools. Learning it is the single biggest early investment.",
      htbNote: "Hands-on Linux practice is central to HTB labs. Use the Academy catalog for guided Linux modules.",
    },
    {
      id: "phase-2",
      number: 2,
      title: "Networking",
      summary: "Every attack and every defence happens across a network. You need to see the traffic to understand it.",
      htbNote: "Networking concepts show up in most HTB machines. Use the Academy catalog for networking modules.",
    },
    {
      id: "phase-3",
      number: 3,
      title: "Cybersecurity Fundamentals",
      summary: "The vocabulary and mental models that every security role shares.",
      htbNote: "Conceptual foundations are covered in Academy introductory modules. Check the catalog for current titles.",
    },
    {
      id: "phase-4",
      number: 4,
      title: "Web Security",
      summary: "Most real-world vulnerabilities live in web applications. This phase teaches how they break and how to spot them.",
      htbNote: "Web challenges are among the most common in HTB labs. Academy has web security modules; search the catalog.",
    },
    {
      id: "phase-5",
      number: 5,
      title: "Reconnaissance & Enumeration",
      summary: "Before exploiting anything, you map what exists, what is running and what is exposed.",
      htbNote: "Enumeration is the first step on most HTB machines. Use the Academy catalog for recon modules.",
    },
    {
      id: "phase-6",
      number: 6,
      title: "Defensive Security",
      summary: "The other side of the table: detecting, investigating and responding to attacks.",
      htbNote: "HTB offers defensive and forensics content as well as offensive labs. Search the catalog for blue-team modules.",
    },
    {
      id: "phase-7",
      number: 7,
      title: "Specialized Paths",
      summary: "Once the core is solid, pick a branch. Each path is a set of focused topics you can work through in any order.",
      htbNote: "Specialized topics map to different kinds of HTB labs. Match each branch to the catalog's categories.",
    },
  ];

  const TOPICS = [
    // ---------- Phase 0 — Computer Fundamentals ----------
    {
      id: "p0-how-computers-work",
      phase: "phase-0",
      title: "How computers work",
      difficulty: "Beginner",
      estimatedMinutes: { min: 45, max: 75 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "The basic loop of a computer: the CPU fetches and executes instructions, memory holds data and programs while they run, and storage keeps them when power is off.",
      why: "Attacks exploit how programs use memory and the CPU. Without this model, later topics feel like magic.",
      prereqs: [],
      practice: [
        "Explain in your own words what happens between pressing a key and seeing the letter on screen.",
        "Read the first chapters of a free computer science primer and sketch the memory and CPU relationship.",
      ],
      resources: [
        { name: "Cloudflare Learning Center", url: "https://www.cloudflare.com/learning/", kind: "community" },
        { name: "Linux Journey", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "related_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/system-architecture-and-hardware-security",
        "verificationNote": "No single direct module was located for the full computer-operation loop, including persistent storage. System Architecture and Hardware Security covers architecture, processor types, execution, and memory; Intro to Assembly Language covers instruction execution and memory. Both are partial and do not explicitly cover persistent storage.",
        "modules": [
          {
            "title": "System Architecture and Hardware Security",
            "url": "https://academy.hackthebox.com/course/preview/system-architecture-and-hardware-security",
            "relationship": "partial"
          },
          {
            "title": "Intro to Assembly Language",
            "url": "https://academy.hackthebox.com/course/preview/intro-to-assembly-language",
            "relationship": "partial"
          }
        ]
      },
    },
    {
      id: "p0-operating-systems",
      phase: "phase-0",
      title: "Operating systems basics",
      difficulty: "Beginner",
      estimatedMinutes: { min: 45, max: 75 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "What an operating system does: schedules processes, manages memory, controls devices and separates users from each other.",
      why: "Security boundaries (users, permissions, kernel vs. user space) are defined by the OS. You cannot reason about privilege without this.",
      prereqs: ["How computers work"],
      practice: [
        "Open your system's task manager or top/htop and identify which processes belong to which user.",
        "Write down three things the kernel does that your applications do not.",
      ],
      resources: [
        { name: "Linux Journey: Introduction", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
        "verificationNote": "Linux Fundamentals covers the operating-system role, kernel resources, and process isolation. Windows Fundamentals covers system architecture, processes, services, permissions, and security; both are direct matches.",
        "modules": [
          {
            "title": "Linux Fundamentals",
            "url": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
            "relationship": "direct"
          },
          {
            "title": "Windows Fundamentals",
            "url": "https://academy.hackthebox.com/course/preview/windows-fundamentals",
            "relationship": "direct"
          }
        ]
      },
    },
    {
      id: "p0-filesystems",
      phase: "phase-0",
      title: "Filesystems",
      difficulty: "Beginner",
      estimatedMinutes: { min: 45, max: 75 },
      recommendedStart: true,
      paths: ["Foundations", "Digital Forensics"],
      what: "How data is organised on disk: files, directories, inodes or equivalents, and metadata such as timestamps and ownership.",
      why: "Forensics, misconfigurations and privilege issues all come down to who can read or write which file.",
      prereqs: ["Operating systems basics"],
      practice: [
        "Create a directory tree, then use ls -la and stat to compare the metadata of two files.",
        "Find out what a hard link and a symbolic link are, and create one of each.",
      ],
      resources: [
        { name: "Linux Journey: Filesystem", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/basics-of-hard-disks-and-file-systems",
        "verificationNote": "The official module page covers data organization, Windows and Unix-like file systems, metadata, and timestamps; this is a direct match.",
        "modules": [
          {
            "title": "Basics of Hard Disks and File Systems",
            "url": "https://academy.hackthebox.com/course/preview/basics-of-hard-disks-and-file-systems",
            "relationship": "direct"
          }
        ]
      },
    },
    {
      id: "p0-command-line-basics",
      phase: "phase-0",
      title: "Command line basics",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "Using a terminal: running commands, arguments, pipes, redirection and reading manual pages.",
      why: "Almost all security tooling is driven from a shell. Comfort here removes the biggest early barrier.",
      prereqs: ["Filesystems"],
      practice: [
        "Use man ls and explain three flags you did not know before.",
        "Chain three commands with pipes to count the lines of a text file that contain a word.",
      ],
      resources: [
        { name: "OverTheWire: Bandit wargame", url: "https://overthewire.org/wargames/bandit/", kind: "community" },
        { name: "explainshell (paste a command to see each part explained)", url: "https://explainshell.com", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
        "verificationNote": "Linux Fundamentals includes shell basics, help, file descriptors and redirection, and filtering command output; this directly covers the topic.",
        "modules": [
          {
            "title": "Linux Fundamentals",
            "url": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
            "relationship": "direct"
          }
        ]
      },
    },

    // ---------- Phase 1 — Linux Fundamentals ----------
    {
      id: "l1-filesystem-hierarchy",
      phase: "phase-1",
      title: "Linux filesystem",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations", "Digital Forensics"],
      what: "The standard directory layout (/etc, /var, /home, /tmp, /usr and others) and what each is for.",
      why: "Knowing where configuration, logs and user data live is the first step in any Linux investigation or hardening task.",
      prereqs: ["Command line basics"],
      practice: [
        "Walk the root directory and write one sentence describing the purpose of each top-level folder.",
        "Find where system logs are written on your machine.",
      ],
      resources: [
        { name: "Linux Journey: Linux Filesystem", url: "https://linuxjourney.com", kind: "community" },
        { name: "Linux man-pages project", url: "https://man7.org/linux/man-pages/", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
        "verificationNote": "Linux Fundamentals has a dedicated file-system-hierarchy section covering /etc, /home, /tmp, /usr, and /var. Linux for Blue Team also lists a Linux File System Hierarchy section.",
        "modules": [
          {
            "title": "Linux Fundamentals",
            "url": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
            "relationship": "direct"
          },
          {
            "title": "Linux for Blue Team",
            "url": "https://academy.hackthebox.com/course/preview/linux-for-blue-team",
            "relationship": "direct"
          }
        ]
      },
    },
    {
      id: "l1-permissions",
      phase: "phase-1",
      title: "Permissions",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations", "Penetration Testing"],
      what: "Read, write and execute bits for owner, group and others, plus special bits such as setuid and the sticky bit.",
      why: "Permission mistakes are one of the most common paths to privilege escalation.",
      prereqs: ["Linux filesystem"],
      practice: [
        "Create a file, change its mode with chmod using both octal and symbolic notation, and verify with ls -l.",
        "Find all setuid binaries on your system with find and explain why each exists.",
      ],
      resources: [
        { name: "Linux Journey: Permissions", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
        "verificationNote": "Linux Fundamentals directly covers permission management. Linux Privilege Escalation covers permissions partially in the context of special permissions and writable files or directories.",
        "modules": [
          {
            "title": "Linux Fundamentals",
            "url": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
            "relationship": "direct"
          },
          {
            "title": "Linux Privilege Escalation",
            "url": "https://academy.hackthebox.com/course/preview/linux-privilege-escalation",
            "relationship": "partial"
          }
        ]
      },
    },
    {
      id: "l1-users-groups",
      phase: "phase-1",
      title: "Users and groups",
      difficulty: "Beginner",
      estimatedMinutes: { min: 45, max: 75 },
      recommendedStart: true,
      paths: ["Foundations", "SOC / Blue Team"],
      what: "How accounts and groups are defined (/etc/passwd, /etc/group), what root is, and how sudo grants limited elevation.",
      why: "Account and group membership decides what an attacker can reach after a foothold. Defenders audit it constantly.",
      prereqs: ["Permissions"],
      practice: [
        "List the users on your system and identify which ones have a login shell.",
        "Explain why storing password hashes in /etc/passwd is not the modern approach and where they live instead.",
      ],
      resources: [
        { name: "Linux Journey: Users and Groups", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
        "verificationNote": "The Linux Fundamentals module includes a dedicated User Management section. The direct module page was opened on the official Academy domain.",
        "modules": [
          {
            "title": "Linux Fundamentals",
            "url": "https://academy.hackthebox.com/module/details/18",
            "relationship": "direct"
          }
        ]
      },
    },
    {
      id: "l1-processes-services",
      phase: "phase-1",
      title: "Processes and services",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Foundations", "SOC / Blue Team"],
      what: "Running programs, process IDs, parent/child relationships, signals, and how services start at boot under systemd.",
      why: "Malicious activity usually shows up as an unexpected process or service. Knowing what normal looks like is the detection skill.",
      prereqs: ["Users and groups"],
      practice: [
        "Start a background process, find its PID with ps, and stop it with a signal.",
        "List running services with systemctl and note any you cannot identify.",
      ],
      resources: [
        { name: "Linux Journey: Processes", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
        "verificationNote": "The official Linux Fundamentals page includes a Service and Process Management section and describes service management; this is a direct match.",
        "modules": [
          {
            "title": "Linux Fundamentals",
            "url": "https://academy.hackthebox.com/course/preview/linux-fundamentals",
            "relationship": "direct"
          }
        ]
      },
    },
    {
      id: "l1-bash-basics",
      phase: "phase-1",
      title: "Bash basics",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Foundations", "Penetration Testing"],
      what: "Variables, loops, conditionals and simple scripts in Bash.",
      why: "Small scripts automate repetitive recon, parsing and cleanup work. They are also how many tools are glued together.",
      prereqs: ["Essential commands"],
      practice: [
        "Write a script that loops over a list of hostnames and prints whether each one resolves.",
        "Add argument checking so the script prints usage when run with no arguments.",
      ],
      resources: [
        { name: "The Linux Command Line (William Shotts, free book)", url: "https://linuxcommand.org/tlcl.php", kind: "community" },
      ],
      academy: {
        "status": "direct_match",
        "checkedOn": "2026-11-30",
        "evidenceUrl": "https://academy.hackthebox.com/course/preview/introduction-to-bash-scripting",
        "verificationNote": "Introduction to Bash Scripting covers variables, arrays, conditional execution, loops, branches, functions, and basic scripts; this is a direct match.",
        "modules": [
          {
            "title": "Introduction to Bash Scripting",
            "url": "https://academy.hackthebox.com/course/preview/introduction-to-bash-scripting",
            "relationship": "direct"
          }
        ]
      },
    },
    {
      id: "l1-essential-commands",
      phase: "phase-1",
      title: "Essential commands",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "grep, find, sed, awk, cut, sort, uniq, curl, ssh and the habit of combining them.",
      why: "These commands handle most log parsing, file searching and quick data extraction in real investigations.",
      prereqs: ["Command line basics"],
      practice: [
        "Use grep and awk together to count the most common values in a column of a CSV file.",
        "Use curl to fetch a web page and save only the response headers.",
      ],
      resources: [
        { name: "Linux Journey: Essential commands", url: "https://linuxjourney.com", kind: "community" },
        { name: "explainshell", url: "https://explainshell.com", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },

    // ---------- Phase 2 — Networking ----------
    {
      id: "n2-tcp-ip",
      phase: "phase-2",
      title: "TCP/IP",
      difficulty: "Beginner",
      estimatedMinutes: { min: 75, max: 120 },
      recommendedStart: true,
      paths: ["Foundations", "Penetration Testing"],
      what: "The internet protocol suite: link, internet, transport and application layers, and how TCP establishes and closes connections.",
      why: "Every scan, exploit and detection rule depends on how TCP and IP behave.",
      prereqs: ["How computers work"],
      practice: [
        "Capture a TCP handshake with Wireshark on a local connection and label the SYN, SYN-ACK and ACK packets.",
      ],
      resources: [
        { name: "Wireshark documentation", url: "https://www.wireshark.org/docs/", kind: "official" },
        { name: "IETF RFC Editor (protocol specifications)", url: "https://www.rfc-editor.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "n2-osi-model",
      phase: "phase-2",
      title: "OSI model",
      difficulty: "Beginner",
      estimatedMinutes: { min: 45, max: 60 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "The seven-layer reference model used to describe where a protocol or fault sits.",
      why: "A shared vocabulary for troubleshooting and for explaining what a given attack targets.",
      prereqs: ["TCP/IP"],
      practice: [
        "Place HTTP, Ethernet, IP and TCP on the OSI layers and explain each placement.",
      ],
      resources: [
        { name: "Cloudflare Learning Center", url: "https://www.cloudflare.com/learning/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "n2-ip-subnetting",
      phase: "phase-2",
      title: "IP addressing and subnetting",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Foundations", "Penetration Testing"],
      what: "IPv4 addresses, CIDR notation, network and broadcast addresses, and how to split a network into subnets.",
      why: "You cannot scope a scan, read a firewall rule or map an attack surface without knowing which hosts belong together.",
      prereqs: ["TCP/IP", "OSI model"],
      practice: [
        "Without a calculator, work out the usable host range for 192.168.10.0/26.",
        "Split 10.0.0.0/24 into four equal subnets and list each network address.",
      ],
      resources: [
        { name: "Wireshark documentation", url: "https://www.wireshark.org/docs/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "n2-dns",
      phase: "phase-2",
      title: "DNS",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations", "Penetration Testing"],
      what: "How names become addresses: record types (A, AAAA, CNAME, MX, TXT, NS), resolvers and caching.",
      why: "DNS reveals infrastructure during recon and is a common place for misconfiguration and abuse.",
      prereqs: ["TCP/IP"],
      practice: [
        "Use dig to query A, MX and TXT records for a domain you own or a well-known public domain.",
        "Explain what a CNAME chain is and why it matters for attack surface.",
      ],
      resources: [
        { name: "Cloudflare Learning Center: DNS", url: "https://www.cloudflare.com/learning/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "n2-http-https",
      phase: "phase-2",
      title: "HTTP/HTTPS",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations", "Web Security"],
      what: "Request and response structure, methods, status codes, headers, and how TLS wraps HTTP.",
      why: "Web applications are the most common attack surface. Everything in Phase 4 builds on this.",
      prereqs: ["TCP/IP"],
      practice: [
        "Use curl -v against a site and label the request line, headers and status code.",
        "Explain what changes when the same request is sent over HTTPS.",
      ],
      resources: [
        { name: "MDN Web Docs: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "n2-ports-protocols",
      phase: "phase-2",
      title: "Ports and protocols",
      difficulty: "Beginner",
      estimatedMinutes: { min: 45, max: 75 },
      recommendedStart: false,
      paths: ["Foundations", "Penetration Testing"],
      what: "TCP and UDP ports, the well-known services that use them, and what a listening socket means.",
      why: "Port knowledge is the basis of service identification and of reading any scan output.",
      prereqs: ["TCP/IP"],
      practice: [
        "Use ss -tulpn on Linux to list listening ports and match each to a process.",
        "Name the default port for SSH, HTTP, HTTPS, DNS and SMTP from memory, then check.",
      ],
      resources: [
        { name: "Nmap Network Scanning (free book)", url: "https://nmap.org/book/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "n2-troubleshooting",
      phase: "phase-2",
      title: "Network troubleshooting",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 120 },
      recommendedStart: false,
      paths: ["Foundations", "SOC / Blue Team"],
      what: "Using ping, traceroute, ss, tcpdump and Wireshark to find where a connection fails.",
      why: "Diagnosing why something cannot connect is the same skill as finding why a service is exposed or misbehaving.",
      prereqs: ["Ports and protocols", "DNS"],
      practice: [
        "Deliberately block a port with a local firewall rule, confirm the failure with a connection test, then undo it.",
      ],
      resources: [
        { name: "Wireshark documentation", url: "https://www.wireshark.org/docs/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },

    // ---------- Phase 3 — Cybersecurity Fundamentals ----------
    {
      id: "s3-security-concepts",
      phase: "phase-3",
      title: "Security concepts",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "Confidentiality, integrity and availability (the CIA triad), risk, and the difference between a threat, a vulnerability and an exploit.",
      why: "These terms appear in every report, alert and job description. Using them precisely avoids costly misunderstandings.",
      prereqs: [],
      practice: [
        "Pick a web app you use and list one threat, one vulnerability and one control for each CIA property.",
      ],
      resources: [
        { name: "MITRE ATT&CK knowledge base", url: "https://attack.mitre.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "s3-auth-authz",
      phase: "phase-3",
      title: "Authentication and authorization",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Foundations", "Web Security"],
      what: "Authentication proves who you are; authorization decides what you may do. Covers passwords, MFA and access control models.",
      why: "Most serious breaches involve someone being allowed to do something they should not. This is the core distinction.",
      prereqs: ["Security concepts"],
      practice: [
        "Describe how a login differs from a permission check in a web app you use, with one example of each.",
      ],
      resources: [
        { name: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "s3-encryption-basics",
      phase: "phase-3",
      title: "Encryption basics",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Foundations", "Cryptography"],
      what: "Symmetric and asymmetric encryption, hashing, and the difference between encoding, encryption and hashing.",
      why: "Misunderstanding these three leads to real vulnerabilities, such as storing secrets as Base64 instead of hashing or encrypting them properly.",
      prereqs: ["Security concepts"],
      practice: [
        "Encode a string in Base64, then hash it with SHA-256. Explain why only one of these hides information.",
      ],
      resources: [
        { name: "CyberChef (browser tool for encoding and hashing)", url: "https://gchq.github.io/CyberChef/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "s3-vulnerability-categories",
      phase: "phase-3",
      title: "Common vulnerability categories",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Foundations", "Web Security"],
      what: "Broad families of weakness: injection, broken access control, misconfiguration, cryptographic failures and memory safety issues.",
      why: "Grouping vulnerabilities into families lets you learn one pattern and recognise many instances.",
      prereqs: ["Security concepts"],
      practice: [
        "Match five well-known CVE descriptions in the public NVD to a vulnerability family.",
      ],
      resources: [
        { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "s3-threat-modeling",
      phase: "phase-3",
      title: "Threat modeling",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 120 },
      recommendedStart: false,
      paths: ["Foundations", "SOC / Blue Team"],
      what: "Structured ways to ask what could go wrong with a system, such as STRIDE or attack trees, and what to do about each risk.",
      why: "It turns vague worry into a prioritised list of things to defend or test.",
      prereqs: ["Security concepts", "Common vulnerability categories"],
      practice: [
        "Draw a data flow diagram for a simple login service and apply STRIDE to each arrow.",
      ],
      resources: [
        { name: "OWASP Threat Modeling resources", url: "https://owasp.org/www-community/Threat_Modeling", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "s3-security-ethics",
      phase: "phase-3",
      title: "Security ethics",
      difficulty: "Beginner",
      estimatedMinutes: { min: 30, max: 45 },
      recommendedStart: true,
      paths: ["Foundations"],
      what: "Authorization and scope, responsible disclosure, privacy, and the legal limits on testing systems you do not own.",
      why: "Skill without ethics causes harm and can end careers. Everything in this roadmap assumes authorized, legal practice.",
      prereqs: [],
      practice: [
        "Read a public responsible disclosure policy from a company and summarise what it asks researchers to do.",
      ],
      resources: [
        { name: "Hack The Box Academy", url: "https://academy.hackthebox.com", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },

    // ---------- Phase 4 — Web Security ----------
    {
      id: "w4-http-requests-responses",
      phase: "phase-4",
      title: "HTTP requests and responses",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Web Security"],
      what: "Methods, headers, bodies, cookies in headers, redirects and status codes as they appear in real traffic.",
      why: "Web testing is largely the art of changing one part of a request and observing the response.",
      prereqs: ["HTTP/HTTPS"],
      practice: [
        "Use a proxy such as Burp Community or OWASP ZAP to intercept one request and change a header.",
      ],
      resources: [
        { name: "MDN Web Docs: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "official" },
        { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-cookies-sessions",
      phase: "phase-4",
      title: "Cookies and sessions",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Web Security"],
      what: "How servers remember users with session cookies, and the flags that protect them: Secure, HttpOnly, SameSite.",
      why: "Session handling bugs let attackers impersonate users without knowing their password.",
      prereqs: ["HTTP requests and responses"],
      practice: [
        "Log into a test application, find the session cookie in browser developer tools, and note its flags.",
      ],
      resources: [
        { name: "OWASP Session Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-auth-security",
      phase: "phase-4",
      title: "Authentication security",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 120 },
      recommendedStart: false,
      paths: ["Web Security", "Penetration Testing"],
      what: "Weak password policies, missing rate limits, insecure password reset flows and the importance of MFA.",
      why: "Authentication flaws are among the most common ways into applications.",
      prereqs: ["Cookies and sessions", "Authentication and authorization"],
      practice: [
        "On a deliberately vulnerable lab app, identify whether login attempts are rate-limited and describe what you would recommend.",
      ],
      resources: [
        { name: "OWASP Authentication Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html", kind: "official" },
        { name: "PortSwigger Web Security Academy: Authentication", url: "https://portswigger.net/web-security/authentication", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-sql-injection",
      phase: "phase-4",
      title: "SQL injection concepts",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Web Security", "Penetration Testing"],
      what: "How unsanitised input changes the meaning of a database query, and why parameterised queries prevent it.",
      why: "SQL injection is a classic, high-impact vulnerability and the clearest example of why input must never be trusted as code.",
      prereqs: ["HTTP requests and responses"],
      practice: [
        "On a lab app, explain why a query built by string concatenation is unsafe, then rewrite it with parameters.",
      ],
      resources: [
        { name: "OWASP SQL Injection Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html", kind: "official" },
        { name: "PortSwigger Web Security Academy: SQL injection", url: "https://portswigger.net/web-security/sql-injection", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-xss",
      phase: "phase-4",
      title: "XSS concepts",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Web Security"],
      what: "Cross-site scripting: reflected, stored and DOM-based variants, and how output encoding stops them.",
      why: "XSS lets an attacker run scripts in another user's browser, so it is central to modern web defence.",
      prereqs: ["HTTP requests and responses", "Cookies and sessions"],
      practice: [
        "On a lab app, find where user input is echoed into a page and state which encoding would be correct for that context.",
      ],
      resources: [
        { name: "OWASP XSS Prevention Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html", kind: "official" },
        { name: "PortSwigger Web Security Academy: XSS", url: "https://portswigger.net/web-security/cross-site-scripting", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-idor",
      phase: "phase-4",
      title: "IDOR",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Web Security", "Penetration Testing"],
      what: "Insecure direct object references: an application trusts an identifier from the user without checking ownership.",
      why: "IDOR is simple to exploit and common, and it is a clear lesson in server-side authorization.",
      prereqs: ["Authentication and authorization", "HTTP requests and responses"],
      practice: [
        "On a lab app with two test accounts, check whether account A can read account B's record by changing an ID.",
      ],
      resources: [
        { name: "OWASP Top 10: Broken Access Control", url: "https://owasp.org/Top10/A01_2021-Broken_Access_Control/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-path-traversal",
      phase: "phase-4",
      title: "Path traversal",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["Web Security"],
      what: "How ../ sequences in user-supplied file paths can escape an intended directory, and how canonicalisation prevents it.",
      why: "A small input-handling oversight can expose configuration files and secrets.",
      prereqs: ["Linux filesystem", "HTTP requests and responses"],
      practice: [
        "On a lab app, identify a file parameter and explain how the server should normalise and check the resolved path.",
      ],
      resources: [
        { name: "OWASP Path Traversal", url: "https://owasp.org/www-community/attacks/Path_Traversal", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "w4-owasp-top-10",
      phase: "phase-4",
      title: "OWASP Top 10",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Web Security", "Penetration Testing"],
      what: "The industry-standard list of the most critical web application risk categories, updated periodically.",
      why: "It gives you a checklist and a shared language for web risk that employers and reports use.",
      prereqs: ["SQL injection concepts", "XSS concepts", "IDOR", "Path traversal"],
      practice: [
        "For each category in the current OWASP Top 10, write one sentence describing a realistic example.",
      ],
      resources: [
        { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },

    // ---------- Phase 5 — Reconnaissance & Enumeration ----------
    {
      id: "r5-information-gathering",
      phase: "phase-5",
      title: "Information gathering",
      difficulty: "Beginner",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: true,
      paths: ["Penetration Testing"],
      what: "Collecting public information about a target: domains, staff, technologies and history, using passive sources first.",
      why: "Good recon is cheap, quiet and often reveals the most valuable paths in.",
      prereqs: ["DNS", "Security ethics"],
      practice: [
        "For a domain you are authorised to assess, list passive sources you checked and what each contributed.",
      ],
      resources: [
        { name: "MITRE ATT&CK: Reconnaissance tactic", url: "https://attack.mitre.org/tactics/TA0043/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "r5-asset-discovery",
      phase: "phase-5",
      title: "Asset discovery concepts",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Penetration Testing"],
      what: "Finding which hosts are alive in a defined scope, using ping sweeps, ARP on local networks and DNS records.",
      why: "You cannot protect or test assets you do not know exist. Discovery defines the scope.",
      prereqs: ["IP addressing and subnetting", "Ports and protocols"],
      practice: [
        "In a lab network you control, identify all live hosts in a /28 range and record how you found each.",
      ],
      resources: [
        { name: "Nmap Network Scanning (free book)", url: "https://nmap.org/book/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "r5-service-identification",
      phase: "phase-5",
      title: "Service identification",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 60, max: 120 },
      recommendedStart: false,
      paths: ["Penetration Testing"],
      what: "Determining what software is listening on a port and which version it is, using banners and scan fingerprints.",
      why: "The version tells you which weaknesses to research, and which ones to ignore.",
      prereqs: ["Ports and protocols"],
      practice: [
        "Run a version scan against a lab host and explain what each detected version implies for your assessment.",
      ],
      resources: [
        { name: "Nmap Network Scanning (free book)", url: "https://nmap.org/book/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "r5-web-enumeration",
      phase: "phase-5",
      title: "Web enumeration",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Penetration Testing", "Web Security"],
      what: "Discovering pages, directories, parameters and hidden endpoints on a web application within its authorised scope.",
      why: "Most web findings start with a page nobody linked to.",
      prereqs: ["HTTP/HTTPS", "Service identification"],
      practice: [
        "On a lab web server, use a wordlist-based directory search and record which responses differ in size or status.",
      ],
      resources: [
        { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "r5-reading-scan-results",
      phase: "phase-5",
      title: "Reading scan results",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Penetration Testing", "SOC / Blue Team"],
      what: "Interpreting port states (open, closed, filtered), confidence levels, false positives and the limits of automated scanners.",
      why: "Scanner output is a hypothesis. Knowing what it does and does not prove prevents wasted time and bad reports.",
      prereqs: ["Service identification"],
      practice: [
        "Compare two scans of the same lab host and explain every difference between them.",
      ],
      resources: [
        { name: "Nmap Network Scanning (free book)", url: "https://nmap.org/book/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "r5-attack-surface-map",
      phase: "phase-5",
      title: "Building an attack surface map",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Penetration Testing"],
      what: "Combining hosts, services, technologies and entry points into one model of what an attacker could reach.",
      why: "It turns scattered findings into a prioritised plan for testing or hardening.",
      prereqs: ["Asset discovery concepts", "Web enumeration", "Reading scan results"],
      practice: [
        "For a lab environment, draw a diagram of every exposed entry point and rank them by likely impact.",
      ],
      resources: [
        { name: "MITRE ATT&CK", url: "https://attack.mitre.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },

    // ---------- Phase 6 — Defensive Security ----------
    {
      id: "d6-log-analysis",
      phase: "phase-6",
      title: "Log analysis",
      difficulty: "Beginner",
      estimatedMinutes: { min: 90, max: 120 },
      recommendedStart: true,
      paths: ["SOC / Blue Team", "Digital Forensics"],
      what: "Reading system, web server and authentication logs, understanding timestamps and correlating events.",
      why: "Logs are the main evidence in detection and investigation.",
      prereqs: ["Essential commands", "Processes and services"],
      practice: [
        "Use grep and awk to find failed SSH login attempts in a sample auth log and count them per source address.",
      ],
      resources: [
        { name: "Linux Journey", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "d6-siem-fundamentals",
      phase: "phase-6",
      title: "SIEM fundamentals",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["SOC / Blue Team"],
      what: "What a SIEM collects, how events are normalised, how searches and correlation rules work.",
      why: "A SIEM is where most SOC analysts spend their day.",
      prereqs: ["Log analysis"],
      practice: [
        "Using any free SIEM or log platform you can run locally, write a query that counts events by user over an hour.",
      ],
      resources: [
        { name: "MITRE ATT&CK", url: "https://attack.mitre.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "d6-incident-response",
      phase: "phase-6",
      title: "Incident response",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["SOC / Blue Team", "Digital Forensics"],
      what: "The lifecycle: preparation, detection and analysis, containment, eradication, recovery and lessons learned.",
      why: "A calm, structured process limits damage and preserves evidence.",
      prereqs: ["Log analysis", "Threat modeling"],
      practice: [
        "Write a one-page incident playbook for a suspected account compromise in a fictional company.",
      ],
      resources: [
        { name: "NIST SP 800-61 Rev. 3: Incident Response Recommendations", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "d6-threat-detection",
      phase: "phase-6",
      title: "Threat detection",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["SOC / Blue Team"],
      what: "Writing detection logic from known attacker behaviour, and tuning it to reduce false positives.",
      why: "Detection is what turns logs into alerts someone acts on.",
      prereqs: ["SIEM fundamentals", "Common vulnerability categories"],
      practice: [
        "Read one public Sigma rule, explain its logic in plain words, and state two ways it could be evaded.",
      ],
      resources: [
        { name: "Sigma rules project", url: "https://github.com/SigmaHQ/sigma", kind: "community" },
        { name: "MITRE ATT&CK", url: "https://attack.mitre.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "d6-soc-workflows",
      phase: "phase-6",
      title: "SOC workflows",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: true,
      paths: ["SOC / Blue Team"],
      what: "Alert triage, escalation tiers, ticket hygiene and handover between shifts.",
      why: "Most SOC work is disciplined triage, not dramatic detection.",
      prereqs: ["Log analysis"],
      practice: [
        "Triage five sample alerts and write a one-line verdict and reason for each.",
      ],
      resources: [
        { name: "NIST SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "d6-basic-forensics",
      phase: "phase-6",
      title: "Basic digital forensics",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Digital Forensics", "SOC / Blue Team"],
      what: "Preserving evidence, creating disk images, hashing, and examining files and artefacts without altering them.",
      why: "Evidence that is changed during collection is often worthless.",
      prereqs: ["Filesystems", "Log analysis"],
      practice: [
        "Hash a file before and after copying it and confirm the hashes match. Explain why this matters for evidence.",
      ],
      resources: [
        { name: "The Sleuth Kit / Autopsy", url: "https://www.sleuthkit.org/autopsy/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },

    // ---------- Phase 7 — Specialized Paths ----------
    {
      id: "pt-methodology",
      phase: "phase-7",
      title: "Penetration testing methodology",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["Penetration Testing"],
      what: "Planning, reconnaissance, exploitation, post-exploitation and reporting, with written scope and rules of engagement.",
      why: "A methodical process produces repeatable results and defensible reports.",
      prereqs: ["Building an attack surface map", "Security ethics"],
      practice: [
        "Write a one-page rules-of-engagement document for a lab exercise you run yourself.",
      ],
      resources: [
        { name: "PTES Technical Guidelines", url: "https://www.pentest-standard.org/index.php/Main_Page", kind: "community" },
        { name: "Hack The Box Academy", url: "https://academy.hackthebox.com", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "pt-privilege-escalation",
      phase: "phase-7",
      title: "Privilege escalation basics",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 150, max: 240 },
      recommendedStart: false,
      paths: ["Penetration Testing"],
      what: "Moving from a low-privilege account to higher rights through misconfigurations, weak permissions and credential exposure.",
      why: "Gaining a foothold rarely ends the engagement. Escalation shows real impact.",
      prereqs: ["Permissions", "Users and groups", "Processes and services"],
      practice: [
        "On a lab host, list files and services that a normal user can change, and explain which ones would be risky.",
      ],
      resources: [
        { name: "Linux Journey", url: "https://linuxjourney.com", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "soc-alert-triage",
      phase: "phase-7",
      title: "Alert triage at scale",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["SOC / Blue Team"],
      what: "Prioritising high volumes of alerts, enrichment with context, and deciding when to escalate.",
      why: "Analysts who triage well catch real incidents instead of drowning in noise.",
      prereqs: ["SOC workflows", "Threat detection"],
      practice: [
        "Rank ten sample alerts by severity and business impact, and justify the order in writing.",
      ],
      resources: [
        { name: "MITRE ATT&CK", url: "https://attack.mitre.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "soc-detection-engineering",
      phase: "phase-7",
      title: "Detection engineering basics",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["SOC / Blue Team"],
      what: "Designing, testing and maintaining detection rules as code, including validation against known-good and known-bad data.",
      why: "Rules that were never tested fail quietly when they matter most.",
      prereqs: ["Threat detection", "SIEM fundamentals"],
      practice: [
        "Write one detection, then test it against a sample log file that contains both a benign and a malicious example.",
      ],
      resources: [
        { name: "Sigma rules project", url: "https://github.com/SigmaHQ/sigma", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "df-disk-memory",
      phase: "phase-7",
      title: "Disk and memory forensics basics",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 150, max: 240 },
      recommendedStart: false,
      paths: ["Digital Forensics"],
      what: "Examining disk images and memory captures for artefacts such as processes, network connections and deleted files.",
      why: "Memory often holds activity that never reached disk.",
      prereqs: ["Basic digital forensics"],
      practice: [
        "Open a published sample disk image in Autopsy and list the artefacts you can identify without guidance.",
      ],
      resources: [
        { name: "Volatility 3 (memory forensics framework)", url: "https://github.com/volatilityfoundation/volatility3", kind: "community" },
        { name: "Autopsy", url: "https://www.sleuthkit.org/autopsy/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "df-timeline-analysis",
      phase: "phase-7",
      title: "Timeline analysis",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Digital Forensics", "SOC / Blue Team"],
      what: "Building a single chronological view of events from multiple artefacts, and checking timestamps for accuracy.",
      why: "Timelines turn isolated facts into a story you can defend.",
      prereqs: ["Log analysis", "Basic digital forensics"],
      practice: [
        "Merge timestamps from two sample logs into one sorted list and note any clock skew you find.",
      ],
      resources: [
        { name: "The Sleuth Kit / Autopsy", url: "https://www.sleuthkit.org/autopsy/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "web-advanced-auth-api",
      phase: "phase-7",
      title: "Advanced authentication and API testing",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["Web Security"],
      what: "Testing token-based authentication, API authorisation and common API weaknesses within an authorised scope.",
      why: "Modern applications are largely APIs, and their authorisation logic is often the weakest part.",
      prereqs: ["Authentication security", "IDOR"],
      practice: [
        "On a lab API, map every endpoint and check which ones enforce ownership of the requested object.",
      ],
      resources: [
        { name: "OWASP API Security Top 10", url: "https://owasp.org/API-Security/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "web-client-side",
      phase: "phase-7",
      title: "Client-side security concepts",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 150 },
      recommendedStart: false,
      paths: ["Web Security"],
      what: "Risks in browser-side code: trust boundaries, CORS, content security policy and client-side storage.",
      why: "Browsers enforce many security rules, and misreading them causes real flaws.",
      prereqs: ["XSS concepts", "Cookies and sessions"],
      practice: [
        "Read the CORS and CSP documentation and explain what a permissive policy would allow.",
      ],
      resources: [
        { name: "MDN Web Docs: Content Security Policy", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP", kind: "official" },
        { name: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "re-assembly-basics",
      phase: "phase-7",
      title: "Assembly and x86-64 basics",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["Reverse Engineering"],
      what: "Registers, the stack, calling conventions and reading simple disassembly.",
      why: "Reverse engineering starts with reading what the CPU actually runs.",
      prereqs: ["How computers work", "Command line basics"],
      practice: [
        "Compile a small C program with debugging symbols and disassemble one function with objdump.",
      ],
      resources: [
        { name: "Linux man-pages (for tooling reference)", url: "https://man7.org/linux/man-pages/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "re-static-analysis",
      phase: "phase-7",
      title: "Static analysis with Ghidra",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 120, max: 180 },
      recommendedStart: false,
      paths: ["Reverse Engineering"],
      what: "Loading a binary into a disassembler and decompiler, naming functions and following data flow without running the code.",
      why: "Static analysis lets you study untrusted binaries safely.",
      prereqs: ["Assembly and x86-64 basics"],
      practice: [
        "Load a published practice binary in Ghidra and rename three functions based on what they do.",
      ],
      resources: [
        { name: "Ghidra project", url: "https://ghidra-sre.org", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "crypto-classical-encoding",
      phase: "phase-7",
      title: "Classical ciphers and encoding",
      difficulty: "Beginner",
      estimatedMinutes: { min: 60, max: 90 },
      recommendedStart: false,
      paths: ["Cryptography"],
      what: "Substitution and transposition ciphers, frequency analysis, and the difference between encoding and encryption.",
      why: "Classical ciphers are the gentlest introduction to how cryptanalysis thinks.",
      prereqs: ["Encryption basics"],
      practice: [
        "Break a short Caesar-ciphered message by frequency analysis and explain each step.",
      ],
      resources: [
        { name: "CyberChef", url: "https://gchq.github.io/CyberChef/", kind: "community" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
    {
      id: "crypto-usage-pitfalls",
      phase: "phase-7",
      title: "Modern cryptography usage pitfalls",
      difficulty: "Intermediate",
      estimatedMinutes: { min: 90, max: 120 },
      recommendedStart: false,
      paths: ["Cryptography", "Web Security"],
      what: "Why you should use vetted libraries, never invent algorithms, and common mistakes such as unsafe modes, weak randomness and reused nonces.",
      why: "Most real cryptographic failures come from misuse, not from broken algorithms.",
      prereqs: ["Encryption basics"],
      practice: [
        "Work through a published set of cryptography challenges and write down the mistake behind each break.",
      ],
      resources: [
        { name: "Cryptopals challenges", url: "https://cryptopals.com", kind: "community" },
        { name: "OWASP Cryptographic Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html", kind: "official" },
      ],
      academy: {
        "status": "unverified",
        "checkedOn": null,
        "evidenceUrl": null,
        "verificationNote": "No HTB Academy module has been verified for this topic yet; no module link is asserted.",
        "modules": []
      },
    },
  ];

  const RESOURCES = [
    { category: "Hack The Box (official)", items: [
      { name: "Hack The Box", url: "https://www.hackthebox.com", kind: "official", note: "Labs, machines and challenges." },
      HTB_OFFICIAL,
    ]},
    { category: "Free courses and practice (community)", items: [
      { name: "Linux Journey", url: "https://linuxjourney.com", kind: "community", note: "Beginner Linux and command line lessons." },
      { name: "OverTheWire: Bandit", url: "https://overthewire.org/wargames/bandit/", kind: "community", note: "Guided command line challenges that start from zero." },
      { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", kind: "official", note: "Free, practical web security labs." },
      { name: "Cryptopals", url: "https://cryptopals.com", kind: "community", note: "Progressive cryptography challenges." },
    ]},
    { category: "Reference and standards (official)", items: [
      { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", kind: "official", note: "The standard list of web risk categories." },
      { name: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/", kind: "official", note: "Concise guidance on secure implementation." },
      { name: "MITRE ATT&CK", url: "https://attack.mitre.org", kind: "official", note: "A knowledge base of adversary tactics and techniques." },
      { name: "MDN Web Docs: HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", kind: "official", note: "Clear documentation of HTTP." },
      { name: "NIST SP 800-61 Rev. 3", url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final", kind: "official", note: "Incident handling guidance." },
    ]},
    { category: "Tools", items: [
      { name: "Wireshark documentation", url: "https://www.wireshark.org/docs/", kind: "official", note: "Packet analysis." },
      { name: "Nmap Network Scanning (free book)", url: "https://nmap.org/book/", kind: "community", note: "Scanning and service discovery." },
      { name: "CyberChef", url: "https://gchq.github.io/CyberChef/", kind: "community", note: "Encoding, decoding and hashing in the browser." },
      { name: "Ghidra", url: "https://ghidra-sre.org", kind: "official", note: "Reverse engineering framework." },
      { name: "Autopsy", url: "https://www.sleuthkit.org/autopsy/", kind: "community", note: "Digital forensics platform." },
      { name: "Sigma rules", url: "https://github.com/SigmaHQ/sigma", kind: "community", note: "Shared detection rules." },
    ]},
  ];

  const START_HERE = [
    "Work through Phase 0 and Phase 1 first. Command line comfort is the single biggest accelerator.",
    "Spend about 20 minutes a day on one topic. Short, consistent sessions beat occasional marathons.",
    "Mark a topic complete only when you can explain it and have done at least one practice task.",
    "Set up a safe lab on your own machine or a virtual machine before you start any hands-on work.",
    "Practise only on systems you own or on platforms built for learning, such as Hack The Box and the resources above.",
    "Use the filters to focus on one learning path once Phases 0 to 3 feel solid.",
  ];

  window.HTB_ROADMAP = {
    PATHS,
    CAREER_PATHS,
    PHASES,
    TOPICS,
    RESOURCES,
    START_HERE,
  };
})();
