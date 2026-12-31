// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { legacyRedirects } from './src/data/legacy-redirects.mjs';

export default defineConfig({
  site: 'https://www.gate-framework.org',
  redirects: legacyRedirects,
  integrations: [
    starlight({
      title: 'GATE',
      description:
        'A local runtime policy engine for AI agents, with argument origin tracking and signed audit receipts.',
      customCss: ['./src/styles/custom.css'],
      social: [
        {
          icon: 'github',
          label: 'gate-daemon on GitHub',
          href: 'https://github.com/dirk-elsinghorst/gate-daemon',
        },
      ],
      editLink: { baseUrl: 'https://github.com/dirk-elsinghorst/gate-framework/edit/main/site/' },
      expressiveCode: {
        themes: ['vitesse-dark', 'vitesse-light'],
        defaultProps: { frame: 'none' },
        styleOverrides: {
          borderColor: 'var(--sl-color-hairline)',
          borderRadius: '3px',
          frames: { shadowColor: 'transparent' },
        },
      },
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Overview', link: '/' },
            'runtime/quickstart',
            'runtime/howto',
            'runtime/faq',
            'architecture',
            'governance',
          ],
        },
        {
          label: 'gate-daemon reference',
          items: ['runtime/cli', 'runtime/policy', 'runtime/integrations', 'runtime/spec'],
        },
      ],
    }),
  ],
});
