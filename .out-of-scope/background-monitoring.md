# Background monitoring

No skill installs a cron job, launchd agent, scheduled task, menu bar watcher or always-on monitor.

## Why this is out of scope

A watcher that runs all day is a second program on the machine that nobody asked to run, and it is the first thing that gets forgotten when it breaks. In practice the "auto-fix" jobs people ask for end up pinging the network during the very call they were meant to protect. Every skill here runs when someone asks, measures, and stops.

If you already run a monitoring system you trust, point a skill at its data instead.
