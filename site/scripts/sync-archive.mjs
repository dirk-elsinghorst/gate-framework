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

${body.trim()}
`,
  );
}
console.log(`sync-archive: ${docs.length} documents from spec/`);
