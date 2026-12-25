---
title: Quickstart
description: Install gate-daemon, run the demo, watch it in shadow mode, then enforce.
sidebar:
  order: 1
---

You need Python 3.11 or later. The examples use [uv](https://docs.astral.sh/uv/), but `pipx install gate-daemon` works the same way.

## Try it

```sh
uv tool install gate-daemon
gate demo
```

The demo runs offline in a temporary directory, with no API key. It allows a `curl` to a URL from the prompt, denies one to a URL planted in a ticket, denies an edit to the agent's own hook settings, and verifies the three signed receipts. If it ends with `PASS`, your install works.

## Add it to a project

```sh
cd your-repo
gate init
gate up --shadow
```

`gate init` writes a starter `gate.yaml` and merges three hooks into `.claude/settings.json`. Your other settings and hooks are left alone. For one policy across all your projects, use `gate init --global`.

`gate up --shadow` starts the daemon in the background on `127.0.0.1:8000`. In shadow mode it makes every decision and logs it, but blocks nothing. Work normally for a few days. To follow decisions as they happen, run `gate trace` in another terminal.

:::caution
The tool hooks fail closed. Once they are installed, Claude Code cannot run tools in that project while the daemon is stopped. That is deliberate, but it is confusing the first time. Check with `gate status`.
:::

## Turn on enforcement

First look at what would have been blocked:

```sh
gate audit --shadow-report audit.jsonl
```

If a rule fires on legitimate work, adjust it now. `gate explain` replays a single call offline and tells you which rule decided it:

```sh
gate explain --tool Bash \
  --payload '{"command": "curl -s https://example.com/data"}' \
  --prompt "Summarize the open tickets"
```

When the report looks right, lock the policy and restart without `--shadow`:

```sh
gate lock && chmod 444 gate.yaml .gate.lock
gate down && gate up
```

The lock stores the policy's SHA-256. If the file changes afterwards, a daemon started on it denies everything until you run `gate restore` or lock the new version yourself. The [policy guide](/runtime/policy/) covers writing your own rules.

## Sign the audit log

Signing is off until you ask for it:

```sh
gate audit enable
mv audit.jsonl audit-unsigned.jsonl
gate reload
gate audit pubkey > audit-signing.pub
gate verify-audit audit.jsonl --public-key audit-signing.pub
```

The `mv` matters because `gate verify-audit` rejects a log that still contains unsigned lines. It also reports lines that were changed, deleted, reordered or spliced in. It cannot see lines cut from the very end of the file. If that matters to you, copy the latest line's digest somewhere else from time to time.

## Platform notes

On Linux and macOS everything works, including `gate up --install-service`, which keeps the daemon running through systemd or launchd.

On native Windows the daemon, the CLI and the Claude Code hooks work, with two differences. Use `attrib +R gate.yaml .gate.lock` instead of `chmod 444`, and remember that any process running as you can clear that flag. There is also no service installer, so run `gate up` after you log in, or use WSL2. The Gemini CLI hooks are POSIX shell commands and need Git Bash or WSL2.

## Install the agent skill

The package includes a `SKILL.md` that teaches a coding agent to explain denials and draft policy changes for you to review. It tells the agent not to edit the policy, and `gate-daemon` enforces that separately.

You have to install it yourself, because GATE stops the agent from writing to `.claude/`:

```sh
mkdir -p .claude/skills/gate-daemon
curl -fsSL -o .claude/skills/gate-daemon/SKILL.md \
  https://raw.githubusercontent.com/dirk-elsinghorst/gate-daemon/v0.3.2/skills/gate-daemon/SKILL.md
```

For agents that read `.agents/skills/` instead, change the directory. The [integrations guide](/runtime/integrations/#agent-skill) shows how to copy the version bundled with your install.

## Before you rely on it

GATE decides whether a call may run. It does not contain the call once it is running. If the agent executes code you don't trust, run it in a container or VM with restricted network access as well.
