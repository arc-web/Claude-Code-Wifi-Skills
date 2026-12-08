---
name: peer-radio-check
description: Use when the user reports Wi-Fi lag or latency spikes on a Mac, choppy calls or games, asks "is the mouse and keyboard sharing what messed up the WiFi", "I thought we turned AirDrop off", or mentions AWDL, AirDrop, Handoff, Universal Control, Sidecar or AirPlay receiver. Detects periodic spikes from the peer radio, maps which feature keeps it on, and lays out the trade.
---

# Peer Radio Check

Detect whether the **peer radio** (AWDL, interface `awdl0`) causes periodic spikes, find which feature keeps it on, and lay out the trade for the user to choose.

## Redact

This skill shows commands and outputs. **Mask before you show anything**: SSID as `<SSID-1>`, MAC as `xx:xx:xx:xx:xx:xx` (the `ether` line of `awdl0` is a MAC), public IP as `<public-ip>`, gateway as `192.168.x.1`. Quote only the lines that carry the signal. If the masked output is not enough, say so and ask the user.

## Rules

- **Measuring is free. Turning a feature off needs a yes.** Every off switch gets what, why, side effect and rollback first.
- **The trade belongs to the user.** Shared mouse and keyboard against smooth calls is their call, not yours.
- Never run `sudo` yourself. `ifconfig awdl0 down` is a last resort the user runs.
- A 40 ping run is light and safe during a call. Do not run heavy speed tests during a live call.

## What the peer radio is

AWDL (Apple Wireless Direct Link) is a second, short-hop link Macs use to talk to nearby Apple devices. It uses the same Wi-Fi chip, so it briefly hops away from your router's channel, and traffic waits. That shows up as a regular spike.

Features that keep it on: AirDrop, Handoff, Universal Control, Sidecar, AirPlay receiving.

One measured case: with Universal Control in use, gateway pings showed 70 to 130 ms spikes about every 0.5 s. Turning Universal Control off removed them, and also removed shared mouse and keyboard.

## Phase 1: Measure

1. Find the gateway.

```
route -n get default
```

2. Ping it 40 times at 0.1 s spacing (about 4 s).

```
ping -c 40 -i 0.1 192.168.x.1
```

Use the real gateway. Mask it when you show output.

3. Read the per-ping times. Look for **spikes on a rhythm**: high values about every 0.5 s (about every fifth ping) with calm pings between. Random scatter is not this. Report min, average, max and where the spikes fall.

4. Check the peer radio state.

```
ifconfig awdl0
```

`status: active` with `UP` in the flags means it is running. `status: inactive` means it is quiet.

## Phase 2: Decide

- **Spikes on a rhythm and `awdl0` active:** peer radio. Go on.
- **Spikes on a rhythm and `awdl0` inactive:** not this. Say so and stop. Tell the user the Wi-Fi diagnosis skill is the next step if available.
- **No spikes:** peer radio is not the cause. Say so, and stop.

## Phase 3: Map the feature

Ask the user which of these are on. Read what you can from System Settings (General > AirDrop & Handoff) with the user, not by changing anything.

| Feature | Where it is set |
|---|---|
| AirDrop | Control Center, or Finder > AirDrop |
| Handoff | System Settings > General > AirDrop & Handoff |
| AirPlay Receiver | System Settings > General > AirDrop & Handoff |
| Universal Control | System Settings > Displays > Advanced |
| Sidecar | In use when an iPad is the second display |

**AirDrop alone off does not stop `awdl0`.** Setting AirDrop to "No One" or "Off" leaves it running while Universal Control or Handoff is on. Say this when the user says "I thought we turned AirDrop off".

## Phase 4: Lay out the trade

Say it plainly:

- **Keep it on:** shared mouse and keyboard, Handoff and AirDrop work. Small regular spikes stay.
- **Turn it off for a call:** smooth pings, but shared mouse and keyboard stop, and the other features stop.

Default is off for the features the user does not need, with an easy switch back. For each switch the user picks, ask yes first and state:

- **What:** the one setting.
- **Why:** it keeps the peer radio on.
- **Side effect:** the feature stops working.
- **Rollback:** switch it back in the same place.

After the change, re-run Phase 1 and show before and after.

## Last resort

If every feature is off and `awdl0` is still active, tell the user they may run this themselves:

```
sudo ifconfig awdl0 down
```

Rollback is `sudo ifconfig awdl0 up`, or a restart. Do not run it for them.

## Other systems

Windows and Android have a similar side link (Nearby Sharing on Windows, Wi-Fi Direct on Android). It is the same idea: a short-hop link sharing the radio. Turn off the nearby sharing feature in that system's settings if a call needs it quiet.

## Close

Name what you measured, the feature found, what the user chose, and the before and after ping numbers. Nothing else changed.
