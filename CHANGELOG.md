# Changelog

All notable changes to this project will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.1.1] - 2026-11-29
Non-normative documentation release. No changes to the Layer 1–3 specifications under `spec/`.

### Added
- Bridge callout on the documentation homepage and in `README.md` pointing to the active runtime implementation, [`gate-daemon` v0.2.2](https://github.com/dirk-elsinghorst/gate-daemon/releases/tag/v0.2.2) (Apache-2.0).
- Framing note identifying the v1.1.x documents as the Foundational Specification (SDLC Governance & Regulatory Mappings).

## [v1.1.0] - 2026-02-04
### Added
- Architectural diagram ([gate_control_plane_v1.png](cci:7://file:///d:/projects/gate-framework/spec/images/gate_control_plane_v1.png:0:0-0:0)) embedded in the core specification to illustrate the control plane feedback loop.
- Explicit “Control Plane” guidance in the Knowledge Layer, clarifying how trace history feeds future runs.
- Extended Architect role description to cover non-code artifacts, allowed data/tools, and SLO constraints.
- Council-of-Critics model (including the Blinded Security Critic) to highlight the security posture of adversarial review.
- Mandatory `[TASK-ID]` in the commit header so audit artifacts chain back to the originating request.
- “Hybrid Verification Model” core principle to explain how deterministic contracts pair with adversarial checks.

### Changed
- Reordered control-mapping tables (SDLC, ISO 27001, SOC 2, EU AI Act) to match official numbering.
- Standardized placeholder syntax (`<TASK-ID>`, `<scope>`, `<description>`) across specs and appendices.
- Flagged Mutation Testing as optional wherever it’s referenced outside the core spec narrative.
- Added scope notes to each appendix to state that only controls with direct GATE evidence are covered.
- Updated the document index introduction to remove the old version label and reflect the current doc set.

### Fixed
- Aligned oversight log examples and governance reset rules with the new placeholder syntax.

## [v1.0.0] - 2026-01-08
### Added
- Initial public release of the GATE Framework specifications.
