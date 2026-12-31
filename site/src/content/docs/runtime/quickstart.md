---
title: Quickstart
description: Install gate-daemon, run the demo, set it up in shadow mode, then enforce.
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
gate setup
```

`gate setup` asks for a policy template, project or global scope, signed audit, telemetry, the agent skill and shadow or enforce mode. It previews every change and applies nothing until you confirm. Choose shadow mode for now. The daemon then logs what it would block and lets the calls through, except attempts to tamper with GATE itself.

Run it in your own terminal. Inside a coding agent's shell it only shows what it would do.

If you prefer separate steps, or use another agent:

```sh
gate init --client codex
gate lock
gate up --shadow
```

`gate init` writes a starter `gate.yaml` and merges the hooks into the agent's own settings file. Your other settings and hooks are left alone. Without `--client` it sets up Claude Code. The other names are `gemini`, `codex`, `cursor` and `antigravity`, and you can run it once for each agent you use. Codex also needs you to open `/hooks` and trust the entries. Cursor and Antigravity support has only been checked against their published hook formats, so [test it](/runtime/howto/#11-protect-several-agents-on-one-laptop) before you count on it.

Work normally for a few days. To follow decisions as they happen, run `gate trace` in another terminal.

:::caution
The tool hooks fail closed. Once they are installed, the agent cannot run tools in that project while the daemon is stopped, even in shadow mode. That is deliberate, but it is confusing the first time. Check with `gate status`.
:::

## Turn on enforcement

First look at what would have been blocked:

```sh
gate audit --shadow-report audit.jsonl
```

If a rule fires on legitimate work, adjust it now. One to expect: the starter policy refuses network commands that name a secret file, even when the file stays local, as in `scp -i key.pem`. Run those yourself. `gate explain` replays a single call offline and tells you which rule decided it:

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

## Day to day

```sh
gate status
gate check
gate stop --all --reason "suspicious egress"
gate resume --reason "reviewed, false alarm"
```

`gate status` shows whether the daemon runs, in which mode, and which optional features are on. `gate check` looks for problems such as a writable policy, and exits with `1` if it finds any.

`gate stop` is the emergency brake. The daemon keeps running but refuses every tool call, also after a restart, until you run `gate resume`. To stop one session, use `gate stop --session ID`, and lift that with `gate session unfreeze ID --reason "reviewed"`. A process that the agent started earlier keeps running, so stop that yourself.

## Check the audit log

A first `gate setup` turns signing on unless you say no. To check the log:

```sh
gate audit pubkey > audit-signing.pub
gate verify-audit audit.jsonl --public-key audit-signing.pub
```

If you used `gate init`, signing is off. Turn it on, and set the unsigned log aside first because `gate verify-audit` rejects unsigned lines:

```sh
gate audit enable
mv audit.jsonl audit-unsigned.jsonl
gate reload
```

The check reports lines that were changed, deleted, reordered or spliced in. It cannot see lines cut from the very end of the file. Exported decision logs close that gap, because they hold the number and digest of each line.

## See it in Grafana

This part is optional and needs Docker.

```sh
uv tool install "gate-daemon[otel-otlp]"
gate telemetry init --target grafana-lgtm
gate reload
```

`init` prints the `docker compose` command that starts Grafana on `http://127.0.0.1:3000`. The GATE fleet dashboard shows decisions per minute, latency, frozen sessions and every refused call with its rule. `gate telemetry status` prints it again. For viewers that don't need Docker, see [`gate telemetry enable`](/runtime/cli/#gate-telemetry-enable).

## Platform notes

Linux and macOS are fully supported, including `gate up --install-service`, which keeps the daemon running through systemd or launchd.

On native Windows the daemon, the CLI and the Claude Code hooks work, with a few differences. Use `attrib +R gate.yaml .gate.lock` instead of `chmod 444`, and remember that any process running as you can clear that flag. There is also no service installer, so run `gate up` after you log in, or use WSL2. The Gemini CLI hooks are POSIX shell commands and need Git Bash or WSL2.

## Install the agent skill

`gate-daemon` includes a `SKILL.md` that teaches a coding agent to explain denials, inspect your setup and draft custom rules, from origin checks to CEL conditions and probes. You review and lock the result. The skill tells the agent not to edit the policy, and the daemon enforces that separately. Install it yourself, not through the agent:

```sh
gate setup --yes --skill detected
```

This installs the copy that matches your version for every agent it finds in your home directory. Your agent's own tools work too:

```sh
npx skills add dirk-elsinghorst/gate-daemon
gemini skills install https://github.com/dirk-elsinghorst/gate-daemon --path skills/gate-daemon
```

For Claude.ai and Cowork, upload [`gate-daemon-0.3.5-skill.zip`](https://github.com/dirk-elsinghorst/gate-daemon/releases/download/v0.3.5/gate-daemon-0.3.5-skill.zip) where the app manages skills. Install or upload it again after an upgrade.

## Next steps

GATE decides whether a call may run, and a sandbox limits what it can reach once it does. If the agent executes code you don't trust, run it in a container or VM with restricted network access as well.

The [how-to recipes](/runtime/howto/) go further: protecting your own secrets, limiting amounts, adding checks and rolling out to a team.
