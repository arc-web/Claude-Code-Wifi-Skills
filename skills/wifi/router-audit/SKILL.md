---
name: router-audit
description: List every router setting by who can change it, map each to the outcome it affects, then change settings one at a time with a before and after measurement.
disable-model-invocation: true
---

# Router Audit

Audit the router's settings, then change them **one change at a time**, measuring each. The agent never guesses what a setting does. It measures.

## Redact

Everything you show or record is masked first. Write the Wi-Fi name as `<SSID-1>`, any device address as `xx:xx:xx:xx:xx:xx`, the public IP as `<public-ip>`, the gateway as `192.168.x.1`, the network ID as `<network-id>`. Never show a router password, admin token, serial number or account email. If the masked output is not enough to judge a setting, say so and ask.

## Rules

- **Measuring is free. Changing is not.** Every change needs a yes first. Before asking, tell the user four things: what changes, why, the side effect, and how to roll it back.
- **One change at a time.** Never flip two settings in one step. A second change makes the first result unreadable.
- **Record the old value before touching anything.** A change with no recorded old value is not allowed.
- **Never run a heavy test (`networkQuality`, a speed test) while a video call is live.** Light checks, such as 40 gateway pings, are fine during a call.
- **Do not start background jobs, schedules or monitors.** This skill runs only when asked.

## Phase 1: Get in

Ask how the user reaches the router: the vendor app, the router's web page, or the router's own API. The user stays signed in. Do not ask for the admin password in chat, and never store it. If the only route needs a sign-in the agent cannot do, ask the user to open the page and read each screen to you, or share a screenshot with the masks above applied.

If no admin route exists, say so. Fall back to the read-only facts the Mac can see (`networksetup -listallhardwareports`, `/usr/sbin/system_profiler SPAirPortDataType`) and mark every router setting "not visible".

## Phase 2: List every setting in three columns

Read every settings screen. Put each setting in exactly one column:

| Column | Meaning |
|---|---|
| **Can change** | The admin screen offers it and the user may use it. |
| **Cannot change** | A hardware or firmware limit. The screen has no control for it. |
| **Locked by the provider** | The internet provider manages the router, or the line itself fixes it. |

If you cannot tell which column a setting belongs in, say "unknown" and do not guess. A setting that is greyed out or missing is not proof of a provider lock. Check the router's own documentation or the app's help text first.

Next to each setting, name the outcome it can affect. Use only these five:

- **speed** (how much the line carries)
- **delay** (round trip time when the line is quiet)
- **delay under load** (round trip time while someone uploads or downloads)
- **coverage** (signal where the user sits)
- **call quality** (steady audio and video on a call)

Say "may affect", not "will fix". The effect is unproven until Phase 4 measures it.

## Phase 3: Build the keep-able map

Output two things the user can keep. Put them in your reply, not in a file on this machine.

**Settings table.** One row per setting: name, current value, column, outcome it may affect.

**System map.** One simple chain: line, router, radios (2.4 GHz, 5 GHz, 6 GHz if present), devices, settings, outcomes. Each setting hangs off the part it controls. Example shape:

```
line -> router -> radio 2.4 GHz -> device A
                  radio 5 GHz   -> device B
settings: SQM (delay under load), DNS cache (call quality), band steering (speed), ...
```

## Phase 4: Change one thing, measure, keep or roll back

Pick candidates from the "can change" column. Typical ones:

- **SQM** (smart queue management, keeps the line from filling up with waiting packets): may affect delay under load.
- **Local DNS caching**: may affect call quality and page start time. Test lookups for the services the user really uses, not generic sites.
- **Band steering** (the router nudging a device to 5 GHz): may affect speed.
- **IPv6**: may affect nothing, or may break one service. Measure both.
- **Firmware update**: may fix or change behavior. Record the old version first.
- **Router placement**: may affect coverage and speed.
- **Wired backhaul or a cable for a desk machine**: removes the radio from that path, so it affects speed and call quality.

Ask the user which candidate to try first, with a recommendation. Then loop:

1. **Baseline.** Run the same measurement set that you will repeat after the change. For example: 40 gateway pings (`ping -c 40 192.168.x.1`), `networkQuality` for speed and responsiveness (only when no call is live), and `/usr/sbin/system_profiler SPAirPortDataType` for band, channel and link rate. Note the time and what else is using the line.
2. **Record the old value** of the setting.
3. **Ask.** State what, why, side effect, rollback. Wait for a yes.
4. **Change that one setting only.**
5. **Re-measure the same way.** Same tool, same place, same time of day if possible. Repeat enough times that one odd run does not decide it.
6. **Decide.** Keep if the target outcome improved and nothing else got worse. Roll back if it did not, or if anything got worse. Rolling back is a change: say so and restore the recorded old value.
7. **Record** old value, new value, before and after numbers, decision. Then move to the next candidate.

A result that is within normal run to run noise is "no measurable effect". Say that. Do not invent a gain.

One measured case, for scale only: turning on SQM moved download responsiveness from 240 RPM to 815 RPM on a consumer mesh router. Upload responsiveness stayed near 100 to 120 RPM because the line's upload was small, and SQM cannot fix what the line lacks. Your router and line will differ. Measure your own.

## Phase 5: Report

Give the final settings table (now with kept or rolled back changes), the system map, and the list of changes with before and after numbers. Name anything left unknown. Name what the provider controls, since only the user can ask the provider about it.
