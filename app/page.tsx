"use client";

import { useState } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;

const GithubMark = () => (
  <span className="github-mark" aria-hidden="true">GH</span>
);

const dataflowFrames = [
  {
    src: "/dataflow-ai-builder.png",
    title: "Build with AI",
    detail: "Describe the outcome. DataFlow drafts the pipeline on the real canvas.",
    alt: "Actual DataFlow interface with the Build with AI pipeline assistant open",
  },
  {
    src: "/dataflow-canvas.png",
    title: "Compose visually",
    detail: "Connect sources, transforms, and destinations as a versioned graph.",
    alt: "Actual DataFlow visual pipeline editor showing an Amazon S3 transform pipeline",
  },
  {
    src: "/dataflow-lifecycle.png",
    title: "Promote with gates",
    detail: "Move pipelines from draft to integration and production with evidence.",
    alt: "Actual populated DataFlow lifecycle screen with draft and integration pipelines",
  },
  {
    src: "/dataflow-all-runs.png",
    title: "Inspect every run",
    detail: "Search durable run history and see completed and failed executions.",
    alt: "Actual populated DataFlow run history with completed and failed executions",
  },
  {
    src: "/dataflow-monitoring.png",
    title: "Monitor SLOs",
    detail: "Track reliability, failures, latency, quality rejects, and SLO breaches.",
    alt: "Actual populated DataFlow monitoring screen with run, success, failure, latency, SLO, and quality metrics",
  },
  {
    src: "/dataflow-lineage.png",
    title: "Trace lineage",
    detail: "Follow the runtime graph across active pipelines and recent executions.",
    alt: "Actual populated DataFlow runtime lineage graph and run table",
  },
  {
    src: "/dataflow-connectors.png",
    title: "Connect the estate",
    detail: "Configure databases, CDC, object stores, streams, APIs, and lakehouse tables.",
    alt: "Actual DataFlow connector catalog showing active PostgreSQL, MongoDB, and Amazon S3 services",
  },
  {
    src: "/dataflow-analytics.png",
    title: "Explore outcomes",
    detail: "Open materialized datasets, inspect rows, and build operational dashboards.",
    alt: "Actual populated DataFlow analytics dataset with one hundred materialized rows",
  },
  {
    src: "/dataflow-billing.png",
    title: "Understand usage",
    detail: "Keep execution usage, purchased capacity, and add-ons visible.",
    alt: "Actual populated DataFlow billing screen showing execution usage and capacity",
  },
];

