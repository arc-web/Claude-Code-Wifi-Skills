#!/usr/bin/env node
// Checks every SKILL.md: frontmatter name matches its folder, a description exists,
// user-invoked skills pair disable-model-invocation with the Codex policy, promoted
// skills are in plugin.json and have a docs page, and no prose has an em-dash.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const plugin = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8"));
const shipped = new Set(plugin.skills.map((s) => s.replace(/^\.\//, "")));
const errors = [];

for (const bucket of readdirSync(join(root, "skills"))) {
  const dir = join(root, "skills", bucket);
  if (!statSync(dir).isDirectory()) continue;
  for (const name of readdirSync(dir)) {
    const skillDir = join(dir, name);
    if (!statSync(skillDir).isDirectory()) continue;
    const rel = `skills/${bucket}/${name}`;
    const file = join(skillDir, "SKILL.md");
    if (!existsSync(file)) { errors.push(`${rel}: missing SKILL.md`); continue; }
    const text = readFileSync(file, "utf8");
    const fm = text.match(/^---\n([\s\S]*?)\n---/);
    if (!fm) { errors.push(`${rel}: no frontmatter`); continue; }
    const get = (k) => (fm[1].match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [])[1];
    if (get("name") !== name) errors.push(`${rel}: name "${get("name")}" does not match folder`);
    if (!get("description")) errors.push(`${rel}: no description`);
    const userInvoked = get("disable-model-invocation") === "true";
    const yamlPath = join(skillDir, "agents/openai.yaml");
    if (!existsSync(yamlPath)) errors.push(`${rel}: missing agents/openai.yaml`);
    else {
      const policyOff = /allow_implicit_invocation:\s*false/.test(readFileSync(yamlPath, "utf8"));
      if (userInvoked !== policyOff) errors.push(`${rel}: invocation differs between SKILL.md and openai.yaml`);
    }
    const promoted = bucket === "wifi";
    if (promoted !== shipped.has(rel)) errors.push(`${rel}: plugin.json listing does not match bucket`);
    if (promoted && !existsSync(join(root, "docs/wifi", `${name}.md`))) errors.push(`${rel}: missing docs/wifi/${name}.md`);
  }
}

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  if (f === ".git" || f === "node_modules") return [];
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".md") ? [p] : [];
});
for (const p of walk(root)) {
  if (readFileSync(p, "utf8").includes("—")) errors.push(`${p.slice(root.length)}: em-dash`);
}

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("frontmatter, manifest, docs and em-dash checks passed");
