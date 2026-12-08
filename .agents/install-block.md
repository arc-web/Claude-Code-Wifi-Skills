# The canonical install block

One install story, one wording. `README.md` and every changelog entry say **this** and nothing else. Change it here first, then propagate. Every command below has been run against this repo before it was written here; a route nobody has run stays out.

## Claude Code

<canonical-block name="claude-code">

```bash
claude plugin marketplace add arc-web/Claude-Code-Wifi-Skills
claude plugin install wifi-skills@claude-code-wifi-skills
```

To update: `claude plugin marketplace update claude-code-wifi-skills`.

</canonical-block>

## Any other agent, or editable files

<canonical-block name="manual">

```bash
git clone https://github.com/arc-web/Claude-Code-Wifi-Skills.git
cd claude-code-wifi-skills && scripts/link-skills.sh
```

The script links each skill into `~/.claude/skills` and `~/.agents/skills`. To update, `git pull`.

</canonical-block>
