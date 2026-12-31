// Copies the gate-daemon docs for the tag in daemon-version.json into the site.
// If a file cannot be fetched, the copy already on disk for that tag is kept.
// Without one, a short page linking to GitHub is written, so a build never
// fails because the network is down. Set GATE_DOCS_OFFLINE=1 to skip fetching.
// The deploy workflow sets GATE_DOCS_REQUIRED=1, which fails instead of writing
// that short page.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const site = new URL('../', import.meta.url);
const { tag } = JSON.parse(await readFile(new URL('daemon-version.json', site), 'utf8'));
if (!/^v\d+\.\d+\.\d+$/.test(tag)) throw new Error(`daemon-version.json: bad tag "${tag}"`);

const repo = 'https://github.com/dirk-elsinghorst/gate-daemon';
const raw = `https://raw.githubusercontent.com/dirk-elsinghorst/gate-daemon/${tag}`;
const outDir = new URL('src/content/docs/runtime/', site);

const docs = [
  {
    source: 'docs/HOWTO.md',
    slug: 'howto',
    title: 'How-To Recipes',
    description: 'Copy-pasteable recipes: rollout, secrets, CEL limits, probes, MCP, teams, recovery.',
  },
  {
    source: 'docs/FAQ.md',
    slug: 'faq',
    title: 'FAQ',
    description: 'How GATE differs from a blocklist, what leaves your machine, and its limits.',
  },
  {
    source: 'docs/CLI.md',
    slug: 'cli',
    title: 'CLI Reference',
    description: 'Every gate command, flag, exit code and environment variable.',
  },
  {
    source: 'docs/POLICY.md',
    slug: 'policy',
    title: 'Policy Guide',
    description: 'How to write, lock and roll out a gate.yaml policy.',
  },
  {
    source: 'docs/INTEGRATIONS.md',
    slug: 'integrations',
    title: 'Integrations',
    description: 'Claude Code, Gemini CLI, MCP gateways, AuthZEN, OpenTelemetry and OS services.',
  },
  {
    source: 'SPEC.md',
    slug: 'spec',
    title: 'Technical Spec',
    description: 'The full behavioral contract of gate-daemon.',
  },
];

/** Point a relative link in an upstream file at this site, or at GitHub. */
function rewriteTarget(target, source) {
  const [path, hash = ''] = target.split('#');
  const anchor = hash ? `#${hash}` : '';
  const resolved = new URL(path, `https://repo.invalid/${source}`).pathname.slice(1);
  const page = docs.find((doc) => doc.source === resolved);
  if (page) return `/runtime/${page.slug}/${anchor}`;
  return `${repo}/${resolved.endsWith('/') ? 'tree' : 'blob'}/${tag}/${resolved}${anchor}`;
}

/** Rewrite relative Markdown links, leaving fenced code alone. */
function rewriteLinks(markdown, source) {
  let fence = null;
  return markdown
    .split('\n')
    .map((line) => {
      const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
      if (mark && !fence) fence = mark;
      else if (mark && line.trim() === mark && mark.startsWith(fence)) fence = null;
      if (fence || mark) return line;
      return line.replace(
        /\]\(((?:\.{1,2}\/)*[\w-][\w./-]*(?:#[\w-]+)?)\)/g,
        (_, target) => `](${rewriteTarget(target, source)})`,
      );
    })
    .join('\n');
}

function page({ source, title, description }, body) {
  return `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
editUrl: ${repo}/blob/${tag}/${source}
---

${marker(source)}

${body.trim()}
`;
}

const marker = (source) => `<!-- synced from gate-daemon ${tag} ${source} -->`;

async function fetchDoc(source) {
  if (process.env.GATE_DOCS_OFFLINE === '1') throw new Error('offline mode');
  const response = await fetch(`${raw}/${source}`, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

await mkdir(outDir, { recursive: true });
await Promise.all(
  docs.map(async (doc) => {
    const file = new URL(`${doc.slug}.md`, outDir);
    const link = `${repo}/blob/${tag}/${doc.source}`;
    try {
      const upstream = (await fetchDoc(doc.source)).replace(/^\uFEFF?# .*\n/, '');
      const intro = `From [\`${doc.source}\`](${link}) in gate-daemon \`${tag}\`.`;
      await writeFile(file, page(doc, `${intro}\n\n${rewriteLinks(upstream, doc.source)}`));
      console.log(`sync-daemon-docs: ${doc.source} fetched (${tag})`);
    } catch (error) {
      const existing = await readFile(file, 'utf8').catch(() => '');
      if (existing.includes(marker(doc.source))) {
        console.warn(`sync-daemon-docs: ${doc.source} kept existing copy (${error.message})`);
        return;
      }
      if (process.env.GATE_DOCS_REQUIRED === '1') {
        throw new Error(`sync-daemon-docs: ${doc.source} at ${tag} is required but was not fetched`, {
          cause: error,
        });
      }
      const stub = `This page is copied from the gate-daemon repository when the site is built, and the copy was not available for this build. Read [\`${doc.source}\` at \`${tag}\` on GitHub](${link}).`;
      // No marker, so that a later offline run does not mistake a stub for a copy.
      await writeFile(file, page(doc, stub).replace(`${marker(doc.source)}\n\n`, ''));
      console.warn(`sync-daemon-docs: ${doc.source} stubbed (${error.message})`);
    }
  }),
);
