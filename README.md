<p align="center">
  <a href="./assets/demo.mp4"><img src="./assets/demo.gif" alt="Claude Code Wifi Skills demo: find the spikes, fix the sticky band, prove the result" width="720"></a>
</p>

<h1 align="center">Claude Code Wifi Skills</h1>

<p align="center"><strong>Your WiFi isn't slow. It spikes.</strong><br>Agent skills that find why, fix it one change at a time, and prove it with numbers.</p>

<p align="center">
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/arc-web/Claude-Code-Wifi-Skills"></a>
  <a href="https://github.com/arc-web/Claude-Code-Wifi-Skills/releases"><img alt="Latest release" src="https://img.shields.io/github/v/release/arc-web/Claude-Code-Wifi-Skills"></a>
  <img alt="Works with Claude Code and Codex" src="https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex-4f8cff">
  <img alt="macOS and Windows" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows-555">
</p>

**Claude Code Wifi Skills** is a free, open-source (MIT) set of agent skills for Claude Code and Codex that diagnoses and fixes WiFi lag, choppy Zoom, Meet and Teams calls, Macs stuck on 2.4 GHz, latency spikes from AirDrop and Universal Control, and bufferbloat, on macOS and Windows.

**One measured case:** two Macs next to the router went from **92 to 221 Mbps**, and delay under load from **240 to 1040 RPM**, with one reconnect and one router setting. No new hardware, no new plan.

Bad WiFi is hard to fix because every symptom looks the same: "Zoom is choppy." Agents make it worse. They run a speed test during your call, blame your internet provider, tell you to restart the router, and change five settings at once so nobody knows which one helped.

These skills are small, measured and reversible. They look at the **long tail** of latency instead of the average, find the **sticky band** and the **peer radio** that most guides miss, and prove every change with a before and after. They never install a background job and never touch a setting without asking. They work with any model.

## Installation (30-second setup)

