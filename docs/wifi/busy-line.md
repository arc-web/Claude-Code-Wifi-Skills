## What it does

`busy-line` measures how much your connection's delay grows when the line is full, then tells you whether a router setting or the line itself is the limit.

It measures delay **under load** before it suggests anything. A normal speed test reports how many megabits you get. It says nothing about how long a video call packet waits behind a big upload. That wait is the **busy-line delay** (also called bufferbloat), and it is the usual reason a call stutters when something else syncs, even though the speed test looks fine.

## When to reach for it

- **Invocation mode.** Type `/busy-line`, or the agent reaches for it automatically when a task fits, for example "my calls lag when someone uploads" or "what is bufferbloat".
- **Trigger boundary.** Reach for this when lag appears only while the line is busy. It runs a heavy test, so it will not run while a call is live. For light checks during a call, use [call-check](./call-check.md).

## Prerequisites

A quiet moment with no call, game or stream running. On macOS it uses the built-in `networkQuality` command. On Windows there is no built-in tool: the skill points you to a browser-based loaded-latency test and does not automate it.

## Busy-line delay in numbers

`networkQuality` reports responsiveness in RPM (round trips per minute). Higher is better. The skill converts it to a delay: 60000 divided by RPM gives milliseconds. It runs the test twice: once with upload and download together, and once one direction at a time (`networkQuality -s`). It then compares download to upload.

The fix on the router side is SQM (smart queue management). It keeps the router from piling traffic into the line's queue, at the cost of a little top speed. If upload on the line is small, SQM cannot make up for it. The skill says so plainly: when the line is the limit, no WiFi change helps. It never logs in to the router. It tells you what to change, why, the side effect and how to undo it, and waits for your yes.

One measured case (anonymized, one home): download responsiveness went from 240 RPM to 815 RPM after SQM was turned on. Upload stayed near 100 to 120 RPM (about 500 to 600 ms) because the line's upload is small. Thresholds in the skill are rules of thumb, not standards.

## Where it fits

It usually runs after a light check shows the first hop is fine but calls still lag under load. After it, you either change one router setting (with your yes) and re-measure, or you decide about the line itself.

## Common questions

**Will these tests slow down my internet during the call?**
Yes, `networkQuality` fills the line on purpose, so the skill will not run it while a call is live. Tell it when the call is over.

**Can you get into the router and change things yourself?**
No. The skill tells you which setting to change and you make the change in the router app.

**Why does my speed test look fine but calls still lag?**
Speed tests measure how much, not how long the wait is under load. This skill measures the wait.

**Does turning on SQM cost me speed?**
A little. The router holds back a few percent of top speed so the queue stays short.

**What if upload is the problem?**
If upload capacity is small and upload responsiveness stays low with SQM on, the line is the limit. A WiFi change will not help. A plan with more upload, or moving big uploads away from call time, will.

## It's working if

- It asked whether a call is live before it ran anything heavy.
- The report shows download and upload delay in milliseconds, next to idle latency.
- It names the limit: the router queue, or the line.
- Nothing on the router changed without a before and after number and your yes.
