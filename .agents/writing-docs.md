# Writing docs pages

Every skill in `skills/wifi/` has a human-facing **docs page** at `docs/wifi/<skill-name>.md`. The page is not the skill and not a copy of `SKILL.md`. Only `wifi/` is promoted; `in-progress/` and `deprecated/` ship no docs page.

Most people reach for a WiFi skill in the middle of a bad call, with the meeting still running. The docs page exists so they already know which skill to reach for and what it will and will not touch. Each page orients one reader around one skill. Together the pages are a router; each is a node.

Act whenever a promoted skill is added, renamed, or has its behaviour changed: create or re-sync its docs page. A rename moves the file too. A promoted skill that is removed outright keeps its page as an **archived** page: leave the body and open it with a blockquote notice (`> **Archived.** ...`) naming the version it was removed in and any replacement.

Links are relative to the repo. A link to another skill's page points at `./<name>.md`; a link to a skill file points at `../../skills/wifi/<name>/SKILL.md`.

There is no H1. The title comes from the file name.

## Page structure

Fill the template below, keeping its order. The **fixed frame** (`## What it does`, `## When to reach for it`, `## Where it fits`) appears on every page. `## Prerequisites` and the free-form middle carry only what this skill needs.

Four sections make a page worth reading: `What it does`, `When to reach for it`, `Common questions`, `It's working if`.

**A page carries no install commands.** Install wording lives in [the install block](./install-block.md) and the top-level `README.md` only.

<page-template>

## What it does

One or two plain-language paragraphs. Lead with the skill's one-sentence job, then state the **defining constraint**: the single fact that makes this skill behave differently from the obvious default (for `wifi-diagnose`: it measures the wireless last hop before it suspects the internet line). Write it as a plain declarative sentence, never a labelled aside.

## When to reach for it

- **Invocation mode.** A user-invoked skill: "You invoke this by typing `/<name>`, and the agent won't reach for it on its own." A model-invoked skill: "Type `/<name>`, or the agent reaches for it automatically when a task fits."
- **Trigger boundary.** "Reach for this when ...". Where the skill is confusable with a sibling, add: "for <X> instead, use [<sibling>](./<sibling>.md)." A small situation table works well.

## Prerequisites

Optional. Include only when the skill needs something in place: router admin access, a second machine, a quiet moment with no live call. Omit the heading otherwise.

## <free-form middle>

One to three short sections, in the skill's own vocabulary, that make it click: the loop it runs, the number it watches, the one mistake it prevents. Surface the skill's **leading word** (`long tail`, `sticky band`, `peer radio`, `busy-line delay`, `one change at a time`).

## Where it fits

Two to four sentences: what usually runs before this skill, what runs after it.

## Common questions

The questions people really ask, each in bold with the answer beneath it. No sub-headings. Keep the count honest to the evidence: a real question beats an invented one, and one or two good ones beat six padded ones. Say the unflattering thing where it is true.

## It's working if

A few bullets naming what the reader sees when the skill is doing its job, checkable without opening `SKILL.md`: "the report names the band each machine is on", "nothing on the router changed without a before and after number".

</page-template>

## Style

- No em-dashes anywhere. Rewrite the sentence with a comma, colon, period or parentheses.
- Plain words. Define a term the first time with a short gloss.
- Numbers carry units. Thresholds are rules of thumb, and the page says so.
- Examples use placeholders: gateway `192.168.x.1`, SSID `<SSID-1>`, MAC `xx:xx:xx:xx:xx:xx`, network ID `<network-id>`. Never a real address, name, email or ID.
