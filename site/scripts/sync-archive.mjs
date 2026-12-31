// Renders ../spec/*.md under /archive/v1.1/. Only reads spec/, never writes to it.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const site = new URL('../', import.meta.url);
const spec = new URL('../spec/', site);
const outDir = new URL('src/content/docs/archive/v1.1/', site);
const assets = new URL('public/archive-assets/', site);
const blob = 'https://github.com/dirk-elsinghorst/gate-framework/blob/main/spec';

const docs = [
  ['gate-framework-core-specification.md', 'core-specification', 'Core Specification'],
  [
    'gate-framework-governance-and-evidence-specification.md',
    'governance-and-evidence',
    'Governance & Evidence Specification',
  ],
  ['appendices/gate-framework-appendix-a-sdlc-governance.md', 'appendix-a-sdlc', 'Appendix A: SDLC Governance'],
  ['appendices/gate-framework-appendix-b-iso-27001.md', 'appendix-b-iso-27001', 'Appendix B: ISO 27001'],
  ['appendices/gate-framework-appendix-c-soc-2.md', 'appendix-c-soc-2', 'Appendix C: SOC 2'],
  ['appendices/gate-framework-appendix-d-eu-ai-act.md', 'appendix-d-eu-ai-act', 'Appendix D: EU AI Act'],
];

// Shown above every archived page. Readers often arrive on an appendix directly
// and never see the disclaimer in the Core Specification.
const notice = `:::caution[Not legal or audit advice]
This is a historical document, kept for reference and not updated. It describes how the v1.1.x workflow was meant to support certain governance goals. Using GATE does not establish compliance with any law or standard, and it does not replace a certification, an audit or a conformity assessment. Where the text says that GATE "ensures", "proves" or "guarantees" something, read that as a design goal and not as a promise of a result.

The document is provided "as is", without warranty. The [full disclaimer](/archive/v1.1/core-specification/) is at the start of the Core Specification. GATE is not affiliated with or endorsed by the organizations whose standards or laws are mentioned.`;
const notes = {
  'governance-and-evidence':
    'The references in this document to proving compliance with a standard or with the EU AI Act describe records that may support an assessment. They are not proof of compliance.',
  'appendix-b-iso-27001':
    'The mapping uses the 2013 edition of ISO/IEC 27001, which has been replaced by the 2022 edition with different control numbers.',
  'appendix-c-soc-2':
    'Whether any record is sufficient for a SOC 2 report is for your independent auditor to decide.',
  'appendix-d-eu-ai-act':
    'The mapping is an interpretation and does not follow later changes to the EU AI Act. It covers parts of four articles only. The records described here are not sufficient for a conformity assessment, and whether and how the Act applies to your system needs its own legal review.',
};

await mkdir(outDir, { recursive: true });
await mkdir(assets, { recursive: true });
await copyFile(
  new URL('images/gate_control_plane_v1.png', spec),
  new URL('gate_control_plane_v1.png', assets),
);

for (const [source, slug, title] of docs) {
  const body = (await readFile(new URL(source, spec), 'utf8'))
    .replace(/^# .*\r?\n/, '')
    .replaceAll('](images/', '](/archive-assets/')
    // The one Mermaid chart is pre-rendered, so the site ships no Mermaid runtime.
    .replace(
      /```\{mermaid\}\r?\n[\s\S]*?```/,
      `[![GATE v1.1 workflow, from contract through gates 1 to 3 to merged code](/archive-assets/core-workflow.svg)](/archive-assets/core-workflow.svg)`,
    );
  await writeFile(
    new URL(`${slug}.md`, outDir),
    `---
title: ${JSON.stringify(title)}
slug: archive/v1.1/${slug}
description: ${JSON.stringify(`GATE v1.1.x archive: ${title}.`)}
editUrl: false
---

*Archived v1.1.x document. The source is [\`spec/${source}\`](${blob}/${source}). For current work, see the [v2.0 architecture](/architecture/).*

${notice}${notes[slug] ? `\n\n${notes[slug]}` : ''}
:::

${body.trim()}
`,
  );
}
console.log(`sync-archive: ${docs.length} documents from spec/`);
