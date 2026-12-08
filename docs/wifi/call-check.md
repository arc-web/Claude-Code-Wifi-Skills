## What it does

`call-check` checks whether a machine is ready for a video call, and looks at one while it runs, using light tests and the call app's own numbers.

The call is the test. It checks DNS for the services you actually use (zoom.us, meet.google.com, teams.microsoft.com), never a random website, and it treats the call app's statistics as the ground truth for "choppy". The agent cannot see inside Zoom, Meet or Teams, so it asks you to read the numbers out.

## When to reach for it

- **Invocation mode.** Type `/call-check`, or the agent reaches for it automatically when a task fits, for example "Zoom is choppy" or "is my Mac ready for a meeting".
- **Trigger boundary.** Reach for this when the problem is a call. During a live call it runs light checks only. For delay under load, which needs a heavy test, use [busy-line](./busy-line.md) after the call.

## The call is the test

First it asks whether a call is live. It does not claim "no meeting" because it saw no evidence of one. If it is unsure, it treats the call as live.

During a call it runs only light checks:

- 40 pings to the router (the gateway) at 0.1 s spacing. It reads loss, maximum and spread, because calls break on spikes, not averages.
- DNS lookup time for your call services, and which DNS server the machine uses.

Then it asks you for the call app's statistics: in Zoom, Settings then Statistics. Meet and Teams have call health panels. Latency, loss and jitter there say what the agent cannot.

## Where it fits

It usually runs first, in the middle of a bad call, because it is safe then. After it, [busy-line](./busy-line.md) measures delay under load once the call has ended.

## Common questions

**Can you tell when Zoom is choppy?**
Not from outside. The agent sees the machine and the network, not the call. The call app's own statistics are the ground truth, so it asks you to read them out or send a screenshot.

**Why are you testing a random website when the problem is Zoom?**
It does not. It looks up the call services you use. A generic site can be fine while the call service is not.

**Will these tests slow down my internet during the call?**
No. 40 pings and a few DNS lookups are very light. Heavy tests wait until the call is over.

**Is the router the cause?**
One measured case (anonymized): with the router's local DNS caching on and the Mac using the router for DNS, repeat lookups took about 4 ms. A slow first lookup alone is normal. This skill reports numbers. It does not change settings without your yes.

## It's working if

- It asked whether a call is live and did not assume.
- No heavy test ran during the call.
- The report shows gateway loss and spikes, the DNS server in use, and lookup times for the services you named.
- It asked for the call app's own statistics instead of guessing.
