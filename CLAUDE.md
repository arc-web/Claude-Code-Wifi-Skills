Skills are organized into bucket folders under `skills/`:

- `wifi/`: the promoted set, shipped in the plugin
- `in-progress/`: beta: public on purpose, feedback wanted, not shipped in the plugin
- `deprecated/`: no longer used

Every skill in `wifi/` must have a reference in the top-level `README.md`, an entry in `.claude-plugin/plugin.json`'s `skills` array, and a docs page at `docs/wifi/<skill-name>.md`. Skills in `in-progress/` and `deprecated/` must not appear in any of the three. Run `claude plugin validate .` (its one warning, that this `CLAUDE.md` is not shipped as plugin context, is expected: this file is for contributors) and `node scripts/check-frontmatter.mjs` after touching a skill or a manifest.

Install commands are copied verbatim from [.agents/install-block.md](./.agents/install-block.md). [ADR 0001](./.agents/adr/0001-ship-as-a-claude-code-plugin.md) records why this ships as a plugin.

Each bucket folder has a `README.md` listing every skill with a one-line description, the name linked to its `SKILL.md`. The `wifi/` README and the top-level `README.md` group entries into **User-invoked** and **Model-invoked**. See [.agents/invocation.md](./.agents/invocation.md).

When you add, rename, or change the behaviour of a skill in `wifi/`, create or re-sync its docs page following [.agents/writing-docs.md](./.agents/writing-docs.md), and update [`ask-wifi`](./skills/wifi/ask-wifi/SKILL.md), the router that maps every symptom to a skill. A router that names a skill that no longer exists lies.

## The rules every skill keeps

- **Measure first, change one thing, measure again.** No skill changes a setting without a before and after number and a written rollback.
- **Ask before changing.** Measuring is free. A change to a router, a system setting or anything needing `sudo` is explained (what, why, side effect, rollback) and waits for a yes.
- **Never slow a live call.** Heavy tests wait until no call is running.
- **No background jobs.** No cron, launchd agents, scheduled tasks or monitors. A skill runs when someone asks.
- **Redact.** SSIDs, MAC addresses, public IPs and account details are masked in everything shown. Examples use `192.168.x.1`, `<SSID-1>`, `xx:xx:xx:xx:xx:xx`.

No em-dashes anywhere in this repo's prose. Rewrite the sentence with a comma, colon, period or parentheses.

To (re)link every skill outside `deprecated/` into `~/.claude/skills` and `~/.agents/skills` for local development, run `scripts/link-skills.sh`.
