---
name: ask-wifi
description: Ask which WiFi skill fits your symptom. A router over the skills in this repo.
disable-model-invocation: true
---

# Ask WiFi

You don't remember every skill, so ask.

Before stating what a skill does, read that skill's SKILL.md. The summaries here are for orientation only.

## Redact

If the user pastes output, mask it before repeating it: Wi-Fi name as `<SSID-1>`, device address as `xx:xx:xx:xx:xx:xx`, public IP as `<public-ip>`, gateway as `192.168.x.1`.

## Rules

- **Ask one question at most**: what does the user see, and is a call running now? Then route.
- **Measuring is free, changing is not.** Skills that change a setting ask for a yes first.
- **No heavy tests during a live call.** If a call is running, route to `call-check` first, or run only light checks.
- Do not start background jobs. Every skill runs only when asked.

## Map the symptom to the skill

| What the user sees | Skill | Type |
|---|---|---|
| Lag, spikes or drops, cause unknown | **wifi-diagnose** | model-invoked, measures only |
| Slow even next to the router | **band-check** | model-invoked, measures only |
| Spikes about every half second, shared mouse or keyboard in use | **peer-radio-check** | model-invoked, measures only |
| Slow only when someone uploads or downloads | **busy-line** | model-invoked, measures only |
| Before or during a call | **call-check** | model-invoked, measures only |
| Wants to change router settings | **/router-audit** | user-invoked, changes settings |

## How to route

1. **Match the symptom.** Use the table. If two rows fit, start with the cheaper, narrower one.
2. **Not sure? Start at `wifi-diagnose`.** It measures the wireless last hop before it suspects the internet line, then names which sibling to run next.
3. **Call the Skill tool** with the chosen model-invoked skill name, for example `Call the Skill tool with "band-check"`.
4. **For `/router-audit`, tell the user to run it.** It is user-invoked, so the agent cannot start it. Say: "Type `/router-audit` to audit and change router settings one change at a time."
5. **Say plainly when nothing fits.** If the symptom is outside this table, say so rather than stretching a skill over it.

## Hand-offs between skills

- `wifi-diagnose` finds the weak part, then points to `band-check`, `peer-radio-check` or `busy-line`.
- `busy-line` may find that a router setting such as SQM is the lever. That is where `/router-audit` comes in.
- `call-check` is the quick look before or during a call. If it finds a problem, go to `wifi-diagnose`.

## The two things to remember

The agent measures first. A router change comes last, one change at a time, with a before and after number.
