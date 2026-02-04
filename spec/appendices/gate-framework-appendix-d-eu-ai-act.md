# Appendix D: EU AI Act Governance Mapping

## 1. Scope & Applicability
This appendix addresses the **EU AI Act** requirements for High-Risk AI Systems (HRAIS) and General Purpose AI (GPAI) models, specifically focusing on transparency, oversight, and accuracy.

## 2. Interpretation Boundary
GATE is an **architectural pattern for compliance**. Implementing GATE does not automatically grant CE marking or regulatory approval. It provides the **technical artifacts** necessary to demonstrate conformity assessment.

## 3. Control Mapping Table (EU AI Act)

Only EU AI Act articles where GATE provides direct, auditable support are included; all other regulatory obligations must be met through external controls.

| Article | Requirement | GATE Support Mechanism |
| :--- | :--- | :--- |
| **Art. 10** | **Data Governance** | **Active RAG (Knowledge Layer)**<br>The Knowledge Layer governs inference-time contextual inputs (e.g., repositories, tickets, documentation) supplied to the model during execution. It does not assert control over base model training datasets. This mechanism supports organizational data governance by constraining operational context, not by managing model training data. |
| **Art. 13** | **Transparency** | **Symbolic Logic Foundation**<br>By enforcing a "Contract-First" approach, GATE ensures the AI's "intent" is captured in readable Tests, making the system logic interpretable (unlike "Black Box" prompting). |
| **Art. 14** | **Human Oversight** | **Human-Agent Parity & Break Glass**<br>GATE explicitly allows humans to assume any Agent Role. The `[GATE-OVERRIDE]` protocol provides a designated mechanism for human intervention. |
| **Art. 15** | **Accuracy, Robustness, & Security** | **Adversarial Gates (1, 2, 3)**<br>Robustness is not assumed; it is tested via Mutation Testing (Gate 2, optional) and Sandbox Execution (Gate 3) before deployment. |

## 4. Operational Evidence References
*(Note: These artifacts are defined in the GATE Governance & Evidence Specification)*

* **Oversight Logs:** `chore(<scope>): <description> [GATE-OVERRIDE] [<TASK-ID>]` commits explicitly document instances of human intervention.
* **Robustness Metrics:** `evidence` fields containing Mutation Scores provide quantitative proof of the system's resistance to errors.