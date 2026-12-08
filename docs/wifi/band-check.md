## What it does

Band Check finds a machine stuck on 2.4 GHz when 5 GHz would be faster, tells you why, and moves it with your consent. It reads the band and channel from the machine first and changes nothing until you say yes.

A Mac stays on its **sticky band** because it roams only when its signal falls below a floor (about -75 dBm, a rule of thumb). Close to the router, 2.4 GHz is far above that floor, so nothing moves it back to 5 GHz on its own.

## When to reach for it

- **Invocation mode.** Type `/band-check`, or the agent reaches for it automatically when a task fits.
- **Trigger boundary.** Reach for this when a machine is near the router but slow, or its link speed is low. For spikes that come on a rhythm, use [peer-radio-check](./peer-radio-check.md) instead.

## Prerequisites

Be at the machine you want to check. Do not run it in the middle of a call on that machine: the fix drops the connection for a few seconds. A router app or client list helps for a second view, but you do not need one.

## Sticky band

The loop is short:

1. Read the channel (1 to 14 is 2.4 GHz, 36 and up is 5 GHz).
2. Decide whether it is stuck: 2.4 GHz, strong signal, near the router, 5 GHz available.
3. Ask, then turn Wi-Fi off and on for that one machine.
4. Read the channel again and show before and after.

The 2.4 GHz network is never forgotten or removed. It is the fallback far from the router.

One measured case: two Macs next to the router sat on 2.4 GHz at a 144 Mbps link and 92 Mbps download. After Wi-Fi was turned off and on they joined 5 GHz (channel 153, 80 MHz) at a 702 Mbps link and 221 Mbps download.

## Where it fits

It usually runs after a general Wi-Fi diagnosis shows a low link speed or 2.4 GHz at close range. After it, re-measure, then look at peer radio spikes or the router if the problem is still there.

## Common questions

**Why is my Mac on 2.4 when it is right next to the router?**
It joined 2.4 GHz once and the signal is strong, so it has no reason to leave. Apple documents the roaming floor in ["Wi-Fi roaming support in Apple devices"](https://support.apple.com/102002).

**Shouldn't it use 5 GHz and only fall back to 2.4 when it has to?**
It should, but the Mac does not work that way. It only moves when the signal gets weak. A fresh join, which is what turning Wi-Fi off and on does, lets it pick again.

**Will the fix stick?**
Not always. It may need repeating after a router restart or a long sleep.

**Can you get into the router and change things yourself?**
No. This skill touches only the Wi-Fi on the one machine you name.

## It's working if

- The report names the band and channel of each machine before and after.
- The 2.4 GHz network is still saved.
- Nothing changed without your yes.
- The link speed after is higher, or the report says why it is not.
