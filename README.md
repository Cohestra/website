# cohestra.dev

The organization website for [Cohestra](https://github.com/Cohestra). Cohestra's
one MVP product is **DataFlow** — a visual, durable data pipeline platform with
AI-assisted authoring, powered by Go and Temporal.

Cohestra Control Plane (open-source Apache Flink deployment management) lives in
the same GitHub org but is developed and documented independently; it isn't
featured on this site.

## Routes

- `/` — DataFlow marketing homepage
- `/docs` — documentation hub
- `/docs/dataflow` — DataFlow documentation index
- `/docs/dataflow/[slug]` — individual doc pages, rendered from the docs kept
  in `content/dataflow-docs/`, sourced from
  [cohestra-dataflow/docs](https://github.com/Cohestra/cohestra-dataflow/tree/main/docs)

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
npm run build
npm test
```

The site is built with Next.js-compatible Vinext and deployed through OpenAI
Sites. Doc content is vendored into `content/dataflow-docs/` and rendered with
`marked`; refresh those files when the source docs in cohestra-dataflow change.
