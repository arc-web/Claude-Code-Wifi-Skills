## What it does

`/router-audit` lists every setting on your router, sorts each one into "can change", "cannot change" or "locked by the internet provider", and ties it to the outcome it affects. Then it changes settings with you, **one change at a time**, measuring before and after.

The agent never guesses what a setting does. It measures the same thing the same way before and after, and keeps or rolls back the change based on the numbers.

## When to reach for it

- **Invocation mode.** You invoke this by typing `/router-audit`, and the agent won't reach for it on its own, because it changes things you own.
- **Trigger boundary.** Reach for this when you want to change router settings, or want a clear map of what your router lets you change. For a Mac stuck on the slow band, use [band-check](./band-check.md). For delay only when someone uploads or downloads, start with [busy-line](./busy-line.md), which may point you here for the SQM setting.

## Prerequisites

Admin access to the router: the vendor app, the router's web page, or its own API. You stay signed in yourself. The agent does not need the admin password in chat. Without admin access, the agent can list only what the Mac can see and marks router settings "not visible".

## One change at a time

The skill follows one loop per setting: measure, record the old value, ask you, change that one thing, measure the same way, keep or roll back. Before each change it tells you what changes, why, the side effect and how to undo it, and waits for your yes.

Typical candidates are SQM (smart queue management), local DNS caching, band steering, IPv6, firmware, router placement, and a wired cable for a desk machine. Heavy speed tests never run while a video call is live.

You get two things to keep: a settings table, and a simple system map (line, router, radios, devices, settings, outcomes). The agent puts them in its reply, not in a file.

## Where it fits

Usually runs after [wifi-diagnose](./wifi-diagnose.md) or [busy-line](./busy-line.md) has shown which outcome is weak. Afterwards, re-run the diagnosing skill that sent you here to confirm the improvement.

## Common questions

**Can you get into the router and change things yourself?**
Only with your yes for each change, and only through a route you have already signed in to. The agent does not hold your admin password and does not change anything without telling you what, why, the side effect and the rollback first.

**Why not turn on every useful setting at once?**
Because then nobody knows which one helped, and which one broke something. One change, one measurement, one decision.

**What if a setting is greyed out?**
That is not proof the provider locked it. It may be a firmware limit. The skill checks the router's own help text and otherwise marks it "unknown" instead of guessing.

**Will a change always help?**
No. In one measured case, SQM raised download responsiveness from 240 RPM to 815 RPM, but upload stayed near 100 to 120 RPM because the line's upload was small. Some changes show no measurable effect, and the skill says so.

## It's working if

- Every setting appears in exactly one of the three columns, or is marked "unknown".
- Nothing on the router changed without an old value on record and your yes.
- Each kept change has a before and after number from the same test.
- You end with a settings table and a system map you can keep.
