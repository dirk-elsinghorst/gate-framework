# GATE

GATE is a local policy engine for AI agents. It sits outside the agent and checks each tool call before it runs, so if a hidden instruction in an issue or web page fools the agent, GATE can still refuse the call. The program that does this is [`gate-daemon`](https://github.com/dirk-elsinghorst/gate-daemon), and this repository holds the website and docs at [www.gate-framework.org](https://www.gate-framework.org).

To try it (offline, no API key):

```sh
uv tool install gate-daemon && gate demo
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/diagrams/runtime-flow-dark.svg">
  <img alt="Tool calls from an agent harness or gateway go through gate-daemon, which returns a verdict, a signed receipt and metadata-only OpenTelemetry signals." src="site/public/diagrams/runtime-flow-light.svg">
</picture>

## What is in this repository

- [`site/`](site/) is the Astro Starlight site for www.gate-framework.org. Pushes to `main` publish it.
- [`diagrams/`](diagrams/) has the D2 sources. After changing one, run `./scripts/render-diagrams.sh` to rebuild the light and dark SVGs.
- [`spec/`](spec/) is the archived v1.1 specification for software teams, with its compliance appendices. It is kept unchanged as a historical record.
- [`docs/`](docs/) is the old Sphinx setup for that specification. It is no longer published.

The code of `gate-daemon` is in [its own repository](https://github.com/dirk-elsinghorst/gate-daemon), and so are its issues. The reference pages on the site are copied from there at build time, so fix those upstream.

## Preview the site

You need Node 22.23.4 or later.

```sh
cd site && npm install && npm run dev
```

## License

[Apache-2.0](LICENSE), provided as is and without warranty. See also [`NOTICE`](NOTICE).

GATE and its documents do not certify or establish compliance with any law or standard. The project was developed independently and outside of any employer duties, and no employer endorsement is expressed or implied.
