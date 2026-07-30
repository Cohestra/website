import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Control Plane Documentation — Cohestra",
  description: "Deploy and operate Apache Flink on Kubernetes with Cohestra Control Plane.",
  alternates: { canonical: "/docs/control-plane" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;
const source = "https://github.com/Cohestra/cohestra-control-plane/tree/main/docs-site/docs";

export default function ControlPlaneDocs() {
  return (
    <main className="docs-shell docs-article-shell">
      <header className="docs-header">
        <Link className="brand" href="/" aria-label="Cohestra home"><span className="brand-mark" aria-hidden="true" /><span>COHESTRA</span></Link>
        <nav aria-label="Documentation navigation"><a href="/docs">All docs</a><a href="/docs/dataflow">DataFlow</a><a aria-current="page" href="/docs/control-plane">Control Plane</a></nav>
        <a className="header-github" href="https://github.com/Cohestra/cohestra-control-plane" target="_blank" rel="noreferrer">Repository <Arrow /></a>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          <a className="docs-back" href="/docs">← All documentation</a>
          <strong>CONTROL PLANE</strong>
          <a href="#overview">Introduction</a>
          <a href="#getting-started">Getting started</a>
          <a href="#rollouts">Controlled rollouts</a>
          <a href="#autoscaling">Autoscaling</a>
          <a href="#sdks">SDKs + MCP</a>
          <a href={source} target="_blank" rel="noreferrer">All source docs <Arrow /></a>
        </aside>

        <article className="docs-article">
          <div className="docs-breadcrumb">DOCS / CONTROL PLANE / INTRODUCTION</div>
          <section id="overview">
            <span className="docs-badge control-badge">APACHE-2.0 · FLINK OPERATIONS</span>
            <h1>Cohestra Control Plane</h1>
            <p className="docs-lede">Open-source deployment management for Apache Flink on any Kubernetes cluster—EKS, GKE, AKS, or on-premises.</p>
            <div className="source-note">Integrated from the current documentation in <a href={source} target="_blank" rel="noreferrer">cohestra-control-plane/docs-site/docs <Arrow /></a></div>
            <div className="docs-feature-grid">
              <div><b>Controlled rollouts</b><p>Savepoint-gated deployments with health checks and automatic rollback.</p></div>
              <div><b>Durable history</b><p>Every deploy, scale, rollback, and savepoint tracked in Temporal.</p></div>
              <div><b>Portable operations</b><p>Run on any conformant Kubernetes cluster and retain state ownership.</p></div>
              <div><b>Operational guardrails</b><p>Freeze namespace mutations during incidents and use idempotent APIs.</p></div>
            </div>
          </section>

          <section id="getting-started">
            <span className="docs-eyebrow">GETTING STARTED</span>
            <h2>Install the control plane.</h2>
            <p>Prerequisites: a conformant Kubernetes cluster, Flink Kubernetes Operator 1.15 or newer, Helm 3, and kubectl configured for the cluster.</p>
            <pre><code>{`helm repo add cohestra https://cohestra-project.github.io/charts
helm install cohestra cohestra/cohestra \\
  --namespace cohestra-system --create-namespace \\
  --set temporal.enabled=true \\
  --set temporal.web.enabled=true

kubectl get pods -n cohestra-system
curl http://localhost:8080/healthz`}</code></pre>
            <p>The installation includes the Cohestra API and Operations Console, a Temporal worker, a bundled Temporal server for trials, and the Temporal Web UI.</p>
          </section>

          <section id="rollouts">
            <span className="docs-eyebrow">FIRST DEPLOYMENT</span>
            <h2>Register, deploy, then let the actor serialize operations.</h2>
            <pre><code>{`curl -X PUT http://localhost:8080/api/v1/deployments/prod/streaming/orders \\
  -H 'Content-Type: application/json' \\
  -d '{"owner":"platform-team","serviceAccount":"flink","nodePool":"default"}'`}</code></pre>
            <ol className="docs-steps">
              <li><span>01</span><div><b>Savepoint</b><p>Capture state before an upgrade.</p></div></li>
              <li><span>02</span><div><b>Apply</b><p>Reconcile the FlinkDeployment through the Kubernetes Operator.</p></div></li>
              <li><span>03</span><div><b>Verify</b><p>Wait for RUNNING and evaluate checkpoint, restart, backpressure, and lag gates.</p></div></li>
              <li><span>04</span><div><b>Promote or roll back</b><p>Commit the version only after health gates pass.</p></div></li>
            </ol>
          </section>

          <section id="autoscaling">
            <span className="docs-eyebrow">CUSTOM AUTOSCALING</span>
            <h2>Your metrics. Your logic. A durable audit trail.</h2>
            <p>SDK autoscalers can read Kafka lag, TaskManager CPU, Prometheus, CloudWatch, Confluent, Datadog, or custom metrics. They evaluate a target parallelism and send the decision through the same deployment actor and rollout workflow.</p>
            <div className="docs-flow"><span>Metric source</span><b>→</b><span>Your autoscaler</span><b>→</b><span>Cohestra API</span><b>→</b><span>DeploymentActor</span></div>
            <p>Run autoscalers as AWS Lambda functions, Kubernetes CronJobs, long-running processes, or CI/CD steps. The SDK checks deployment health, skips no-op decisions, and generates idempotency keys.</p>
          </section>

          <section id="sdks">
            <span className="docs-eyebrow">SDKs + MCP</span>
            <h2>Operate from code or an AI assistant.</h2>
            <div className="docs-link-list">
              <a href="https://github.com/Cohestra/cohestra-control-plane/blob/main/docs-site/docs/sdk/python.md" target="_blank" rel="noreferrer"><b>Python SDK</b><span>Register, deploy, inspect, and autoscale</span><Arrow /></a>
              <a href="https://github.com/Cohestra/cohestra-control-plane/blob/main/docs-site/docs/sdk/go.md" target="_blank" rel="noreferrer"><b>Go SDK</b><span>Typed control from Go services and tooling</span><Arrow /></a>
              <a href="https://github.com/Cohestra/cohestra-control-plane/blob/main/docs-site/docs/sdk/java.md" target="_blank" rel="noreferrer"><b>Java SDK</b><span>Operate deployments from JVM systems</span><Arrow /></a>
              <a href="https://github.com/Cohestra/cohestra-control-plane/blob/main/docs-site/docs/mcp.md" target="_blank" rel="noreferrer"><b>MCP server</b><span>Expose read and lifecycle tools to compatible assistants</span><Arrow /></a>
              <a href="https://github.com/Cohestra/cohestra-control-plane/blob/main/docs-site/docs/api-reference.md" target="_blank" rel="noreferrer"><b>API reference</b><span>REST resources and operation contracts</span><Arrow /></a>
            </div>
          </section>

          <div className="docs-next"><span>OTHER PRODUCT</span><a href="/docs/dataflow"><b>Cohestra DataFlow</b><small>Build and operate durable data pipelines</small><Arrow /></a></div>
        </article>
      </div>
    </main>
  );
}
