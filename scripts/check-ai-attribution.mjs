#!/usr/bin/env node
// Rejects commits and PR descriptions that credit an AI tool as a contributor
// (Co-Authored-By trailers, "Generated with ..." footers, AI bot authors).
//
// Usage:
//   node scripts/check-ai-attribution.mjs <commit-msg-file>   # git commit-msg hook
//   node scripts/check-ai-attribution.mjs --range <a>..<b>    # CI: every commit in a range
//   node scripts/check-ai-attribution.mjs --env PR_BODY       # CI: text in an env var

import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const AI =
  "claude|anthropic|openai|chatgpt|gpt-?\\d|copilot|cursor|gemini|codex|devin-ai|aider|codeium|windsurf|tabnine|amazon q|codewhisperer|sourcegraph cody|google jules";

const MESSAGE_RULES = [
  { name: "AI co-author trailer", re: new RegExp(`^\\s*co-authored-by:.*(${AI})`, "im") },
  { name: "AI co-author trailer", re: /^\s*co-authored-by:.*noreply@anthropic\.com/im },
  { name: '"Generated with/by AI" footer', re: new RegExp(`generated (with|by|using) \\[?(${AI}|an? ai\\b|ai\\b)`, "i") },
  { name: '"Generated with/by AI" footer', re: /🤖\s*generated/i },
];

const IDENTITY_RULE = new RegExp(`(${AI})`, "i");

function checkText(text) {
  const hits = new Set();
  for (const line of text.split("\n")) {
    const rule = MESSAGE_RULES.find((r) => r.re.test(line));
    if (rule) hits.add(`${rule.name}: ${line.trim()}`);
  }
  return [...hits];
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

function fail(where, problems) {
  console.error(`\n✖ ${where} credits an AI tool, which this repo does not allow:`);
  for (const p of problems) console.error(`    ${p}`);
  return 1;
}

const [mode, arg] = process.argv.slice(2);
let status = 0;

if (mode === "--range") {
  const shas = git("rev-list", arg).split("\n").filter(Boolean);
  for (const sha of shas) {
    const msg = git("log", "-1", "--format=%B", sha);
    const who = git("log", "-1", "--format=%an <%ae>|%cn <%ce>", sha).trim().split("|");
    const problems = checkText(msg);
    for (const id of who) {
      if (IDENTITY_RULE.test(id)) problems.push(`AI author/committer: ${id}`);
    }
    if (problems.length) status = fail(`Commit ${sha.slice(0, 7)}`, problems);
  }
  if (!status) console.log(`✓ ${shas.length} commit(s) checked, no AI attribution.`);
} else if (mode === "--env") {
  const problems = checkText(process.env[arg] ?? "");
  if (problems.length) status = fail(`$${arg}`, problems);
  else console.log(`✓ $${arg} has no AI attribution.`);
} else if (mode) {
  const msg = readFileSync(mode, "utf8")
    .split("\n")
    .filter((l) => !l.startsWith("#"))
    .join("\n");
  const problems = checkText(msg);
  if (problems.length) {
    status = fail("This commit message", problems);
    console.error("\n  Remove those lines and commit again.\n");
  }
} else {
  console.error("usage: check-ai-attribution.mjs <msg-file> | --range a..b | --env VAR");
  status = 2;
}

process.exit(status);
