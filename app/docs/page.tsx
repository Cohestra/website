import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation — Cohestra",
  description: "Documentation for Cohestra DataFlow and Cohestra Control Plane.",
  alternates: { canonical: "/docs" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function DocsHome() {
  return (
    <main className="docs-shell">
      <header className="docs-header">
        <Link className="brand" href="/" aria-label="Cohestra home">
          <span className="brand-mark" aria-hidden="true" />
          <span>COHESTRA</span>
        </Link>
        <nav aria-label="Documentation navigation">
          <Link href="/">Home</Link>
          <a href="/docs/dataflow">DataFlow</a>
          <a href="/docs/control-plane">Control Plane</a>
        </nav>
        <a className="header-github" href="https://github.com/Cohestra" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
      </header>

      <section className="docs-hero">
        <span className="section-kicker">COHESTRA DOCUMENTATION</span>
        <h1>Two products.<br /><em>Two clear paths.</em></h1>
        <p>Choose the product you are working with. These guides are integrated from the documentation maintained with each product&apos;s source code.</p>
      </section>

      <section className="docs-product-grid" aria-label="Product documentation">
        <article className="docs-product dataflow-docs-card">
          <span className="docs-product-number">01 / DATA PIPELINES</span>
          <h2>DataFlow</h2>
          <p>Build, version, run, monitor, and govern durable data pipelines with a visual canvas and an AI-assisted authoring workflow.</p>
          <ul>
            <li>AI pipeline builder and Mermaid round-trip</li>
            <li>Architecture and local setup</li>
            <li>Connectors, lineage, monitoring, analytics, and billing</li>
          </ul>
          <div className="docs-actions">
            <a className="button primary" href="/docs/dataflow">Open DataFlow docs <Arrow /></a>
            <a className="button ghost" href="https://github.com/Cohestra/cohestra-dataflow/tree/main/docs" target="_blank" rel="noreferrer">Source docs <Arrow /></a>
          </div>
        </article>

        <article className="docs-product control-docs-card">
          <span className="docs-product-number">02 / FLINK OPERATIONS</span>
          <h2>Control Plane</h2>
          <p>Deploy and operate stateful Apache Flink workloads on Kubernetes with controlled rollouts, durable history, and custom autoscaling.</p>
          <ul>
            <li>Install and deploy your first Flink job</li>
            <li>Python, Go, and Java SDKs</li>
            <li>Autoscaling, MCP server, and API reference</li>
          </ul>
          <div className="docs-actions">
            <a className="button primary" href="/docs/control-plane">Open Control Plane docs <Arrow /></a>
            <a className="button ghost" href="https://github.com/Cohestra/cohestra-control-plane/tree/main/docs-site/docs" target="_blank" rel="noreferrer">Source docs <Arrow /></a>
          </div>
        </article>
      </section>

      <footer className="docs-footer"><span>cohestra.dev</span><span>Documentation maintained with the source</span><a href="https://github.com/Cohestra" target="_blank" rel="noreferrer">Cohestra on GitHub <Arrow /></a></footer>
    </main>
  );
}
