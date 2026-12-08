## What it does

`wifi-diagnose` measures why your Wi-Fi feels bad and tells you the cause with numbers. It works on macOS and Windows and only reads: it changes nothing without your yes.

It tests the wireless last hop (your device to the router) before it suspects the internet line. If the router answers steadily and the internet is slow, the Wi-Fi is not the problem. If the router itself stutters, the wireless is where to look.

## When to reach for it

- **Invocation mode.** Type `/wifi-diagnose`, or the agent reaches for it automatically when a task fits, such as "my WiFi is bad" or "calls keep freezing".
- **Trigger boundary.** Reach for this when you do not yet know the cause. Once the first pass points somewhere, it hands off to a sibling.

| Situation | Use |
|---|---|
| Not sure what is wrong | this skill |
| Machine sits on 2.4 GHz near the router | [band-check](./band-check.md) |
| Regular spikes while AirDrop, Handoff or Universal Control is on | [peer-radio-check](./peer-radio-check.md) |
| Fine until someone uploads or downloads | [busy-line](./busy-line.md) |
| One call app is choppy | [call-check](./call-check.md) |

## Prerequisites

A quiet moment is not required: the checks are light enough to run during a call. Speed tests are not, so they wait until the call ends.

## The long tail

The skill reads the worst moments, not the average. It sends 40 quick pings to the router and reports the max, the stddev (how much the times wobble) and how many replies took over 30 ms. An average of 3 ms with a 300 ms max still ruins a call.

It also looks at when the spikes land. Spikes about every half second usually mean a peer radio (a feature that lets nearby devices talk directly). Random clusters usually mean interference.

All thresholds are rules of thumb, not limits.

## Where it fits

This is usually the first skill you run. It runs before any router change and hands router edits to `/router-audit`, which you run yourself. After a fix, it reruns the same commands so the before and after are comparable.

## Common questions

**Why are you running random tests instead of a method?**
They are not random. The skill confirms you are on the right Wi-Fi, measures the router hop, then the line, VPN and DNS, in that order, and retests the same way after each change.

**Will these tests slow down my internet during the call?**
The 40 gateway pings are light and safe mid-call. Heavy tests such as speed tests wait until the call is over.

**Can you get into the router and change things yourself?**
No. The skill only reads from your computer. Router changes go through `/router-audit`, which you run, and each one is explained and confirmed first.

**Why is my gateway masked as 192.168.x.1?**
Reports hide your network name, device addresses and public IP so you can share them safely. Check the masking before you post one.

## It's working if

- The report names the channel, width, signal and the router ping max and stddev, not just the average.
- It says whether the problem is the Wi-Fi hop or something past the router.
- Nothing on your computer or router changed without a before and after number and your yes.
- A retest table sits beside the original numbers.
