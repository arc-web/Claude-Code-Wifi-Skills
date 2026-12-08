---
name: busy-line
description: Measure delay under load (bufferbloat, "busy-line delay"). Use when the user reports lag or choppy calls only while something else is downloading, uploading or syncing, when a speed test looks fine but the connection feels slow under load, or asks about RPM, responsiveness, bufferbloat, SQM, smart queue management or "why does my internet lag when someone uploads".
---

# Busy-Line

Measure how much the connection's delay grows when the line is full, and say whether a router setting or the line itself is the limit. **Busy-line delay** is the extra wait a packet suffers when upload or download traffic fills the line.

Measuring is free. Changing a router setting is not: ask first.

## Redact

Show commands and outputs, but mask first: SSID as `<SSID-1>`, MAC as `xx:xx:xx:xx:xx:xx`, public IP as `<public-ip>`, gateway as `192.168.x.1`. Quote only the lines that carry the signal. If the masked output is not enough, say so and ask the user.

## Phase 0: Make sure no call is live

`networkQuality` fills the line on purpose. It will break a live call.

1. Ask: "Is a video call, game or stream running right now?" Do not infer "no" from silence or from a quiet process list.
2. If a call is live, stop. Offer to measure later. For a live call, the light checks belong to the `call-check` skill: call the Skill tool with "call-check".
3. If the user says nothing is live, continue.

## Phase 1: Check the platform

- **macOS:** continue to Phase 2.
- **Windows:** there is no built-in tool that measures loaded latency, and this skill does not automate one. Tell the user to open a browser-based speed test that reports "loaded latency" or "latency under load" (a bufferbloat test), run it while nothing else is using the line, and read out the idle, download and upload latency numbers. Then go to Phase 4 with those numbers.

## Phase 2: Measure

Run the parallel test first. It loads upload and download at the same time, which is the worst case.

```
networkQuality -v
```

Then run the sequential test, which loads one direction at a time:

```
networkQuality -s -v
```

Each run takes about 20 to 30 seconds. Read these lines from the output:

- Uplink capacity and Downlink capacity (Mbps)
- Uplink Responsiveness and Downlink Responsiveness (RPM)
- Idle Latency (ms), if shown

If the command is missing or fails, say so. `networkQuality` needs a recent macOS. Do not substitute a generic website test.

## Phase 3: Read the numbers

**RPM** means round trips per minute under load. Higher is better. Convert it to a delay:

```
delay in ms = 60000 / RPM
```

Report both directions in ms, next to the idle latency. The gap between idle and loaded delay is the busy-line delay.

Rules of thumb (not standards):

| Loaded responsiveness | Plain reading |
| --- | --- |
| Under about 200 RPM (over about 300 ms) | Calls and games will stutter whenever the line is busy |
| About 200 to 800 RPM | Usable, noticeable under heavy load |
| Over about 800 RPM (under about 75 ms) | Good |

Compare download to upload:

- **Download low, upload fine:** a queue is building on the download side. The router's SQM is the usual fix.
- **Upload low, download fine:** a queue is building on the upload side. Check upload capacity first.
- **Both low:** queueing in both directions. SQM is the first thing to try.
- **Parallel much worse than sequential:** the two directions fight each other. Typical of a small upload.

One measured case (anonymized, one home, one router): download responsiveness went from 240 RPM to 815 RPM after SQM was turned on, and to about 1040 RPM after a band fix. Upload stayed near 100 to 120 RPM (about 500 to 600 ms). Your numbers will differ.

## Phase 4: Decide what is the limit

**Router fix: SQM.** SQM (smart queue management, often named "SQM", "Smart Queue", "QoS" or "bufferbloat control" in the router app) keeps the router from stuffing the line's queue. Delay under load drops. The cost is a little top speed, because the router holds back a few percent so the queue stays short.

**The line is the limit.** If upload capacity is small (a few Mbps) and upload responsiveness stays low with SQM on, the line itself is the limit. No WiFi change, band change or channel change helps. Say this plainly. The real options are a plan with more upload, or keeping big uploads (cloud backups, photo sync) away from call time. Do not promise a WiFi fix for a line limit.

**Not WiFi at all.** If the busy-line delay is large, a better WiFi link will not remove it. Do not suggest moving closer to the router unless a separate check shows a weak WiFi link.

## Phase 5: Propose, do not apply

SQM lives in the router. The agent does not log in to the router.

Before the user turns SQM on, say all four:

1. **What:** turn on SQM in the router app or admin page.
2. **Why:** the measured loaded delay is high and a queue is the likely cause.
3. **Side effect:** a little lower top speed. Some routers briefly restart the network when the setting changes. Some routers set by an internet provider have the setting locked.
4. **Rollback:** turn the setting off again.

Wait for a yes. The user makes the change in the router app. If the router has no SQM setting, say so, and name the line or a new router as the next option.

## Phase 6: Re-measure

After the user changes the setting, run the same two commands again, with no call live. Report before and after RPM and ms side by side, per direction. If nothing improved, say so and name the line as the likely limit.

Run only when asked. Do not schedule repeat runs, and do not set up any background job.
