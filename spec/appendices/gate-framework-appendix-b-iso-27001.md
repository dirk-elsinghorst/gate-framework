# Appendix B: ISO 27001 / Secure SDLC Mapping

## 1. Scope & Applicability
This appendix demonstrates how the **GATE Framework** supports an organization’s **Information Security Management System (ISMS)**, specifically addressing controls related to secure development (A.14.2) and operations security (A.12).

## 2. Interpretation Boundary
GATE provides **technical verification controls**. It does not constitute an ISO 27001 certification. Organizations must still maintain ISMS policies, risk assessments, and physical security controls independent of this framework. This appendix addresses technical development controls only and does not assess organizational risk treatment decisions.

## 3. Control Mapping Table (ISO/IEC 27001:2013)

Only ISO controls with direct GATE evidence coverage are listed; the remaining ISMS requirements stay outside this appendix's scope.

| ISO Control | Description | GATE Support Mechanism |
| :--- | :--- | :--- |
| **A.6.1.2** | **Segregation of Duties** | **Signer-as-Committer Principle**<br>The *Developer* (who writes code) cannot sign the `[GATE-PASSED]` commit. Only the *Critic/Runner* can authorize a merge. |
| **A.12.1.4** | **Separation of Dev, Test, and Ops** | **The Runner (Sandbox)**<br>Gate 3 ensures code is validated in an ephemeral container, enforcing environmental separation before merge. |
| **A.14.2.1** | **Secure Development Policy** | **Engineering SOP (Mandatory)**<br>The SOP is injected into the Knowledge Layer, ensuring security rules are treated as hard constraints. |
| **A.14.2.2** | **Change Control Procedures** | **Commit Registry & Metadata**<br>Every line of code is traceable to a specific `[GATE-STATE]` transition. No "ghost code" is possible. |

## 4. Operational Evidence References
*(Note: These artifacts are defined in the GATE Governance & Evidence Specification)*

* **Segregation Proof:** Git Identity logs showing `author-agent` ≠ `signer-agent`.
* **Security Testing:** `evidence` fields in `chore(<scope>): <description> [GATE-2-PASSED] [<TASK-ID>]` commits containing Static Analysis / Linter logs.