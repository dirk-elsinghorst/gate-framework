# GATE Framework — Document Index & Reading Guide

## 1. Purpose & Scope
This document provides a structural overview and navigational guide for the GATE (Generative Adversarial Test Environment) Framework document set. It defines the relationships, dependencies, and intended reading order for the various components of the framework.

This document is **informational** and **non-normative**. It does not define system architecture, governance rules, or evidence requirements. It does not replace, modify, or supersede any specification contained within the core framework or its appendices.

## 2. The GATE Layering Model
The GATE Framework is structured into three distinct layers to separate engineering intent from governance interpretation and operational proof.

### Layer 1 — Core Specification
* **Role:** The authoritative definition of the GATE system.
* **Content:** Defines the system architecture, agent roles (Architect, Developer, Critic, Runner), the closed-loop Generative Adversarial Network (GAN)-inspired workflow, and the principles of symbolic verification.
* **Status:** **Normative**. This layer defines how the system operates.

### Layer 2 — Governance & Evidence Specification
* **Role:** The technical definition of operational proof.
* **Content:** Defines the taxonomy, schema, and integrity rules for runtime artifacts (e.g., commit metadata, logs, cryptographic signatures). It substantiates the governance claims made in the mapping layer by defining what valid evidence looks like.
* **Status:** **Normative**. This layer is authoritative regarding evidence generation, retention, and validation rules.

### Layer 3 — Governance Mapping Appendices
* **Role:** Interpretive mappings to external governance frameworks.
* **Content:** Static documents that translate GATE mechanisms into the language of specific standards (e.g., ISO 27001, SOC 2). They explain how GATE *supports* compliance objectives but do not claim certification.
* **Status:** **Interpretive / Informational**. These documents explain applicability but do not alter system behavior.

## 3. Document Inventory

The following table lists the official documents comprising the GATE Framework v3.4 document set.

| Filename | Layer | Role |
| :--- | :--- | :--- |
| `gate-framework-core-specification.md` | **Layer 1** | Defines the core multi-agent architecture, roles, and adversarial workflow. |
| `gate-framework-governance-and-evidence-specification.md` | **Layer 2** | Defines the mandatory schemas and integrity rules for runtime evidence artifacts. |
| `gate-framework-appendix-a-sdlc-governance.md` | **Layer 3** | Maps GATE mechanisms to general SDLC phases for internal engineering governance. |
| `gate-framework-appendix-b-iso-27001.md` | **Layer 3** | Maps GATE controls to ISO/IEC 27001:2013 secure development requirements. |
| `gate-framework-appendix-c-soc-2.md` | **Layer 3** | Maps GATE controls to AICPA SOC 2 Trust Services Criteria for Change Management. |
| `gate-framework-appendix-d-eu-ai-act.md` | **Layer 3** | Maps GATE controls to EU AI Act requirements for oversight and transparency. |

## 4. Normative Status Summary

* **Normative (Authoritative):**
    * `gate-framework-core-specification.md` (Defines the system)
    * `gate-framework-governance-and-evidence-specification.md` (Defines the proof)
* **Interpretive (Guidance / Mapping):**
    * `gate-framework-appendix-a-sdlc-governance.md` (Internal SDLC alignment)
    * `gate-framework-appendix-b-iso-27001.md` (ISO/IEC 27001 secure development mapping)
    * `gate-framework-appendix-c-soc-2.md` (SOC 2 change-management mapping)
    * `gate-framework-appendix-d-eu-ai-act.md` (EU AI Act governance mapping)

## 5. Recommended Reading Path

1. Begin with `gate-framework-core-specification.md` to understand the adversarial architecture and workflow (Layer 1).
2. Continue with `gate-framework-governance-and-evidence-specification.md` to learn how governance evidence is generated and validated (Layer 2).
3. Reference the appendices in Layer 3 as needed to translate GATE artifacts into external regulatory or organizational frameworks.

This index is informational. Always defer to the individual specifications for normative requirements and authoritative definitions.