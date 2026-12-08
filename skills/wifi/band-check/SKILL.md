---
name: band-check
description: Use when a Mac has slow Wi-Fi next to the router, the user asks "why is my Mac on 2.4 when it is right next to the router", "shouldn't it use 5 GHz", reports a low link speed or slow downloads at close range, or a Wi-Fi diagnosis shows 2.4 GHz with a strong signal. Finds a machine stuck on 2.4 GHz, explains why, fixes it with consent by cycling Wi-Fi on that machine only, and confirms the band.
---

# Band Check

Find a machine stuck on the **sticky band** (2.4 GHz when 5 GHz would be better) and move it, with consent.

## Redact

This skill shows commands and outputs. **Mask before you show anything**: SSID as `<SSID-1>`, MAC as `xx:xx:xx:xx:xx:xx`, public IP as `<public-ip>`, gateway as `192.168.x.1`. Quote only the lines that carry the signal (channel, band, link speed, signal). If the masked output is not enough, say so and ask the user.

## Rules

- **Never forget or remove the 2.4 GHz network.** It is the fallback far from the router. The fix only reconnects; it never edits saved networks.
- **Measuring is free. Changing needs a yes.** Cycling Wi-Fi drops the connection for a few seconds, so ask first.
- **Never run a speed test during a live video call.** A before and after link speed read is enough.
- Touch only the machine the user names. Never the router, never other machines.

## Why a Mac stays on 2.4 GHz

Apple documents that a Mac roams only when its signal falls below a floor (roughly -75 dBm as a rule of thumb) and only to a target noticeably stronger ("Wi-Fi roaming support in Apple devices", Apple Platform Deployment, https://support.apple.com/102002; check the article for exact values). Close to the router, 2.4 GHz signal is far above that floor. So nothing moves the Mac back to 5 GHz on its own. It joined 2.4 GHz once (often after sleep, a router restart or a band-steering miss) and stays there.

One measured case: two Macs next to the router sat on 2.4 GHz at a 144 Mbps link and 92 Mbps download. After Wi-Fi was turned off and on they joined 5 GHz (channel 153, 80 MHz) at a 702 Mbps link and 221 Mbps download.

## Phase 1: Read the band

1. Find the Wi-Fi interface. Do not assume `en0`.

```
networksetup -listallhardwareports
```

Take the `Device` under the `Wi-Fi` port.

2. Read the current channel and link.

```
system_profiler SPAirPortDataType
```

Under "Current Network Information" read `Channel`, `PHY Mode`, `Signal / Noise` and `Transmit Rate`. Channels 1 to 14 are 2.4 GHz. Channels 36 and up are 5 GHz. The line also names the band, for example `153 (5GHz, 80MHz)`.

3. Run for every machine the user asks about. If more than one machine is on the network, ask the user to run the same read there, or ask which machine to check next.

## Phase 2: Decide

Report one row per machine: band, channel, signal, link speed.

**Stuck** means all of these:

- on 2.4 GHz
- signal strong (better than about -60 dBm, a rule of thumb)
- the user is near the router
- 5 GHz is available on this router (another machine is on it, or the router lists it)

If any one is false, say it is not a sticky band and stop. Far from the router, 2.4 GHz is the right choice. Say so plainly.

## Phase 3: Fix, with consent

Ask first. State:

- **What:** turn Wi-Fi off and on for this machine only.
- **Why:** a fresh join lets the Mac pick 5 GHz.
- **Side effect:** the connection drops for a few seconds. A live call on this machine will drop.
- **Rollback:** turn Wi-Fi on again. Nothing is deleted. The 2.4 GHz network stays saved.

After a yes, with the interface from Phase 1:

```
networksetup -setairportpower <if> off
networksetup -setairportpower <if> on
```

Wait for the Mac to rejoin before reading again.

## Phase 4: Confirm

1. From the machine, repeat the `system_profiler SPAirPortDataType` read. Show band, channel and link speed before and after.
2. If the user has the router's app or client list, ask them to look at that machine and read which band it shows. This is a second view, not a requirement.
3. If it rejoined 2.4 GHz again, do not loop. Report it, and name the likely cause: the router steers it there, or 5 GHz signal at that spot is weak. Offer a router-side look only as a user step, never your own.

## Close

Say that the fix may need repeating after a router restart or a long sleep, because the Mac can land on 2.4 GHz again. Name the machine, the band before and after, and the link speed before and after. Nothing else changed.
