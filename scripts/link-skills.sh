#!/usr/bin/env bash
# Link every skill outside deprecated/ into the local agent skill folders.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
for dest in "$HOME/.claude/skills" "$HOME/.agents/skills"; do
  mkdir -p "$dest"
  for skill in "$root"/skills/*/*/; do
    case "$skill" in */deprecated/*) continue ;; esac
    name="$(basename "$skill")"
    ln -sfn "${skill%/}" "$dest/$name"
    echo "linked $name -> $dest"
  done
done
