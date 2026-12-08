---
name: wifi-diagnose
description: Diagnose Wi-Fi trouble on macOS or Windows with read-only measurements. Use when the user reports Wi-Fi lag, latency spikes, packet loss, slow speed, choppy video calls, unstable gaming, "my WiFi is bad", or asks whether the problem is the Wi-Fi, the internet line, a VPN or DNS. Separates the wireless last hop from line, VPN and DNS, reads the long tail (max, stddev, spikes) instead of the average, and asks before any change.
---

# Wi-Fi Diagnose

Find the cause of Wi-Fi lag with repeatable numbers, make the smallest change, and prove it with a like-for-like retest. The leading idea is the **long tail**: an average of 3 ms with a max of 300 ms still ruins a call.

## Redact

Everything you quote back is masked: SSID as `<SSID-1>`, MAC or BSSID as `xx:xx:xx:xx:xx:xx`, public IP removed, gateway as `192.168.x.1`. Do not send serial numbers or hardware UUIDs anywhere. Before the user shares a report, remind them to check the masking.

## Ground rules

1. **Measure first, change nothing.** Every command below only reads. Before any step that changes something (a router setting, a system setting, `sudo`, turning a feature off), tell the user what it does, why, the side effect and the rollback, and get a yes first.
2. **Segment.** Test the wireless last hop (device to gateway) apart from the line, VPN and DNS. A steady gateway with a bad internet result means the Wi-Fi is not the problem. Spikes to the gateway itself mean fix the wireless first.
3. **Long tail, not average.** Watch max, stddev and the count of spikes over 30 ms.
4. **One change at a time.** Retest after each. Leave a stable 2.4 GHz network for smart-home devices alone.
5. **No background jobs.** Run only what the user asked for. Never start a monitor, cron job or launch agent.
6. **Light checks only during a call.** 40 gateway pings are fine mid-call. Speed tests and `networkQuality` are not.

## Phase 1: Ask

One or two sentences, no interrogation:

- Which device and system? What is the symptom: spikes, drops, slow speed, or one app only?
- Is a VPN, proxy or accelerator on?
- Does the user have router admin access (own home, shared flat, campus, office)?

## Phase 2: Confirm the right Wi-Fi

Data from the wrong network is worthless. Stop here if this fails.

- **macOS:** `system_profiler SPAirPortDataType` shows a `Current Network Information` block. Read the Wi-Fi interface name from `networksetup -listallhardwareports` (usually `en0`), then `route -n get default` must show that interface.
- **Windows:** `netsh wlan show interfaces` shows `State: connected`, and `Get-NetRoute -DestinationPrefix 0.0.0.0/0` points at the WLAN adapter.

Then handle what you find:

- Not on the problem network (phone hotspot, guest network): ask the user to join the right one and stand where the trouble happens.
- Ethernet also plugged in: the default route may use it, so this would not measure Wi-Fi. Ask the user to unplug it, or say which path you tested.
- VPN or accelerator on: note it, do not switch it off yourself. Phase 3 separates the layers.

## Phase 3: Measure (read-only)

Find the gateway first (macOS: `route -n get default`; Windows: the default gateway in `ipconfig`). If the gateway blocks ICMP, ping another always-on device on the same network.

Do not run scans (`system_profiler SPAirPortDataType`, `netsh wlan show networks`) while pings run. A scan makes the radio leave the channel and puts its own spike in your data.

**macOS**

```bash
system_profiler SPHardwareDataType   # Model and Chip only
system_profiler SPAirPortDataType    # PHY mode, channel and width, signal, noise, rate, nearby networks
ifconfig awdl0                       # "status: active" means the peer radio is working
ping -c 40 -i 0.1 192.168.x.1        # use the real gateway; look at max, stddev, spikes
ping -c 10 -D -s 1472 -i 0.2 192.168.x.1   # large packet, do not fragment
netstat -rn                          # does the default route go through a utun interface (VPN)?
scutil --dns                         # is DNS taken over by a proxy?
```

**Windows (PowerShell)**

```powershell
netsh wlan show interfaces           # radio type, band, channel, signal, rates
netsh wlan show networks mode=bssid  # nearby networks and channels
Get-NetAdapter -Physical             # adapter model and link speed
ping -n 40 192.168.x.1               # 1 s apart, so spikes dilute; run a few rounds
ping -n 10 -f -l 1472 192.168.x.1    # large packet, do not fragment
```

