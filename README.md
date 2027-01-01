# GATE Framework

> [!IMPORTANT]
> **Active runtime implementation: [`gate-daemon`](https://github.com/dirk-elsinghorst/gate-daemon) (`v0.3.5`, Apache-2.0).** The archived v1.1 specification in this repository is the foundational baseline for GATE's governance principles, evidence taxonomy, and ISO 27001 / SOC 2 / EU AI Act mappings, built around a Git-commit SDLC workflow.
> Active development has moved to `gate-daemon`, a domain-agnostic Policy Decision Point that clips onto existing agent harnesses via native hooks and records out-of-band `in-toto`-shaped audit logs.
> Read the published specification at [www.gate-framework.org](https://www.gate-framework.org) and the runtime at [github.com/dirk-elsinghorst/gate-daemon](https://github.com/dirk-elsinghorst/gate-daemon).

## How the runtime works

`gate-daemon` checks each tool call before it runs, looks at where the arguments came from, and writes a signed receipt. Rules, origins and probes run locally without an API key. The three steps that can use a model are off by default. This shows `v0.3.5`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/diagrams/runtime-flow-dark.svg">
  <img alt="Tool calls from an agent harness or gateway go through gate-daemon, which returns a verdict, a signed receipt and metadata-only OpenTelemetry signals." src="site/public/diagrams/runtime-flow-light.svg">
</picture>

The diagram sources are in [`diagrams/`](diagrams/). Run `./scripts/render-diagrams.sh` after changing them.

## Overview
The GATE (Generative Adversarial Test Environment) Framework is an open, non-commercial governance framework and architectural pattern for coordinating human and autonomous agents across the software delivery lifecycle. It focuses on symbolic verification, transparent evidence capture, and adversarial quality control rather than providing runnable product code or turnkey automation.

GATE is published for public reference and reuse. It does not assert certification, regulatory compliance, or legal adequacy and should be adopted only with independent evaluation and professional judgment.

## What GATE Is
- A framework that specifies roles, workflows, and evidence requirements for adversarial software delivery governance.
- A layered body of specifications authored and maintained in this repository.
- A reference model that can be interpreted and implemented by organizations to improve traceability, accountability, and verification rigor.

## What GATE Is Not
- Not a product, service, or deployable application.
- Not a compliance program, audit package, or certification guarantee.
- Not a substitute for organizational policy, risk management, or legal review.

## Authoritative Specifications
The canonical specifications are located in [`/spec`](spec/). All interpretations, implementations, and secondary materials must trace back to those documents. If discrepancies arise, the contents of `/spec` take precedence over any summaries or derivative guidance.

## Document Layering
The framework is intentionally structured into three layers, as defined in the `/spec` materials:
1. **Layer 1 — Core Specification:** Normative definition of the architecture and adversarial workflow.
2. **Layer 2 — Governance & Evidence Specification:** Normative rules for the evidence artifacts that substantiate governance claims.
3. **Layer 3 — Governance Mapping Appendices:** Interpretive documents that map GATE mechanisms to external oversight frameworks.

Refer to the authoritative documents in `/spec` for the formal descriptions and current status of each layer. This README provides orientation only and does not redefine any layer.

## Scope & Usage Boundaries
- The framework is public, non-commercial, and provided "as is" without warranty.
- Adopters remain solely responsible for implementation choices, risk decisions, and compliance outcomes.
- The framework was developed independently and outside of any employer duties; no employer endorsement is expressed or implied.

For detailed processes, schema definitions, and governance rules, always consult the primary specifications in `/spec`. Contributions and adaptations should preserve the original intent and credit while clearly distinguishing normative specification text from local or derivative implementation decisions.