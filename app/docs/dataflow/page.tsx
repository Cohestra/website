import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DataFlow Documentation — Cohestra",
  description: "Build and operate durable data pipelines with Cohestra DataFlow.",
  alternates: { canonical: "/docs/dataflow" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;

const source = "https://github.com/Cohestra/cohestra-dataflow/tree/main/docs";

export default function DataFlowDocs() {
  return (
    <main className="docs-shell docs-article-shell">
      <header className="docs-header">
        <Link className="brand" href="/" aria-label="Cohestra home"><span className="brand-mark" aria-hidden="true" /><span>COHESTRA</span></Link>
        <nav aria-label="Documentation navigation"><a href="/docs">All docs</a><a aria-current="page" href="/docs/dataflow">DataFlow</a><a href="/docs/control-plane">Control Plane</a></nav>
        <a className="header-github" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">Repository <Arrow /></a>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          <a className="docs-back" href="/docs">← All documentation</a>
          <strong>DATAFLOW</strong>
          <a href="#overview">Overview</a>
          <a href="#ai-builder">AI Builder</a>
          <a href="#features">Product surface</a>
          <a href="#architecture">Architecture</a>
          <a href="#connectors">Connectors</a>
          <a href="#local-setup">Local setup</a>
          <a href={source} target="_blank" rel="noreferrer">All source docs <Arrow /></a>
        </aside>

        <article className="docs-article">
          <div className="docs-breadcrumb">DOCS / DATAFLOW / OVERVIEW</div>
          <section id="overview">
            <span className="docs-badge dataflow-badge">DATA PIPELINE PLATFORM</span>
            <h1>Cohestra DataFlow</h1>
            <p className="docs-lede">A visual, durable data pipeline platform. Define pipelines as versioned DAGs, execute them through Temporal, and follow operations across runs, monitoring, lineage, analytics, and usage.</p>
            <div className="source-note">Integrated from the current documentation in <a href={source} target="_blank" rel="noreferrer">cohestra-dataflow/docs <Arrow /></a></div>
          </section>

          <section id="ai-builder">
            <span className="docs-eyebrow">MVP · AI AUTHORING</span>
            <h2>Describe the pipeline. Edit the result.</h2>
            <p>The AI Builder turns a plain-language request into an editable Mermaid diagram and a live canvas. It uses a local Ollama model, so no external API key is required and prompts stay on your infrastructure.</p>
            <div className="docs-flow" aria-label="AI Builder data flow"><span>Natural-language prompt</span><b>→</b><span>Catalog-aware generation</span><b>→</b><span>Validated DAG</span><b>→</b><span>Mermaid + canvas</span></div>
            <p>The live connector catalog constrains generation to installed connectors. The API validates the result as a well-formed DAG, allows one repair pass, and keeps nodes and edges authoritative while regenerating Mermaid from the definition.</p>
            <pre><code>{`# The local Helm release includes Ollama
./scripts/bootstrap.sh

# Default local model
OLLAMA_MODEL=llama3.2:3b`}</code></pre>
          </section>

          <section id="features">
            <span className="docs-eyebrow">PRODUCT SURFACE</span>
            <h2>From first draft to production evidence.</h2>
            <div className="docs-feature-grid">
              <div><b>Canvas</b><p>Compose sources, transforms, and destinations as a visual DAG.</p></div>
              <div><b>Lifecycle</b><p>Promote immutable versions from draft to integration and production.</p></div>
              <div><b>Runs</b><p>Search durable execution history, failures, retries, and backfills.</p></div>
              <div><b>Monitoring + SLO</b><p>Track success, failure, latency, quality rejects, and SLO breaches.</p></div>
              <div><b>Lineage</b><p>Inspect runtime and architectural lineage plus version-derived changes.</p></div>
              <div><b>Analytics + billing</b><p>Explore materialized datasets and keep execution usage visible.</p></div>
            </div>
          </section>

          <section id="architecture">
            <span className="docs-eyebrow">ARCHITECTURE</span>
            <h2>A modular monolith with explicit seams.</h2>
            <p>DataFlow uses separately deployable processes without splitting the first product into networked microservices. One Go module builds the API, deterministic Temporal workflow worker, and connector-facing activity worker.</p>
            <div className="docs-stack"><span>React web app</span><b>→</b><span>Go API</span><b>→</b><span>PostgreSQL · Redis · Temporal · ClickHouse</span><b>→</b><span>Workflow + activity workers</span></div>
            <ul>
              <li><strong>PostgreSQL</strong> is the system of record for tenants, versions, executions, checkpoints, entitlements, and audit events.</li>
              <li><strong>Temporal</strong> owns workflow history, retries, timers, signals, and orchestration state.</li>
              <li><strong>ClickHouse</strong> is a derived analytics store; Redis carries rate limits and event-stream delivery.</li>
            </ul>
          </section>

          <section id="connectors">
            <span className="docs-eyebrow">CONNECTORS</span>
            <h2>Manifest when possible. Code when necessary.</h2>
            <p>Manifest connectors are JSON-only plugins for REST and HTTP sources with cursor, page, or offset pagination and optional watermarks. Coded connectors cover OAuth, change feeds, GraphQL, and SDK-based authentication.</p>
            <pre><code>{`{
  "activityType": "rest.acme.fetch",
  "label": "Acme REST",
  "kind": "source",
  "url": "https://api.example.com/items",
  "method": "GET"
}`}</code></pre>
            <p>A registered connector feeds worker dispatch, the API catalog, canvas palette, and AI Builder from the same source.</p>
          </section>

          <section id="local-setup">
            <span className="docs-eyebrow">LOCAL SETUP</span>
            <h2>Run the complete local stack.</h2>
            <p>Use Docker Desktop with at least 8 GB RAM and 4 CPUs, Node.js 20+, the repository&apos;s Go version, Kind, kubectl, and Helm.</p>
            <pre><code>{`./scripts/bootstrap.sh
./scripts/smoke-test.sh

# Web UI
open http://localhost:3002`}</code></pre>
          </section>

          <div className="docs-next"><span>NEXT PRODUCT</span><a href="/docs/control-plane"><b>Cohestra Control Plane</b><small>Operate Apache Flink on Kubernetes</small><Arrow /></a></div>
        </article>
      </div>
    </main>
  );
}
