// Old Sphinx URLs and where they live now. astro.config.mjs turns these into
// redirect pages. `npm run redirects` writes the same list to public/_redirects.

const archive = '/archive/v1.1/';

const oldPages = [
  '/spec/gate-framework-core-specification.html',
  '/spec/gate-framework-governance-and-evidence-specification.html',
  '/spec/appendices/gate-framework-appendix-a-sdlc-governance.html',
  '/spec/appendices/gate-framework-appendix-b-iso-27001.html',
  '/spec/appendices/gate-framework-appendix-c-soc-2.html',
  '/spec/appendices/gate-framework-appendix-d-eu-ai-act.html',
  '/spec/gate-framework-document-index.html',
  '/CHANGELOG.html',
  '/LICENSE.html',
  '/AUTHORS.html',
  '/genindex.html',
  '/search.html',
];
const pages = Object.fromEntries(oldPages.map((path) => [path, archive]));

// sphinx-multiversion published every page under a branch or tag prefix.
const versions = ['main', 'v1.0.0', 'v1.1.0', 'v1.1.1'];

export const legacyRedirects = { ...pages };
for (const version of versions) {
  // Built as /<version>/index.html, so it answers with and without the file name.
  legacyRedirects[`/${version}/`] = version === 'main' ? '/' : archive;
  for (const [from, to] of Object.entries(pages)) {
    legacyRedirects[`/${version}${from}`] = to;
  }
}