Add `scutil --proxy`, `route print -4`, `Get-DnsClientServerAddress` or `Get-NetAdapterAdvancedProperty -Name "WLAN"` only when you need them.

## Phase 4: Read the numbers

These are rules of thumb, not hard limits.

- **Signal:** RSSI of about -65 dBm or better and SNR of about 25 dB or better before channel tuning is worth discussing. Worse than that, fix distance, walls and router placement first.
- **Gateway ping** (same room, 5 GHz): average in single-digit ms, max under about 20 ms, stddev under about 5 ms, no loss.
- **Spike pattern:** list every reply over 30 ms by sequence number. At 0.1 s spacing, a spike about every fifth packet (roughly every 0.5 s) points at a peer radio. Random clusters point at same-channel interference or retries. A single one-off is often a scan or power saving.
- **Large packet:** fine with small packets but loss or slowness at 1472 bytes means an MTU or tunnel problem, or heavy wireless retries.
- **Spectrum:** count neighbours on your primary channel, any 160 MHz neighbours and their channels, and your own width.

## Phase 5: Cross-check root causes

Write each as evidence, then conclusion.

1. **Peer radio spikes.** Regular spikes about every 0.5 s: call the Skill tool with "peer-radio-check". Covers AWDL on Apple devices, Wi-Fi Direct on Windows and similar features on phones.
2. **Sticky band.** Device on 2.4 GHz next to the router, or on a weak access point: call the Skill tool with "band-check".
3. **Busy-line delay.** Gateway is steady but delay climbs when the line is loaded: call the Skill tool with "busy-line".
4. **Call symptoms.** The complaint is a specific call app: call the Skill tool with "call-check". It tests the services the user actually uses.
5. **Channel overlap.** A 160 MHz neighbour on the same stretch as yours (channels 36 to 64), or you sit on a radar (DFS) channel (52 to 64 or 100 to 144), which can cause periodic drops while the router rechecks for radar.
6. **Router "auto" choices.** Automatic channel logic may favour 160 MHz and skip a cleaner 80 MHz stretch.
7. **Device limits.** If the adapter negotiates only 80 MHz or Wi-Fi 5, a 160 MHz router setting gives it nothing. Use the negotiated width and rate.
8. **VPN, tunnel, proxy or DNS.** Default route through a virtual interface, DNS taken over, large packets failing: this is the upper layer. Changing the Wi-Fi channel will not fix it.

## Phase 6: Propose the smallest change

Rank by gain against risk. Name who does each step, the risk and the rollback. Ask before doing any.

- **No router access:** turn off peer features you do not need, prefer the 5 GHz network, test with the VPN off, move closer or use a cable. Changing DNS fixes slow lookups only, not wireless spikes. Say so.
- **Router access:** router settings change through the user-invoked `/router-audit`. Tell the user to run it; it is not reachable from here. Changing router settings drops the network briefly for every device.
- Never run `sudo` yourself. Give the command and let the user decide.

## Phase 7: Like-for-like retest

Same device, same spot, same commands, same count, similar time of day. Rerun Phase 3 unchanged and fill the table. If a change did not help, roll it back and test the next idea. Do not stack changes.

| Item | How | Before | After | Verdict |
|---|---|---|---|---|
| Channel and width | system info or netsh | | | |
| PHY and rate | system info or netsh | | | |
| RSSI, noise, SNR | system info | | | |
| Gateway ping average | 40 pings, 0.1 s apart | | | |
| Gateway ping max | same | | | |
| Gateway ping stddev | same | | | |
| Spikes over 30 ms | same | | | |
| Loss | same | | | |
| Large packet | 10 pings, 0.2 s apart | | | |
| Internet (optional) | one public host | | | |

List each change made, with its rollback.

## Report

1. One-sentence cause, with the key number.
2. Evidence table: channel, width, signal, SNR, gateway avg, max, stddev, loss, large packet, nearby networks.
3. Ranked fixes: who does it, risk, rollback.
4. Retest table, if a retest ran.
5. A reminder to check the masking before sharing.
