# cohestra.dev

The organization website for [Cohestra](https://github.com/Cohestra), bringing
two independent products into one home:

- **Cohestra DataFlow** — visual, durable data pipelines with AI-assisted authoring.
- **Cohestra Control Plane** — open-source Apache Flink deployment management for Kubernetes.

The site includes an animated DataFlow product film made from the real product
interface and integrated documentation sourced from each product repository.

## Routes

- `/` — organization homepage
- `/docs` — documentation hub
- `/docs/dataflow` — DataFlow documentation
- `/docs/control-plane` — Control Plane documentation

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
npm run build
npm test
```

The site is built with Next.js-compatible Vinext and deployed through OpenAI
Sites. Product documentation remains maintained with the source in
[cohestra-dataflow](https://github.com/Cohestra/cohestra-dataflow/tree/main/docs)
and [cohestra-control-plane](https://github.com/Cohestra/cohestra-control-plane/tree/main/docs-site/docs).