export default function Home() {
  const [filmPlaying, setFilmPlaying] = useState(true);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Cohestra home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>COHESTRA</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#products">Products</a>
          <a href="/docs">Docs</a>
          <a href="#architecture">How it works</a>
          <a href="#open-source">Open source</a>
        </nav>
        <a className="header-github" href="https://github.com/Cohestra" target="_blank" rel="noreferrer">
          <GithubMark /> Organization <Arrow />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Open-source data infrastructure</div>
          <h1>Open data systems.<br /><em>Built to move.</em></h1>
          <p>
            Cohestra builds two independent products for the full data journey—from
            visual, durable pipelines to safe Flink operations on any Kubernetes cluster.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#products">Explore the products <span aria-hidden="true">↓</span></a>
            <a className="button ghost" href="https://github.com/Cohestra" target="_blank" rel="noreferrer">
              <GithubMark /> View on GitHub
            </a>
          </div>
          <div className="open-core-note">
            <span className="pulse-dot" /> Apache-2.0 open source · built in public
          </div>
        </div>

        <div className={`dataflow-film ${filmPlaying ? "" : "paused"}`} aria-label="Animated product film made from the actual Cohestra DataFlow interface">
          <div className="reel-topbar">
            <span><i className="live-dot" /> DATAFLOW / PRODUCT FILM</span>
            <span>ACTUAL PRODUCT INTERFACE · POPULATED DATA</span>
            <span className="reel-control">
              01:12
              <button type="button" onClick={() => setFilmPlaying((playing) => !playing)} aria-label={filmPlaying ? "Pause DataFlow film" : "Play DataFlow film"}>
                {filmPlaying ? "Ⅱ" : "▶"}
              </button>
            </span>
          </div>
          <div className="dataflow-film-stage">
            {dataflowFrames.map((frame, index) => (
              <figure className={`dataflow-frame frame-${index + 1}`} key={frame.src}>
                {/* These are intentionally unoptimized evidence captures; image rewriting would soften UI text. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={frame.src} alt={frame.alt} />
                <figcaption>
                  <span>{String(index + 1).padStart(2, "0")} / {String(dataflowFrames.length).padStart(2, "0")}</span>
                  <div><strong>{frame.title}</strong><small>{frame.detail}</small></div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="film-feature-rail" aria-label="DataFlow features in the film">
            <span>AI BUILDER</span><span>CANVAS</span><span>LIFECYCLE</span><span>RUNS</span>
            <span>MONITORING + SLO</span><span>LINEAGE</span><span>CONNECTORS</span><span>ANALYTICS</span><span>BILLING</span>
          </div>
          <div className="reel-progress"><span /></div>
        </div>
      </section>

      <section className="control-feature" id="control-plane">
        <div className="control-feature-copy">
          <span className="section-kicker">PRODUCT 02 · INDEPENDENT</span>
          <h2>Cohestra<br />Control Plane</h2>
          <p>Open-source deployment management for Apache Flink on any Kubernetes cluster. Install it, operate it, and extend it without adopting DataFlow.</p>
          <div className="control-links">
            <a className="button primary" href="/docs/control-plane">Control Plane docs <Arrow /></a>
            <a className="button ghost" href="https://github.com/Cohestra/cohestra-control-plane" target="_blank" rel="noreferrer"><GithubMark /> GitHub</a>
          </div>
        </div>
        <div className="control-console" aria-label="Cohestra Control Plane deployment console preview">
          <div className="console-topline"><span>COHESTRA CONTROL PLANE</span><span><i /> CLUSTER HEALTHY</span></div>
          <div className="console-heading"><div><small>DEPLOYMENT</small><strong>prod / streaming / orders</strong></div><span className="running-pill"><i /> Running</span></div>
          <div className="console-metrics">
            <div><small>PARALLELISM</small><b>32</b><span>target 32</span></div>
            <div><small>CHECKPOINT</small><b>12s</b><span>stable</span></div>
            <div><small>RESTARTS</small><b>0</b><span>24 hours</span></div>
          </div>
          <div className="console-rollout">
            <div><span /><i /><i /><i /><i /></div>
            <ol><li>Savepoint</li><li>Deploy</li><li>Health gate</li><li>Live</li></ol>
          </div>
          <div className="console-log"><span>14:32:08</span><b>Rollout complete</b><em>version orders@sha256:9f42</em></div>
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-intro">
          <span className="section-kicker">TWO PRODUCTS · ONE ORGANIZATION</span>
          <h2>Two focused products.<br />Each stands on its own.</h2>
          <p>
            DataFlow is a visual data pipeline platform. Control Plane manages Apache Flink deployments.
            They solve different problems and have separate documentation, releases, and repositories.
          </p>
        </div>

        <div className="product-grid">
          <article className="product-card dataflow-card">
            <div className="card-number">01</div>
            <div className="card-title-row"><span className="product-glyph flow-glyph" aria-hidden="true">DF</span><h3>Cohestra DataFlow</h3></div>
            <p className="card-lede">A visual, durable data pipeline platform powered by Go and Temporal.</p>
            <ul>
              <li><span /> Visual DAG builder with versioned pipelines</li>
              <li><span /> Connectors, data contracts, lineage, and quality</li>
              <li><span /> Retries, backfills, schedules, and lifecycle promotion</li>
            </ul>
            <div className="relationship-note"><i /> Independent product · Apache-2.0 open core</div>
            <div className="card-actions">
              <a href="/docs/dataflow">Read the docs <Arrow /></a>
              <a href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer"><GithubMark /> GitHub</a>
            </div>
          </article>

          <article className="product-card control-card">
            <div className="card-number">02</div>
            <div className="card-title-row"><span className="product-glyph control-glyph" aria-hidden="true">CP</span><h3>Cohestra Control Plane</h3></div>
            <p className="card-lede">Open-source deployment management for Apache Flink on any Kubernetes cluster.</p>
            <ul>
              <li><span /> Savepoint-gated rollouts and automatic rollback</li>
              <li><span /> Custom autoscaling with Python, Go, and Java SDKs</li>
              <li><span /> Durable history, guardrails, and incident freeze</li>
            </ul>
            <div className="relationship-note"><i /> Independent product · Apache-2.0 licensed</div>
            <div className="card-actions">
              <a href="/docs/control-plane">Read the docs <Arrow /></a>
              <a href="https://github.com/Cohestra/cohestra-control-plane" target="_blank" rel="noreferrer"><GithubMark /> GitHub</a>
            </div>
          </article>
        </div>
      </section>

      <section className="architecture" id="architecture">
        <div className="architecture-copy">
          <span className="section-kicker">SEPARATE BY DESIGN</span>
          <h2>Different jobs. Clear boundaries.</h2>
          <p>Choose the product that matches the system you need to build. Neither product requires the other.</p>
        </div>
        <ol className="system-steps">
          <li><span>DF</span><div><b>Compose pipelines</b><small>Visual DAGs and connectors</small></div></li>
          <li><span>DF</span><div><b>Run durably</b><small>Versions, retries, and backfills</small></div></li>
          <li><span>CP</span><div><b>Deploy Flink</b><small>Savepoint-gated rollouts</small></div></li>
          <li><span>CP</span><div><b>Operate safely</b><small>Autoscaling and rollback</small></div></li>
        </ol>
      </section>

      <section className="open-source" id="open-source">
        <div>
          <span className="section-kicker">OPEN BY DEFAULT</span>
          <h2>Infrastructure you can inspect, extend, and own.</h2>
        </div>
        <div className="open-source-copy">
          <p>Both Cohestra products are developed in public with transparent architecture, roadmaps, and contribution paths.</p>
          <a className="button light" href="https://github.com/Cohestra" target="_blank" rel="noreferrer">Visit Cohestra on GitHub <Arrow /></a>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span>COHESTRA</span>
        </a>
        <p>Open-source data infrastructure for systems that move.</p>
        <div><a href="/docs/dataflow">DataFlow docs</a><a href="/docs/control-plane">Control Plane docs</a><a href="https://github.com/Cohestra" target="_blank" rel="noreferrer">GitHub</a></div>
        <small>© 2026 Cohestra Contributors · Apache-2.0 Licensed</small>
      </footer>
    </main>
  );
}
