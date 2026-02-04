# GATE Governance & Evidence Specification
**Status:** Normative / Authoritative

## 1. Purpose & Scope
This specification defines the **Operational Evidence Layer (Layer 2)** of the GATE Framework. It establishes the schema, generation rules, and integrity requirements for all artifacts produced during the execution of the GATE workflow.

### 1.1 Goal
The purpose of this document is to ensure that every governance claim made in the **Governance Mapping Appendices (Layer 3)** is supported by a machine-verifiable, immutable artifact in the **Sandbox Runtime Environment**.

### 1.2 Applicability
This specification applies to:
* All automated agents operating within the GATE loop (Architect, Developer, Critic, Runner).
* All human operators invoking the "Break Glass" protocol.
* All auditing tools parsing the GATE commit history.

### 1.3 Non-Goals
* This document does not define the *content* of the code (Business Logic).
* This document does not prescribe specific testing tools (e.g., PyTest vs. JUnit), only the *evidence format* required from them.
* Artifacts defined in this specification constitute operational governance evidence and do not, by themselves, constitute legal proof, regulatory approval, or certification.

---

## 2. Evidence Taxonomy
The following artifacts are mandatory for a GATE compliant change.

| Evidence Type | Trigger Event | Generating Role | Required Format / Schema | Governance Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Gate State Transition** | Completion of any Gate (1, 2, or 3) | Signer (Critic/Runner) | `[GATE-STATE]` Tag in Commit Header | Primary index for the Audit Trail. Defines the governance status of the code. |
| **Test Contract** | Requirement Analysis (Step 1) | Architect | Source Code (e.g., `test_*.py`) | Defines the "Symbolic Premise" against which logic is verified. |
| **AC-to-Test Map** | Gate 1 Pass | Critic | Structured Text / Table in Metadata | Proves that 100% of User Story Acceptance Criteria are covered by tests. |
| **SOP Compliance Report** | Gate 2 Pass | Critic | Linter Output + Semantic Check Log | Proves adherence to **Engineering SOP** (Syntax, Security, & Architecture constraints). |
| **Mutation Test Report** | Gate 2 Pass (High Assurance, Optional) | Critic | Mutation Score (Float) & Kill Logs | Proves that tests are robust and not "hollow" assertions. |
| **Gate Rejection** | Gate Failure (Loops 1-4) | Critic / Runner | Gap Analysis / Stack Trace | **Negative Evidence**. Proves the Discriminator is active and blocking violations. |
| **Sandbox Execution Log** | Gate 3 Pass | Runner | Stdout/Stderr Capture & Exit Code | Proves environmental stability and runtime logic validity. |
| **Override Justification** | Emergency Bypass | Human Operator | Natural Language String in Metadata | Documents the rationale for bypassing symbolic verification. |

---

## 3. Evidence Generation Rules

### 3.1 Gate Enforcement Logic
Evidence is only valid if it is generated in the correct sequence. "Orphaned" evidence (e.g., a Gate 2 Pass without a Gate 1 Pass) is invalid.

* **Rule 1 (Chain of Custody):** A `[GATE-2-PASSED]` commit is valid **only if** the immediate parent history contains a valid `[GATE-1-PASSED]` commit for the current Contract version.
* **Rule 2 (Atomic Commits):** The Code Change (Conclusion) and the Evidence (Proof) must exist in the **same atomic commit** or be directly linked via Git metadata.

### 3.2 Invalidation Rules (The "Reset" Logic)
To maintain **Symbolic Integrity**, specific actions invalidate prior evidence:

* **Contract Updates:** Whenever the Architect publishes a new `test(<scope>): <description> [CONTRACT-COMPLETE] [<TASK-ID>]` commit (superseding the prior contract), all downstream evidence (Gate 2 SOP Report, Gate 3 Sandbox Logs) associated with the *previous* contract is immediately **VOID**.
* **SOP Changes:** If the underlying Engineering SOP is modified:
    * **Active Branches:** Are explicitly **INVALIDATED** and must re-run the loop against the new SOP.
    * **Merged History:** Remains valid (Immutable) but constitutes a "Legacy Compliance State" until touched again.

---

## 4. Evidence Integrity & Retention

### 4.1 Immutability
* **Git as Ledger:** All evidence is stored in the version control history.
* **SHA-1/SHA-256:** The integrity of the evidence is guaranteed by the Git Merkle Tree. Modifying a past audit log breaks the cryptographic chain of the repo.
* **No Rewrites:** `git push --force` is strictly prohibited on GATE governed branches.

### 4.2 Signing Authority (Signer-as-Committer)
* **Role Separation:** The `signer-agent` metadata field must reflect the **Governance Role** claiming to generate the evidence, while the Git `Author` reflects the **Identity**.
    * *Example (AI):* `Author: Bot` | `signer-agent: Critic`
    * *Example (Human Parity):* `Author: Dirk Elsinghorst` | `signer-agent: Critic`
* **Verification:** Auditing tools verify that the `signer-agent` field contains a valid authorized role (Critic/Runner), regardless of whether the identity is Human or AI.

### 4.3 Retention Policy
* **Operational Logs:** Retained indefinitely within the Git history.
* **Artifact Blobs:** Large artifacts (e.g., full heap dumps) may be stored in external secure storage, provided the **SHA-256 hash** of the blob is committed to the Git metadata.

---

## 5. Human Oversight & Overrides

### 5.1 The "Break Glass" Protocol
When strict enforcement poses a risk to business continuity, the **Human Override** mechanism is authorized.

* **Trigger:** Infinite adversarial loops, tooling failure, or critical hotfix urgency.
* **Command:** The commit message header must start with `chore: [GATE-OVERRIDE]`.
* **Required Metadata:**
    * `signer-agent`: Must be set to `Human-Override` (or specific Governance Role).
    * `evidence`: Must contain a text string explaining the override (e.g., "Critical hotfix for Prod Outage #992").
    * *Note:* The Git `Author` field will capture the specific human ID responsible.

### 5.2 Audit Labeling
Systems ingesting GATE evidence must label overrides distinctively:
* **Standard Path:** Label as "Symbolically Verified."
* **Override Path:** Label as **"Non-Verified / Human Liability"**.
* **Governance Impact:** Overridden code is excluded from **Symbolic Verification claims** and constitutes a known risk acceptance.

---

## 6. Relationship to Governance Mapping Appendices
This specification is the **Source of Truth** for the claims made in Layer 3.

* **Appendix A (SDLC):** Relies on **Section 2 (Taxonomy)** to prove that "Design Reviews" actually happened (via `[GATE-1-PASSED]` evidence).
* **Appendix B (ISO 27001):** Relies on **Section 4.2 (Signing Authority)** to prove "Segregation of Duties" (A.6.1.2).
* **Appendix C (SOC 2):** Relies on **Section 4.1 (Immutability)** to prove "Detection of Unauthorized Changes" (CC7.1).
* **Appendix D (EU AI Act):** Relies on **Section 5 (Human Oversight)** to prove compliance with Article 14.

*No governance claim in Layer 3 is valid unless supported by an artifact defined in this Layer 2 specification.*