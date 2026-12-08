## What it does

`/ask-wifi` is the router over all the WiFi skills. You tell it what you see, and it names the skill that fits. It does not measure or change anything itself.

It reads the skill's own file before describing it, so the answer reflects what the skill actually does today.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/ask-wifi`, and the agent won't reach for it on its own.
- **Trigger boundary.** Reach for this when you do not know which skill to use, ideally before the call that is going wrong.

| What you see | Skill |
|---|---|
| Lag, spikes or drops | [wifi-diagnose](./wifi-diagnose.md) |
| Slow even next to the router | [band-check](./band-check.md) |
| Spikes about every half second, shared mouse or keyboard | [peer-radio-check](./peer-radio-check.md) |
| Slow only when someone uploads or downloads | [busy-line](./busy-line.md) |
| Before or during a call | [call-check](./call-check.md) |
| Want to change router settings | [router-audit](./router-audit.md) |

## Where it fits

It is the front door. It runs first, hands you to one skill, and gets out of the way. When a skill is user-invoked, such as `/router-audit`, `/ask-wifi` tells you to type it, because the agent cannot start it for you.

## Common questions

**Why not just run everything?**
Because the tests are not free. A heavy speed test during a live call makes the call worse. Picking the narrow skill first keeps the checks short.

**What if nothing in the table fits?**
It says so. It does not stretch a skill over a problem it was not built for.

**I am not sure what is wrong.**
It starts you at [wifi-diagnose](./wifi-diagnose.md), which measures the wireless last hop before it suspects the internet line.

## It's working if

- You get exactly one next skill, with a one-line reason.
- A user-invoked skill is offered as "type `/name`", not started for you.
- No test runs during a live call.
