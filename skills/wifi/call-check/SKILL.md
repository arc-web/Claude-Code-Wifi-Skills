---
name: call-check
description: Check that a machine is ready for a video call, or look at one while it runs. Use when the user says Zoom, Meet or Teams is choppy, laggy, freezing or dropping, asks "can you tell when my call is bad", "is my Mac ready for a meeting", or wants DNS and gateway checks for call services. Light checks only during a live call.
---

# Call-Check

Check a machine for a video call using light tests and the call app's own numbers. **The call is the test**: the call service and the call app's statistics are the evidence. A generic website is not.

Measuring is free. Changing anything is not: ask first.

## Redact

Mask before showing: SSID as `<SSID-1>`, MAC as `xx:xx:xx:xx:xx:xx`, public IP as `<public-ip>`, gateway as `192.168.x.1`. Quote only the lines that carry the signal. DNS server addresses are masked the same way.

## Phase 1: Is a call live right now?

The agent cannot see inside a call app, and absent evidence is not evidence of absence.

1. Ask the user: "Is a call running right now?" Their answer wins.
2. Optional hints on macOS (hints only, never proof):
   - `pgrep -lf CptHost` (Zoom's in-call helper process)
   - `pmset -g assertions` (a call app holding the display or system awake)
3. If hints show a call but the user says no, or the reverse, ask again. If detection is uncertain, treat the call as live. Never write "no meeting" from absent evidence.

Branch:

- **Call live:** Phase 2 and Phase 3 only. Skip Phase 4's heavy options entirely.
- **No call live:** Phase 2, 3 and 4.

## Phase 2: Gateway pings (light, safe during a call)

Find the gateway and the Wi-Fi interface. Read the interface from the hardware ports list instead of assuming `en0`.

```
networksetup -listallhardwareports
route -n get default
```

Then send 40 pings at 0.1 s spacing (about 4 seconds, very little traffic):

```
ping -c 40 -i 0.1 192.168.x.1
```

Use the real gateway address in the command, and show it masked. Read:

- packet loss (anything above 0% is worth naming)
- max and standard deviation, not only the average. Calls break on spikes, not on averages.

Rule of thumb (not a standard): spikes of tens of milliseconds on the first hop point at the wireless link or at a peer radio feature, not at the internet. If you see regular spikes, tell the user the next step is the `wifi-diagnose` skill, if it is installed. Do not guess a cause from one run.

## Phase 3: DNS for the call services the user uses

DNS decides how fast a call app finds its servers. Test only the services the user actually uses. Ask which: `zoom.us`, `meet.google.com`, `teams.microsoft.com`. Do not test a generic site as a stand-in.

Which DNS server the machine uses:

```
scutil --dns
```

Read the first resolver's `nameserver` lines. Say whether it is the router (a `192.168.x.1` address) or something else, and mask any public address.

Lookup time per service (repeat each twice; the first lookup is uncached, the second shows the cache):

```
dig +stats zoom.us
```

Read the "Query time" line. Or time the system resolver:

```
time dscacheutil -q host -a name zoom.us
```

Rule of thumb: a repeat lookup in a few milliseconds is healthy. One measured case (anonymized): with the router's local DNS caching on and the Mac using the router for DNS, repeat lookups took about 4 ms. A slow first lookup alone is normal. Slow repeat lookups are worth naming.

Only the lookup is tested. DNS never carries the call itself.

## Phase 4: Heavy checks (no call live only)

Only if Phase 1 confirmed no call. Never run these during a call.

- For delay under load, call the Skill tool with "busy-line".
- For speed or band questions, call the Skill tool with "wifi-diagnose" if it is installed.

If either skill is missing, say so.

## Phase 5: The call app is the ground truth for "choppy"

The agent cannot see inside the call app. Ask the user to read out or screenshot the app's own statistics, with names and addresses masked:

- **Zoom:** Settings, then Statistics (during a call, open it while the call runs).
- **Meet:** the call health or "Troubleshooting and help" panel.
- **Teams:** the call health panel in the call window.

Ask for: latency, packet loss, jitter, and the bitrate or resolution being used, for send and receive. Say which of these point at the local link (high jitter and loss on both directions) and which point at the far end or the service (loss on receive only, from one other person).

If the user cannot open the panel, say what is unknown. Do not call the call "fine" or "bad" from gateway and DNS numbers alone.

## Phase 6: Report

Report in plain sentences:

1. Was a call live, and how that was known (user said so, or hints plus confirmation).
2. Gateway: loss, max, standard deviation.
3. DNS: which server, lookup time for each service the user named.
4. The call app's own numbers, or "not yet seen".
5. One next step. Name any change with what, why, side effect and rollback, and wait for a yes.

Run only when asked. Do not create scheduled jobs, monitors or background loggers.
