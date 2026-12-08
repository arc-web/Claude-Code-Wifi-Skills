# WiFi

Skills for diagnosing and fixing WiFi on the machines you use for calls.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[ask-wifi](./ask-wifi/SKILL.md)**: Describe the symptom and get routed to the right skill.
- **[router-audit](./router-audit/SKILL.md)**: Map every router setting and change them one at a time, with a before and after for each.

## Model-invoked

- **[wifi-diagnose](./wifi-diagnose/SKILL.md)**: Read-only diagnosis of WiFi lag, spikes and drops, focused on the long tail of the last hop.
- **[band-check](./band-check/SKILL.md)**: Find a machine stuck on 2.4 GHz near the router and move it to 5 GHz.
- **[peer-radio-check](./peer-radio-check/SKILL.md)**: Find the spikes caused by AirDrop, Handoff and shared mouse and keyboard, and lay out the trade.
- **[busy-line](./busy-line/SKILL.md)**: Measure delay under load and find whether the router or the line is the limit.
- **[call-check](./call-check/SKILL.md)**: Check a machine is ready for a video call without slowing a live one.
