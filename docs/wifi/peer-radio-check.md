## What it does

Peer Radio Check finds out whether your Mac's **peer radio** (AWDL, a short-hop link to nearby Apple devices) is causing regular latency spikes, and which feature keeps it on. It measures first, then lays out the trade so you choose.

It runs 40 pings at 0.1 s spacing to your router and looks for spikes on a rhythm, about every 0.5 s. Random scatter is not the peer radio.

## When to reach for it

- **Invocation mode.** Type `/peer-radio-check`, or the agent reaches for it automatically when a task fits.
- **Trigger boundary.** Reach for this when calls or games lag in a steady pulse, or you use AirDrop, Handoff, Universal Control, Sidecar or AirPlay receiving. For a machine that is slow all the time, use [band-check](./band-check.md) instead.

## Prerequisites

A Mac. The pings are light, so they are fine during a call.

## Peer radio

The peer radio shares the Wi-Fi chip, so it hops off your router's channel for a moment and traffic waits.

Features that keep it on: AirDrop, Handoff, Universal Control, Sidecar, AirPlay receiving. **AirDrop alone off does not stop it.**

The trade, in plain words:

- **Keep it on:** shared mouse and keyboard work. Small regular spikes stay.
- **Turn the features off for a call:** smooth pings, but shared mouse and keyboard stop.

The skill never picks for you. For each switch it asks first and tells you what stops and how to switch it back: AirDrop in Control Center, and Handoff and AirPlay Receiver in System Settings > General > AirDrop & Handoff. `sudo ifconfig awdl0 down` is a last resort you run yourself; undo it with `sudo ifconfig awdl0 up` or a restart.

One measured case: with Universal Control in use, gateway pings showed 70 to 130 ms spikes about every 0.5 s. Turning it off removed them, and removed shared mouse and keyboard too.

On Windows and Android the similar links are Nearby Sharing and Wi-Fi Direct.

## Where it fits

It runs after a general Wi-Fi diagnosis shows spikes with a good signal. After it, re-run the same pings to confirm, then check [band-check](./band-check.md) if speed is still low.

## Common questions

**Is the mouse and keyboard sharing what messed up the WiFi?**
Likely, if the spikes are on a rhythm and the peer radio is active. Universal Control needs it.

**I thought we turned AirDrop off?**
AirDrop off does not stop the peer radio while Universal Control or Handoff is on.

**Do I have to turn it off?**
No. Small spikes may be fine for browsing. It matters for calls and games, and it is your trade to make.

## It's working if

- The report shows the spike rhythm (or says there is none).
- It names which feature keeps the peer radio on.
- Nothing was turned off without your yes.
- A repeat of the same pings shows the change.
