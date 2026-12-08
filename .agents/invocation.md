# Model-invoked vs user-invoked

Every `SKILL.md` in this repo is a skill. The one axis that splits them is **invocation**, who can reach it:

- **User-invoked**: reachable only by the human typing its name. Set `disable-model-invocation: true` in the frontmatter (Claude Code) and `policy.allow_implicit_invocation: false` in `agents/openai.yaml` (Codex). The `description` is human-facing: a one-line summary for someone browsing slash commands. No trigger lists.
- **Model-invoked**: reachable by model or user. The default: omit `disable-model-invocation` and the `policy` block. The `description` is model-facing and keeps rich trigger phrasing ("Use when the user reports Zoom lag, ...") so auto-invocation fires. The test: could the agent usefully reach for this on its own when someone says "my WiFi is bad"?

Skills that change something the user owns (a router setting, a system setting) stay user-invoked. Skills that only measure can be model-invoked.

Every skill also carries an `agents/openai.yaml` beside its `SKILL.md` with `interface.display_name` and `interface.short_description`, plus the policy block for user-invoked skills. Keep the two in sync.

## Dependencies between skills

Express a dependency as an explicit instruction to **call the Skill tool** with the named skill (`Call the Skill tool with "wifi-diagnose"`), never a `../other-skill/FILE.md` cross-reference. Shared reference material lives inside the skill that owns it.

Only a model-invoked skill can be reached this way. When a step needs a user-invoked skill, tell the human to run it: "tell the user to run `/router-audit`".
