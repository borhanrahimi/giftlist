#!/usr/bin/env node
// Creates phase labels and one GitHub issue per unchecked roadmap task.
// Source of truth: docs/ROADMAP.md. Requires an authenticated `gh` CLI
// and must be run from inside the repo (it uses the current repo's remote).
//
//   node scripts/create-issues.mjs            # create labels + issues
//   node scripts/create-issues.mjs --dry-run  # print what would be created
//
// Safe to re-run: issues whose title already exists are skipped.

import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const dryRun = process.argv.includes("--dry-run");
const roadmap = readFileSync(new URL("../docs/ROADMAP.md", import.meta.url), "utf8");

const colors = ["1d76db", "0e8a16", "fbca04", "d93f0b", "5319e7", "b60205"];
const phases = [];
let current = null;

for (const line of roadmap.split("\n")) {
  const heading = line.match(/^## Phase (\d+): (.+?)\s*[✅🚧⏳]?\s*$/u);
  if (heading) {
    const n = Number(heading[1]);
    current = n === 0 ? null : { n, name: heading[2].trim(), tasks: [] };
    if (current) phases.push(current);
    continue;
  }
  const task = line.match(/^- \[ \] (.+)$/);
  if (current && task) current.tasks.push(task[1].trim());
}

const gh = (...args) => execFileSync("gh", args, { encoding: "utf8" });
const strip = (s) => s.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`/g, "");

const existing = dryRun
  ? new Set()
  : new Set(JSON.parse(gh("issue", "list", "--state", "all", "--limit", "500", "--json", "title")).map((i) => i.title));

for (const phase of phases) {
  const label = `phase-${phase.n}`;
  if (dryRun) console.log(`\nlabel ${label}: Phase ${phase.n}: ${phase.name}`);
  else
    gh("label", "create", label, "--force", "--color", colors[(phase.n - 1) % colors.length],
      "--description", `Phase ${phase.n}: ${phase.name}`.slice(0, 100));

  for (const task of phase.tasks) {
    const title = `[P${phase.n}] ${strip(task)}`.slice(0, 250);
    if (existing.has(title)) { console.log(`skip (exists): ${title}`); continue; }
    const body = [
      `**Phase ${phase.n}: ${phase.name}**`,
      "",
      `Task from [docs/ROADMAP.md](../blob/main/docs/ROADMAP.md):`,
      "",
      `> ${task}`,
      "",
      "Definition of done: usable, tested, and documented (see the roadmap).",
    ].join("\n");
    if (dryRun) { console.log(`  issue: ${title}`); continue; }
    const url = gh("issue", "create", "--title", title, "--body", body, "--label", label).trim();
    console.log(`created: ${url}`);
  }
}
