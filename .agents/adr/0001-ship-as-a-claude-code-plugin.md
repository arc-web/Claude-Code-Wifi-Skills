# 0001: Ship as a Claude Code plugin

## Status

Accepted.

## Context

People reach for a WiFi skill when a call is already going badly. They need one install that brings every skill, including the router (`ask-wifi`), and stays current without them remembering to update.

## Decision

The repo is its own plugin marketplace (`.claude-plugin/marketplace.json`) and ships one plugin, `wifi-skills`, whose `skills` array lists exactly the promoted `wifi/` bucket. `in-progress/` skills are public but not shipped.

## Consequences

- Every promoted skill needs a `plugin.json` entry; `claude plugin validate . --strict` checks the manifests.
- Agents without plugin support use the clone-and-link route in the install block.
