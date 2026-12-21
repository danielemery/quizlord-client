#!/usr/bin/env bash
set -euo pipefail

# Seed Claude's global config from the host's read-only ~/.claude mount. Runs on every start so
# host edits appear after a restart. The host is the source of truth: these items are overwritten
# unconditionally, so in-container changes to settings.json (e.g. via /config) are reverted.
# Copied rather than bind-mounted per file so a file the host lacks is skipped instead of
# becoming an empty directory.
if [ -d ~/.claude-host ]; then
  for item in AGENTS.md CLAUDE.md settings.json skills; do
    if [ -e ~/.claude-host/"$item" ]; then
      rm -rf ~/.claude/"$item"
      cp -R ~/.claude-host/"$item" ~/.claude/"$item"
    fi
  done
fi
