---
title: Governance and audit evidence
description: What gate-daemon records, and how it relates to the EU AI Act, ISO/IEC 42001 and SOC 2.
tableOfContents: false
---

## Scope and responsibility

`gate-daemon` keeps a metadata-only ledger of decisions and human oversight. It is not a compliance product. Installing it does not make a system conform to the EU AI Act, certify you against ISO/IEC 42001, or satisfy a SOC 2 auditor. Those outcomes depend on your organization, your system's risk classification and an assessment that this project does not perform.

It also does not store business payloads. A receipt says that a call was denied, when, and by which rule. It does not contain the message the agent tried to send. If a regulation or an auditor needs that content, keep it in your own application logs, under your own retention and privacy rules, and join the two:

- Receipts in `audit.jsonl` carry the `session_id`.
- OpenTelemetry spans carry a keyed hash of the session id. On the gateway endpoints they also join the caller's W3C `trace_id`.

The mapping below is our reading of where these records can help. It is not legal advice. Check it with whoever is responsible for your assessment.

## What maps to what

| In `gate-daemon` | What it gives you | EU AI Act | ISO/IEC 42001 | SOC 2 |
| :--- | :--- | :--- | :--- | :--- |
| Signed DSSE receipts, hash-chained | A tamper-evident record of each decision: time, tool, verdict and rule | Art. 12 (record-keeping), Art. 26(6) (deployer logs) | A.6.2.8 (event logs) | CC7.2 (monitoring) |
| `.gate.lock` | Evidence that the running policy is the reviewed one, and a full stop if it is not | Art. 15 (cybersecurity) | A.6.2.6 (operation and monitoring) | CC8.1 (change management) |
| Human approval (`ASK`, or `require_human`) | A pause until a person decides, with the request on record | Art. 14 (human oversight) | A.9.2 (responsible use) | CC6.1 (logical access) |
| Loop Breaker (`ESCALATE`) | A session that stops after repeated denials | Art. 14(4)(e) (ability to interrupt) | A.6.2.6 (operation and monitoring) | CC7.4 (incident response) |
| Metadata-only OpenTelemetry | Live monitoring without copying payloads into another system | Art. 26(5) (deployer monitoring) | A.6.2.6 (operation and monitoring) | CC7.2 (monitoring) |

In v0.3.2, human approval is the `ASK` verdict on a rule. There is no policy key called `require_human` in that release. Claude Code shows `ASK` as its normal permission prompt. Gemini CLI and MCP gateways have no way to ask, so there the call is denied. The receipt records that approval was requested. It does not record who approved, so keep that in your own system if you need it.

## Limits worth knowing

Signing is optional. Without `gate audit enable`, the log is hash-chained but anyone who can write the file can rebuild the chain.

Even a signed log cannot show that lines were cut from the very end. Ship it to storage that the agent's machine cannot rewrite, or record the latest digest elsewhere on a schedule.

Shadow-mode entries are marked `shadow`. They show what the policy would have done, not what it did, so don't present them as enforcement evidence.

## Earlier mappings

The v1.1.x appendices map GATE's older Git-commit workflow to [ISO 27001](/archive/v1.1/appendix-b-iso-27001/), [SOC 2](/archive/v1.1/appendix-c-soc-2/) and the [EU AI Act](/archive/v1.1/appendix-d-eu-ai-act/). They describe a different mechanism and don't apply to `gate-daemon` as written.
