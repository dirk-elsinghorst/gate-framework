// Old Sphinx URLs and where they live now. astro.config.mjs turns these into
// redirect pages. `npm run redirects` writes the same list to public/_redirects.

const pages = {
  '/spec/gate-framework-core-specification.html': '/archive/v1.1/core-specification/',
  '/spec/gate-framework-governance-and-evidence-specification.html':
    '/archive/v1.1/governance-and-evidence/',
  '/spec/appendices/gate-framework-appendix-a-sdlc-governance.html':
    '/archive/v1.1/appendix-a-sdlc/',
  '/spec/appendices/gate-framework-appendix-b-iso-27001.html':
    '/archive/v1.1/appendix-b-iso-27001/',
  '/spec/appendices/gate-framework-appendix-c-soc-2.html': '/archive/v1.1/appendix-c-soc-2/',
  '/spec/appendices/gate-framework-appendix-d-eu-ai-act.html':
    '/archive/v1.1/appendix-d-eu-ai-act/',
  '/spec/gate-framework-document-index.html': '/archive/v1.1/',
  '/CHANGELOG.html': '/archive/v1.1/',
  '/LICENSE.html': '/archive/v1.1/',
  '/AUTHORS.html': '/archive/v1.1/',
  '/genindex.html': '/archive/v1.1/',
  '/search.html': '/archive/v1.1/',
};

// sphinx-multiversion published every page under a branch or tag prefix.
const versions = ['main', 'v1.0.0', 'v1.1.0', 'v1.1.1'];

export const legacyRedirects = { ...pages };
for (const version of versions) {
  // Built as /<version>/index.html, so it answers with and without the file name.
  legacyRedirects[`/${version}/`] = version === 'main' ? '/' : '/archive/v1.1/';
  for (const [from, to] of Object.entries(pages)) {
    legacyRedirects[`/${version}${from}`] = to;
  }
}
