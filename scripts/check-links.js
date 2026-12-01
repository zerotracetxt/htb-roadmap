#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const TIMEOUT_MS = 15_000;
const MAX_CONCURRENCY = 6;

function sourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "tests") return [];
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(fullPath);
    return /\.(?:html|js|md)$/i.test(entry.name) ? [fullPath] : [];
  });
}

function trimMarkdownPunctuation(value) {
  let url = value.replace(/[.,;!?]+$/g, "");
  while (url.endsWith(")") && (url.match(/\(/g) || []).length < (url.match(/\)/g) || []).length) {
    url = url.slice(0, -1);
  }
  return url;
}

function collectLinks(files = sourceFiles(ROOT)) {
  const links = new Map();
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(/https?:\/\/[^\s"'<>`]+/g)) {
      const raw = trimMarkdownPunctuation(match[0]);
      let normalized;
      try {
        const parsed = new URL(raw);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") continue;
        if (["localhost", "127.0.0.1", "::1"].includes(parsed.hostname)) continue;
        parsed.hash = "";
        normalized = parsed.toString();
      } catch {
        continue;
      }
      if (!links.has(normalized)) links.set(normalized, new Set());
      links.get(normalized).add(path.relative(ROOT, file));
    }
  }
  return links;
}

async function requestStatus(url, method) {
  const response = await fetch(url, {
    method,
    redirect: "follow",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { "user-agent": "htb-roadmap-link-checker/1.0", ...(method === "GET" ? { range: "bytes=0-0" } : {}) },
  });
  const status = response.status;
  if (response.body) await response.body.cancel().catch(() => {});
  return status;
}

function shouldFallbackToGet(status) {
  return [403, 404, 405, 501].includes(status);
}

async function checkLink(url) {
  let lastError = "";
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      let status = await requestStatus(url, "HEAD");
      if (shouldFallbackToGet(status)) status = await requestStatus(url, "GET");
      if (status >= 200 && status < 400) return { kind: "ok", status };
      if ([401, 403, 429].includes(status)) return { kind: "inconclusive", status };
      return { kind: "broken", status };
    } catch (error) {
      lastError = error.name === "TimeoutError" ? "timeout" : error.message;
      if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 700));
    }
  }
  return { kind: "inconclusive", status: lastError || "network error" };
}

async function run() {
  const links = collectLinks();
  const entries = [...links.entries()];
  const results = new Array(entries.length);
  let cursor = 0;
  async function worker() {
    while (true) {
      const index = cursor;
      cursor += 1;
      if (index >= entries.length) return;
      const [url, files] = entries[index];
      results[index] = { url, files: [...files], ...(await checkLink(url)) };
      process.stdout.write(`Checked ${index + 1}/${entries.length}\r`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(MAX_CONCURRENCY, entries.length) }, worker));
  process.stdout.write("\n");

  const broken = results.filter((result) => result.kind === "broken");
  const inconclusive = results.filter((result) => result.kind === "inconclusive");
  console.log(`Checked ${results.length} unique HTTP(S) links from ${new Set([...links.values()].flatMap((files) => [...files])).size} source files.`);
  for (const result of inconclusive) console.log(`INCONCLUSIVE ${result.status}: ${result.url} (${result.files.join(", ")})`);
  for (const result of broken) console.error(`BROKEN ${result.status}: ${result.url} (${result.files.join(", ")})`);
  if (broken.length) {
    console.error(`${broken.length} broken link(s); fix them or document a known temporary outage.`);
    process.exitCode = 1;
  } else if (inconclusive.length) {
    console.log(`${inconclusive.length} link(s) could not be conclusively checked; review the URLs above.`);
  } else {
    console.log("All links responded successfully.");
  }
}

if (require.main === module) run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

module.exports = { collectLinks, shouldFallbackToGet, trimMarkdownPunctuation };