<details open>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add arc-web/Claude-Code-Wifi-Skills
claude plugin install wifi-skills@claude-code-wifi-skills
```

To update: `claude plugin marketplace update claude-code-wifi-skills`.

</details>

<details>
<summary><strong>Any other agent, or editable files</strong></summary>

```bash
git clone https://github.com/arc-web/Claude-Code-Wifi-Skills.git
cd claude-code-wifi-skills && scripts/link-skills.sh
```

The script links each skill into `~/.claude/skills` and `~/.agents/skills`. To update, `git pull`.

</details>

Then say "my WiFi is bad" to your agent, or type `/ask-wifi` if you are not sure where to start.

## Why These Skills Exist

Every skill here came from a real home network that went wrong during real calls. Each one fixes a failure mode we watched an agent fall into.

### #1: The Agent Guesses Instead Of Measuring

**The Problem**: Ask an agent about slow WiFi and it lists ten generic tips. Change the DNS. Restart the router. Move closer. None of it is tied to a number from your network.

**The Fix** is [`/wifi-diagnose`](./skills/wifi/wifi-diagnose/SKILL.md). It measures the **last hop** first (your device to your router, 40 pings at 0.1 s) and reads the **long tail**: the max, the spread, and how many pings went over 30 ms. An average of 3 ms with a max of 300 ms is a network that ruins calls, and only the tail shows it.

### #2: "I'm Right Next To The Router And It's Slow"

**The Problem**: A Mac that joins 2.4 GHz once tends to stay there. Apple's own roaming rules only move it when the signal gets weak, and next to the router it never does. In one measured case two Macs sat on 2.4 GHz at 92 Mbps; one reconnect put them on 5 GHz at 221 Mbps.

**The Fix** is [`/band-check`](./skills/wifi/band-check/SKILL.md). It finds the **sticky band**, reconnects only that machine (after asking), and keeps 2.4 GHz as the fallback for when you walk away.

### #3: A Spike Every Half Second

**The Problem**: AirDrop, Handoff and a shared mouse and keyboard between two Macs all use a **peer radio** that hops channels. It shows up as a 70 to 130 ms spike roughly every half second. Turning AirDrop off does not stop it. Turning the radio off kills the features you bought two Macs for.

**The Fix** is [`/peer-radio-check`](./skills/wifi/peer-radio-check/SKILL.md). It proves the spike pattern, names the feature keeping the radio on, and lays out the trade with numbers. You pick.

### #4: Fine Until Someone Uploads

**The Problem**: Speed tests measure an empty line. Calls fail on a full one: a backup or a big upload fills the queue and every packet waits. This is **busy-line delay**, and a fast plan does not fix it.

**The Fix** is [`/busy-line`](./skills/wifi/busy-line/SKILL.md). It measures responsiveness under load, shows whether download or upload is the problem, and points at the router setting (SQM) that fixes it, or says plainly when the line itself is the limit.

### #5: The Agent Tests The Wrong Thing, During The Call

**The Problem**: The agent pings a random website to "test Zoom", or runs a full speed test while you are presenting.

**The Fix** is [`/call-check`](./skills/wifi/call-check/SKILL.md). It runs only light checks during a live call, tests the services you actually use, and treats the call app's own statistics as the truth.

### #6: Five Changes At Once

**The Problem**: The agent gets router access and flips everything it has read about. Something improves, something breaks, and nobody knows which change did what.

**The Fix** is [`/router-audit`](./skills/wifi/router-audit/SKILL.md). It sorts every setting into can change, cannot change, and locked by your provider, then makes **one change at a time**: measure, change, measure the same way, keep or roll back.

## Reference

### User-invoked

- **[ask-wifi](./skills/wifi/ask-wifi/SKILL.md)**: Not sure which skill fits? Describe the symptom and it routes you.
- **[router-audit](./skills/wifi/router-audit/SKILL.md)**: Map every router setting and change them one at a time, with a before and after for each.

### Model-invoked

- **[wifi-diagnose](./skills/wifi/wifi-diagnose/SKILL.md)**: Read-only diagnosis of WiFi lag, spikes and drops, focused on the long tail of the last hop.
- **[band-check](./skills/wifi/band-check/SKILL.md)**: Find a machine stuck on 2.4 GHz near the router and move it to 5 GHz.
- **[peer-radio-check](./skills/wifi/peer-radio-check/SKILL.md)**: Find the spikes caused by AirDrop, Handoff and shared mouse and keyboard, and lay out the trade.
- **[busy-line](./skills/wifi/busy-line/SKILL.md)**: Measure delay under load (bufferbloat) and find whether the router or the line is the limit.
- **[call-check](./skills/wifi/call-check/SKILL.md)**: Check a machine is ready for a video call without slowing a live one.

Docs pages for every skill are in [`docs/wifi/`](./docs/wifi/). Beta skills are in [`skills/in-progress/`](./skills/in-progress/).

## FAQ

### What is Claude Code Wifi Skills?

A set of seven agent skills that turn Claude Code (or Codex) into a careful WiFi troubleshooter. It measures your network, finds the cause of lag, changes one thing at a time with your permission, and proves the result with a before and after.

### How do I fix Zoom lag on WiFi with Claude Code?

Install the plugin and say "my Zoom calls are choppy". The agent runs [`call-check`](./skills/wifi/call-check/SKILL.md) (light checks only while a call is live) and [`wifi-diagnose`](./skills/wifi/wifi-diagnose/SKILL.md), which reads the worst pings to your router rather than the average.

### Why is my Mac stuck on 2.4 GHz next to the router?

macOS only roams when the signal gets weak (Apple documents about -75 dBm), so a Mac that joined 2.4 GHz stays there while the signal is good. [`band-check`](./skills/wifi/band-check/SKILL.md) finds it and moves only that machine to 5 GHz, after asking.

### Does Universal Control or AirDrop cause WiFi latency spikes?

They can. They share a peer radio (AWDL) that hops channels, which shows up as 70 to 130 ms spikes about every half second. Setting AirDrop to off does not stop it while Universal Control or Handoff is on. [`peer-radio-check`](./skills/wifi/peer-radio-check/SKILL.md) proves the pattern and lays out the trade.

### How do I test bufferbloat on a Mac?

Run `networkQuality` (built into macOS) when no call is live. [`busy-line`](./skills/wifi/busy-line/SKILL.md) reads its responsiveness in RPM, compares download and upload, and tells you whether the router's SQM setting can help or the line itself is the limit.

### Will these skills change my router or slow my internet?

Not without asking. Every change is explained with its side effect and rollback first, heavy tests wait until no call is running, and nothing runs in the background.

## Credits

`wifi-diagnose` is built on [zemul/wifi-optimizer](https://github.com/zemul/wifi-optimizer) (MIT); see its [CREDITS.md](./skills/wifi/wifi-diagnose/CREDITS.md). The repo layout, docs-page process and invocation split follow [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

MIT licensed. See [LICENSE](./LICENSE).
