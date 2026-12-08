# Glossary

The words the skills think with. A skill or docs page uses these and nothing looser.

- **Last hop**: the wireless link between a device and its router (the gateway). The first thing to measure, because a bad last hop makes everything above it look bad.
- **Long tail**: the worst pings (max, stddev, count of spikes over 30 ms), not the average. Calls stutter on the tail.
- **Spike**: one gateway ping over 30 ms on a link that normally answers in single-digit milliseconds.
- **Sticky band**: a device that joined 2.4 GHz and stays there even when 5 GHz would be faster, because it only roams when the signal gets bad.
- **Peer radio**: the device-to-device WiFi link behind AirDrop, Handoff, Universal Control and similar features (AWDL on Apple, Wi-Fi Direct on Windows and Android). It hops channels and causes periodic spikes.
- **Busy-line delay**: the extra delay when the line is full (someone uploading or downloading), also called bufferbloat. Measured as responsiveness in RPM.
- **RPM**: round trips per minute under load. Higher is better. 60000 divided by RPM gives milliseconds.
- **SQM**: smart queue management, a router setting that keeps busy-line delay low by trimming a little top speed.
- **One change at a time**: measure, change one thing, measure the same way, keep or roll back.
- **Like-for-like retest**: the same device, place, commands and time of day before and after a change.
