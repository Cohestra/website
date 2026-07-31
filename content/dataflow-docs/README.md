# DataFlow documentation

Updated: 2026-07-10

This directory mirrors the public-facing subset of `cohestra-dataflow/docs/`
rendered at cohestra.dev/docs/dataflow. Scope is deliberately narrow:
architecture, self-hosting, and the connector extension surface — no
internals, contracts, ADRs, roadmap, or audit material.

## Published docs

| Document | Purpose |
| --- | --- |
| [Architecture](ARCHITECTURE.md) | Current runtime, module boundaries, data ownership, and scale seams |
| [Local setup](SETUP.md) | Self-host the full stack locally |
| [GCP deployment](DEPLOYMENT_GCP.md) | Self-host production topology, persistence, secrets, backup |
| [Connectors](CONNECTORS.md) | The exposed extension surface: manifest and coded connectors |

Keep this list in sync with `lib/docs.ts`'s `DOCS` array — a file must exist
here for every entry there, and vice versa.
