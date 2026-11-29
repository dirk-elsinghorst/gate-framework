# GATE Framework Documentation

**Version:** {{ version }}

The **GATE (Generative Adversarial Test Environment) Framework** is an architectural pattern for automated software governance. Use this site to navigate the authoritative specifications that define the layered model.

:::{admonition} Active Runtime Implementation — `gate-daemon` (GATE v2.0)
:class: important
While the v1.1.x specification below defines GATE's foundational governance model, evidence taxonomy, and regulatory mappings around a Git-commit SDLC workflow, active development has evolved into a domain-agnostic runtime architecture using native agent hooks and out-of-band `in-toto`-shaped audit logs.
**`gate-daemon`** (`v0.2.2`, Apache-2.0) is the open, lightweight Policy Decision Point (PDP) that clips onto existing harnesses (Claude Code CLI / IDE / Desktop, and OpenID AuthZEN 1.0 workflows) with deterministic-first policy rules, read-only content probes (no shell, stdin-only), session/resource taint tracking, hash-locked policies, and a context-isolated Blind Critic.
Explore the [`gate-daemon` GitHub repository](https://github.com/dirk-elsinghorst/gate-daemon), its [Technical Specification (`SPEC.md`)](https://github.com/dirk-elsinghorst/gate-daemon/blob/main/SPEC.md), and the [`v0.2.2` Release](https://github.com/dirk-elsinghorst/gate-daemon/releases/tag/v0.2.2).
:::

:::{admonition} Start Here
:class: seealso
Read the [GATE Framework — Document Index & Reading Guide](spec/gate-framework-document-index) for the recommended reading order, normative status summary, and cross-document dependencies.
:::

**Foundational Specification (v1.1.x — SDLC Governance & Regulatory Mappings):** The documents below remain the conceptual baseline for GATE's core governance principles, evidence taxonomy, and ISO 27001 / SOC 2 / EU AI Act mappings; their Git-commit state machine has been superseded in practice by `gate-daemon`'s runtime hook and attestation model.

```{toctree}
:maxdepth: 2
:caption: Core Specification (Layer 1)

spec/gate-framework-core-specification
```

```{toctree}
:maxdepth: 2
:caption: Governance & Evidence (Layer 2)

spec/gate-framework-governance-and-evidence-specification
```

```{toctree}
:maxdepth: 1
:caption: Appendices (Layer 3)

spec/appendices/gate-framework-appendix-a-sdlc-governance
spec/appendices/gate-framework-appendix-b-iso-27001
spec/appendices/gate-framework-appendix-c-soc-2
spec/appendices/gate-framework-appendix-d-eu-ai-act
```

```{toctree}
:maxdepth: 1
:caption: Project Info

spec/gate-framework-document-index
CHANGELOG
LICENSE
AUTHORS
```