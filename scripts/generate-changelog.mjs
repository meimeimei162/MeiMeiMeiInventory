import { readFileSync, writeFileSync } from "node:fs";

const entries = JSON.parse(readFileSync("content/changelog.json", "utf8"));
const sections = [["added", "Added"], ["changed", "Changed"], ["fixed", "Fixed"], ["removed", "Removed"]];

const body = entries.map(e => {
  const parts = sections
    .filter(([key]) => e[key] && e[key].length)
    .map(([key, title]) => `**${title}**\n${e[key].map(x => `- ${x}`).join("\n")}`);
  return `### Version ${e.version} (${e.date})\n\n${parts.join("\n\n")}`;
}).join("\n\n---\n\n");

writeFileSync("content/Changelog.md",
`---
title: Changelog
description: Updates to Mei Mei Incremental.
---

Latest version: **${entries[0].version}**

${body}
`);
