# Scope

This repo is a small, curated set of WiFi skills. Ideas are welcome, and each one is judged against the bar below. Issues are for tracking changes to the skills. Questions go to [GitHub Discussions](https://github.com/arc-web/claude-code-wifi-skills/discussions).

## The bar

An issue stays open only if it clears **both** parts:

1. **Observed failure.** It describes something that went wrong in a real session: what you ran, what the skill measured, what you expected. Include the numbers (redacted). "It would be better if..." does not clear this part.
2. **Fits the philosophy.** Measure first, change one thing, ask before changing, never slow a live call, no background jobs. It does not match anything in [`.out-of-scope/`](./.out-of-scope/).

## By bucket

- **`wifi/`, `in-progress/`**: the bar above.
- **New skills**: closed. See [`new-skills.md`](./.out-of-scope/new-skills.md).

## Already decided

- [`background-monitoring.md`](./.out-of-scope/background-monitoring.md)
- [`new-skills.md`](./.out-of-scope/new-skills.md)
- [`router-write-apis.md`](./.out-of-scope/router-write-apis.md)
- [`turning-off-sharing-by-default.md`](./.out-of-scope/turning-off-sharing-by-default.md)

## Unclear issues

An issue that can't be judged against the bar gets one round of questions. With no reply in 14 days, it is closed.
