# DataFlow architecture

DataFlow keeps the user experience, durable orchestration, connector runtime,
and data stores as clear operational layers. The API and workers are separate
processes, but share one Go codebase and versioned contracts.

## Runtime at a glance

<div class="architecture-visual" role="img" aria-label="A browser uses the React web application, which calls the Go API. The API coordinates PostgreSQL, Redis, Temporal, and ClickHouse. Temporal dispatches workflow and activity workers, which read from sources and write to sinks and encrypted payload storage.">
  <div class="architecture-tier">
    <b>Experience and API</b>
    <div class="architecture-flow">
      <div class="architecture-node"><strong>Browser</strong><small>pipeline canvas and operations</small></div>
      <div class="architecture-arrow">→</div>
      <div class="architecture-node"><strong>React web app</strong><small>served through nginx</small></div>
      <div class="architecture-arrow">→</div>
      <div class="architecture-node accent"><strong>Go API</strong><small>identity, catalog, runs, lineage</small></div>
    </div>
  </div>
  <div class="architecture-down">↓ coordinates</div>
  <div class="architecture-tier">
    <b>State and orchestration</b>
    <div class="architecture-grid">
      <div class="architecture-node"><strong>PostgreSQL</strong><small>metadata and tenant state</small></div>
      <div class="architecture-node"><strong>Redis</strong><small>rate limits and events</small></div>
      <div class="architecture-node accent"><strong>Temporal</strong><small>history, queues, retries</small></div>
      <div class="architecture-node"><strong>ClickHouse</strong><small>derived analytics</small></div>
    </div>
  </div>
  <div class="architecture-down">↓ durable dispatch</div>
  <div class="architecture-tier">
    <b>Execution</b>
    <div class="architecture-flow">
      <div class="architecture-node"><strong>Workflow workers</strong><small>deterministic DAG orchestration</small></div>
      <div class="architecture-arrow">→</div>
      <div class="architecture-node accent"><strong>Activity workers</strong><small>connector I/O and checkpoints</small></div>
    </div>
  </div>
  <div class="architecture-down">↓ moves data</div>
  <div class="architecture-tier">
    <b>Data plane</b>
    <div class="architecture-grid">
      <div class="architecture-node source"><strong>13 sources</strong><small>databases, SaaS, files, streams</small></div>
      <div class="architecture-node"><strong>Encrypted payloads</strong><small>PostgreSQL or object storage</small></div>
      <div class="architecture-node sink"><strong>12 sinks</strong><small>warehouses, stores, APIs</small></div>
      <div class="architecture-node"><strong>Flink / Spark</strong><small>optional compute offload</small></div>
    </div>
  </div>
</div>

## Process boundaries

One Go module builds three independently deployable processes:

- **API** — identity, tenants, connector catalog, pipeline versions, run
  control, monitoring, lineage, analytics, and audit events.
- **Workflow worker** — deterministic Temporal DAG orchestration. It performs no
  network or database I/O.
- **Activity worker** — connector I/O, payload handling, checkpoints, sink
  writes, and execution bookkeeping.

Processes share code and contracts, not in-memory state. Temporal task queues
separate Integration and Production execution.

## Data ownership

| Store | Responsibility |
| --- | --- |
| PostgreSQL | System of record for tenants, users, versions, executions, checkpoints, entitlements, audit events, and outboxes. |
| Temporal | Workflow history, retries, timers, signals, and orchestration state. |
| Redis | Rate-limit counters and a bounded event stream; it is not a system of record. |
| ClickHouse | Rebuildable analytics data; it is never authoritative. |

Large payloads use encrypted object storage. Small payloads can remain inline
only within configured size and retention limits.

## Scaling model

API, workflow workers, and activity workers scale independently. Connector
workers can be isolated by Temporal task queue without splitting the product
into microservices. For production, scale the stateless processes horizontally
and use managed or highly available data services appropriate to your SLOs.
