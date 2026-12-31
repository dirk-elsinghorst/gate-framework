---
title: Governance and audit evidence
description: What gate-daemon records, and how it relates to the EU AI Act, ISO/IEC 42001 and SOC 2.
tableOfContents: false
---

`gate-daemon` gives you a record of what your agents were allowed to do, what they were refused, and when a person stepped in. Each decision becomes a receipt with the time, tool, verdict and rule. Signed receipts can be verified by anyone who has the public key, without access to your systems.

This makes it a metadata-only ledger for governance and human oversight. Teams can use it as runtime evidence in EU AI Act, ISO/IEC 42001 and SOC 2 work.

## Scope and responsibility

Receipts say that a call was denied, when, and by which rule. They leave out the message the agent tried to send, so the log does not become another copy of your business data. If a regulation or an auditor needs that content, keep it in your own application logs, under your own retention and privacy rules, and join the two:

- Receipts in `audit.jsonl` carry the `session_id`.
- OpenTelemetry traces and logs carry a keyed hash of the session id. On the AuthZEN endpoint, an incoming W3C `traceparent` also ties the decision to the caller's `trace_id`.

GATE supplies evidence, and conformity remains your organization's responsibility. Installing it does not certify a system under the EU AI Act, ISO/IEC 42001 or SOC 2. That depends on your organization, your system's risk classification and a separate assessment.

If one organization runs several AI systems, an optional `system:` block in `gate.yaml` names the one this policy governs, with an `id` and optionally a `role`, `risk_tier` and `owner`. It is copied into every receipt and into the telemetry. The values are your own statement, and `gate-daemon` does not check them.

The mapping below is our reading of where these records can help. It is not legal advice. Check it with whoever is responsible for your assessment.

## What maps to what

| In `gate-daemon` | What it gives you | EU AI Act | ISO/IEC 42001 theme | SOC 2 criteria |
| :--- | :--- | :--- | :--- | :--- |
| Signed DSSE receipts, hash-chained | A tamper-evident record of each decision: time, tool, verdict and rule | Art. 12 (record-keeping), Art. 26 (deployer obligations) | Event logging | CC7 (system operations) |
| `.gate.lock` | Evidence that the running policy is the reviewed one, and a full stop if it is not | Art. 15 (accuracy, robustness and cybersecurity) | Operation and monitoring | CC8 (change management) |
| `ASK`, with `require_human: true` where a model must not answer | A pause until a person decides | Art. 14 (human oversight) | Responsible use | CC6 (logical access) |
| `gate stop`, `gate resume`, `gate session unfreeze` | A person can halt agents, and each stop or release leaves a receipt | Art. 14 (human oversight), Art. 26 (deployer obligations) | Operation and monitoring | CC7 (system operations) |
| Loop Breaker (`ESCALATE`) | A session that stops after repeated denials | Art. 14 (human oversight) | Operation and monitoring | CC7 (system operations) |
| OpenTelemetry metrics, traces and logs | Monitoring and an outside checkpoint for the log, without payloads | Art. 26 (deployer obligations), Art. 72 (post-market monitoring by providers) | Operation and monitoring | CC7 (system operations) |

The references stop at article, theme and criteria-series level on purpose. Which paragraph or control applies depends on your role and your system, so take that from the current official texts. Several of these articles apply only to high-risk systems.

## Human oversight

Claude Code shows `ASK` as its normal permission prompt. Gemini CLI, Codex, Cursor, Antigravity and MCP gateways cannot ask through GATE, so there the call is denied. The receipt records that approval was requested. It does not record who approved, so keep that in your own system if you need it.

`require_human: true` on an `ASK` rule keeps that question away from the optional [`ask_resolver`](/runtime/policy/#optional-the-two-view-ask-resolver), which could otherwise let a model answer it.

`gate stop`, `gate resume` and `gate session unfreeze` each need a reason. Their receipts hold the action, the scope, the reason, the policy hash and the operator's OS user name. That name is what the command line reported, not an authenticated identity.

## Checking the log

`gate verify-audit audit.jsonl --public-key audit-signing.pub` checks every signature and every link in the chain. For a log written without signing, `--chain-only` checks the order and the links.

## Getting the most from the log

A first `gate setup` turns signing on by default, but `gate init` does not. An unsigned log is hash-chained, but anyone who can write the file can rebuild the chain.

Even a signed log cannot show that lines were cut from the very end. Exported decision logs help here. Each record carries the `seq` and `entry_digest` of its line, so a copy in Loki or another system the agent's machine cannot rewrite works as an external checkpoint. The [recipe](/runtime/howto/#8-watch-decisions-and-handle-an-incident) shows how to compare them.

Shadow-mode entries are marked `shadow`. They show what the policy would have done, not what it did, so don't present them as enforcement evidence.

## Earlier mappings

The v1.1.x appendices map GATE's older Git-commit workflow to [ISO 27001](/archive/v1.1/appendix-b-iso-27001/), [SOC 2](/archive/v1.1/appendix-c-soc-2/) and the [EU AI Act](/archive/v1.1/appendix-d-eu-ai-act/). They describe a different mechanism and don't apply to `gate-daemon` as written.
