# Appendix A: SDLC Governance Mapping

## 1. Scope & Applicability
This appendix maps the **GATE Framework** workflow to standard Software Development Life Cycle (SDLC) phases. It is intended for Engineering Leadership (CTO/VP) and Internal Audit teams to validate that the adversarial agentic workflow satisfies corporate engineering standards.

## 2. Interpretation Boundary
GATE enforces SDLC discipline through **Role-Based Adversarial Verification**. While it automates the mechanics of governance, it does not replace the requirement for a valid **Engineering SOP** (Standard Operating Procedure) to define *what* standards are enforced.

## 3. Control Mapping Table

Only SDLC phases directly supported by GATE artifacts are listed; other governance procedures remain out of scope for this appendix.

| SDLC Phase | Traditional Control | GATE Mechanism | Role Responsible |
| :--- | :--- | :--- | :--- |
| **Requirements** | User Stories / PRD | **Contract Generation**<br>*(Architect consumes User Stories to output executable Test Contracts. The Story remains the intent; the Contract becomes the verification tool.)* | **Architect Agent** |
| **Design Review** | Technical Spec Review | **Gate 1 (Tactical Review)**<br>*(Verifies that the Test Contract fully covers the User Story Acceptance Criteria)* | **Critic Agent** |
| **Development** | Coding / Unit Testing | **Minimalist Implementation**<br>*(Code generation strictly to satisfy the Contract)* | **Developer Agent** |
| **Code Review** | Peer Review / Static Analysis | **Gate 2 (Implementation Review)**<br>*(Mutation Testing — optional — & SOP Audit)* | **Critic Agent** |
| **Testing/QA** | Integration/E2E Tests | **Gate 3 (Integration Gate)**<br>*(Sandbox Execution)* | **Runner Agent** |
| **Release/Deploy** | Change Approval Board (CAB) | **Verified Merge Authority**<br>*(Only the Runner can output `[GATE-3-PASSED]` to trigger deployment)* | **Runner Agent** |

## 4. Operational Evidence References
*(Note: These artifacts are defined in the GATE Governance & Evidence Specification)*

* **Contract Integrity:** `test(<scope>): <description> [CONTRACT-COMPLETE] [<TASK-ID>]` commits prove requirements were formalized before code existed.
* **Review Evidence:** Headers such as `chore(<scope>): <description> [GATE-1-PASSED] [<TASK-ID>]` and `chore(<scope>): <description> [GATE-3-PASSED] [<TASK-ID>]` show that adversarial checks were executed and recorded.

## 5. Residual Risks
* **SOP Quality:** GATE enforces the SOP strictly. If the SOP is weak (e.g., allows weak passwords), GATE will enforce weak security.
* **Human Override Risk:** Use of the `[GATE-OVERRIDE]` protocol bypasses automated verification and transfers responsibility to the human operator.