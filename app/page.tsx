"use client";

import { useEffect, useState } from "react";

const toolCallRows = [
  { call: "read_schema", args: "postgres.orders", res: "4 columns detected" },
  { call: "draft_transform", args: "dedupe + enrich", res: "Applied · 2 steps" },
  { call: "draft_sink", args: "warehouse.orders_clean", res: "Schema matched" },
  { call: "run", args: "env: dev", res: "Durable execution started (Temporal)" },
  { call: "status", args: "run #1842", res: "Completed · 3.2s · every row accounted for" },
];

function AiBuilderPanel() {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    let revealTimer: ReturnType<typeof setInterval>;
    let resetTimer: ReturnType<typeof setTimeout>;

    function playRound() {
      let count = 0;
      revealTimer = setInterval(() => {
        count += 1;
        setShown(count);
        if (count >= toolCallRows.length) {
          clearInterval(revealTimer);
          resetTimer = setTimeout(() => {
            setShown(0);
            playRound();
          }, 2200);
        }
      }, 620);
    }
    playRound();
    return () => {
      clearInterval(revealTimer);
      clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div className="art-body">
      {toolCallRows.slice(0, shown).map((row) => (
        <div className="prow" key={row.call + row.args}>
          <span className="ck">✓</span>
          <div>
            <div className="call">
              {row.call} <span>{row.args}</span>
            </div>
            <div className="res">{row.res}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="wrap">
          <a className="brand" href="#top">
            <img className="brand-mark" src="/favicon.svg" alt="" />
            COHESTRA
          </a>
          <nav aria-label="Main navigation">
            <a href="#capabilities">Capabilities</a>
            <a href="#lineage">Lineage</a>
            <a href="#compare">Compare</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="navlinks">
            <a className="btn outline" href="/docs">Docs</a>
            <a className="btn solid" href="https://dataflow.cohestra.dev/login">Get started</a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Durable pipeline orchestration · open core</p>
            <h1 style={{ marginTop: 16 }}>Data doesn&apos;t just move here. It drives everything.</h1>
            <p className="lede">
              Cohestra&apos;s first product, DataFlow, is a visual, durable data pipeline platform powered by Go and
              Temporal. Build on a real canvas, ship with AI-assisted authoring, and trust every run to finish —
              even the ones that crash halfway.
            </p>
            <div className="cta-row">
              <a className="btn solid" href="https://dataflow.cohestra.dev/login">Get started →</a>
              <a className="btn outline" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            </div>
            <div className="chiprow">
              <span className="chip">Go + Temporal</span>
              <span className="chip">Visual canvas</span>
              <span className="chip">AI-assisted authoring</span>
              <span className="chip">Open core</span>
            </div>
          </div>

          <div className="shot hero-shot">
            <div className="shot-bar">
              <span>
                AI BUILDER · <b>customer-orders</b> · draft
              </span>
              <span className="live"><i /> concept preview</span>
            </div>
            <AiBuilderPanel />
            <div className="ai-arrow">↓ becomes a canvas pipeline</div>
            <div className="ai-result">
              <div className="canvas-row">
                <div className="cv-node"><b>Postgres</b><span>source · orders</span></div>
                <div className="cv-edge" />
                <div className="cv-node v"><b>Dedupe</b><span>transform</span></div>
                <div className="cv-edge" />
                <div className="cv-node v"><b>Enrich</b><span>customer lookup</span></div>
                <div className="cv-edge" />
                <div className="cv-node g"><b>Snowflake</b><span>sink · warehouse</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities">
        <div className="wrap">
          <p className="eyebrow">Capabilities</p>
          <h2 style={{ marginTop: 16 }}>Built for the whole journey.</h2>
          <p className="lede">Every run is durable by default and every stop is visible — build it once on the canvas, trust it to finish.</p>
          <div className="cards2">
            <div className="card">
              <h3>For building the pipeline</h3>
              <ul>
                <li><span className="ck2">✓</span><span>Visual canvas <b>instead of a wall of YAML</b> — drag, connect, ship.</span></li>
                <li><span className="ck2">✓</span><span>AI-assisted authoring (beta) <b>drafts the pipeline</b> — you approve every step.</span></li>
                <li><span className="ck2">✓</span><span>Open core — <b>self-host or run managed</b>.</span></li>
              </ul>
            </div>
            <div className="card">
              <h3>For running it</h3>
              <ul>
                <li><span className="ck2">✓</span><span>Durable execution on <b>Go + Temporal</b> — a crash mid-run resumes, it doesn&apos;t restart.</span></li>
                <li><span className="ck2">✓</span><span>Every step is <b>inspectable</b> — see exactly where a run is and what it did.</span></li>
                <li><span className="ck2">✓</span><span>Connectors for databases, CDC, object stores, streams, and lakehouse tables.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="spotlight" id="canvas">
        <div className="wrap">
          <div className="spotlight-copy">
            <span className="kicker">VISUAL CANVAS</span>
            <h2>Compose pipelines, not YAML files.</h2>
            <p className="lede">Drag sources, transforms, and destinations onto a real canvas. Every node is inspectable, every edge is a versioned connection.</p>
            <ul>
              <li>Stripe, Postgres CDC, and warehouse sinks as first-class nodes</li>
              <li>Draft → loaded versioning, visible right in the toolbar</li>
              <li>Minimap and zoom for pipelines with dozens of steps</li>
            </ul>
          </div>
          <div className="shot">
            <div className="art-top">
              <span>CANVAS · <b>payments-to-warehouse</b></span>
              <span className="live"><i /> concept preview</span>
            </div>
            <div className="art-body">
              <div className="canvas-row">
                <div className="cv-node"><b>Stripe</b><span>source · payments</span></div>
                <div className="cv-edge" />
                <div className="cv-node v"><b>Filter</b><span>exclude refunds</span></div>
                <div className="cv-edge" />
                <div className="cv-node v"><b>Enrich</b><span>customer lookup</span></div>
                <div className="cv-edge" />
                <div className="cv-node g"><b>BigQuery</b><span>sink · warehouse</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="spotlight alt" id="lineage">
        <div className="wrap">
          <div className="shot">
            <div className="art-top">
              <span>RUNTIME LINEAGE · <b>last 7 days</b></span>
              <span className="live"><i /> concept preview</span>
            </div>
            <div className="art-body">
              <div className="medallion-row">
                <span className="med-tag bronze">BRONZE · raw</span>
                <span className="med-tag silver">SILVER · cleaned</span>
                <span className="med-tag gold">GOLD · curated</span>
              </div>
              <div className="lineage-nodes">
                <div className="ln">postgres.orders</div>
                <div className="ln-edge" />
                <div className="ln hot">dedupe</div>
                <div className="ln-edge" />
                <div className="ln hot">enrich</div>
                <div className="ln-edge" />
                <div className="ln">warehouse.clean</div>
              </div>
              <div className="lineage-meta">
                <span><b>4</b> nodes</span>
                <span><b>3</b> edges</span>
                <span><b>212ms</b> last hop</span>
              </div>
              <div className="slo-row">
                <span className="slo-chip">✓ SLA · freshness under 15m</span>
                <span className="slo-chip">✓ SLO · 99.5% success, 30d</span>
              </div>
            </div>
          </div>
          <div className="spotlight-copy">
            <span className="kicker">RUNTIME LINEAGE</span>
            <h2>Trace lineage across every active run.</h2>
            <p className="lede">Follow the runtime graph from source to sink — bronze, silver, and gold — with SLA and SLO tracked at every hop, not just at the end.</p>
            <ul>
              <li>Medallion layers tagged right on the lineage graph</li>
              <li>SLA (freshness) and SLO (success rate) tracked per pipeline</li>
              <li>Every row carries its execution, run, and trace ID</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="spotlight" id="monitoring">
        <div className="wrap">
          <div className="spotlight-copy">
            <span className="kicker">MONITORING &amp; SLOs</span>
            <h2>Know it&apos;s broken before a person tells you.</h2>
            <p className="lede">Runs, success rate, failures, average duration, SLO breaches, and quality rejects — tracked per workspace, not buried in a log tail.</p>
            <ul>
              <li>Execution activity feed with the exact node and error</li>
              <li>Data quality issues flagged next to the run that caused them</li>
              <li>Same durable execution data, just surfaced instead of hidden</li>
            </ul>
          </div>
          <div className="shot">
            <div className="art-top">
              <span>MONITORING · <b>7 days</b></span>
              <span className="live"><i /> concept preview</span>
            </div>
            <div className="art-body">
              <div className="mon-grid">
                <div className="mon-tile ok"><small>SUCCESS RATE</small><b>99.6%</b></div>
                <div className="mon-tile warn"><small>P99 LATENCY</small><b>340ms</b></div>
                <div className="mon-tile ok"><small>SLO BREACHES</small><b>0</b></div>
              </div>
              <div className="mon-spark">
                {Array.from({ length: 12 }).map((_, i) => (
                  <i key={i} style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="spotlight alt" id="gates">
        <div className="wrap">
          <div className="shot">
            <div className="art-top">
              <span>LIFECYCLE · <b>promotion gates</b></span>
              <span className="live"><i /> concept preview</span>
            </div>
            <div className="art-body">
              <div className="gates-track">
                <div className="gate-stop done"><b>✓</b>Draft</div>
                <div className="gate-link done" />
                <div className="gate-stop active"><b>2</b>Integration</div>
                <div className="gate-link" />
                <div className="gate-stop"><b>3</b>Production</div>
              </div>
            </div>
          </div>
          <div className="spotlight-copy">
            <span className="kicker">LIFECYCLE &amp; PROMOTION GATES</span>
            <h2>Nothing reaches production without proof.</h2>
            <p className="lede">Pipelines move draft → integration → production, and each promotion is gated on evidence, not a person&apos;s word.</p>
            <ul>
              <li>A gate only opens once a run has actually passed at that stage</li>
              <li>Promotion history is versioned — you can see what shipped and when</li>
              <li>Rollback restores a prior version, not a guess</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="wrap">
          <span className="kicker">PROOF, NOT PROMISES</span>
          <h2 style={{ marginTop: 16 }}>Every run leaves a receipt.</h2>
          <p className="lede">Nine product surfaces, one durable core. This isn&apos;t a mockup of what DataFlow will do — it&apos;s what&apos;s already shipped.</p>
          <div className="stats">
            <div className="stat"><b>Resumes</b><span>Crashed runs continue, never restart</span></div>
            <div className="stat"><b>Go</b><span>+ Temporal durable runtime</span></div>
            <div className="stat"><b>Canvas</b><span>Visual pipelines, no YAML sprawl</span></div>
            <div className="stat"><b>AGPL-3.0</b><span>Open core, self-hostable</span></div>
          </div>
        </div>
      </section>

      <section id="compare">
        <div className="wrap">
          <span className="kicker">HOW IT COMPARES</span>
          <h2 style={{ marginTop: 16 }}>Not every pipeline tool solves the same problem.</h2>
          <p className="lede">Fivetran and Hevo are managed connector catalogs. Databricks is a full lakehouse platform. Airflow is the orchestrator most teams start with — and outgrow. DataFlow is the durable, visual layer that replaces DAG babysitting, and the only one here that pairs a canvas with crash-proof execution you can self-host.</p>
          <div className="tblwrap">
            <table>
              <thead>
                <tr><th>Feature</th><th>Fivetran</th><th>Hevo</th><th>Databricks</th><th>Airflow</th><th className="us">DataFlow</th></tr>
              </thead>
              <tbody>
                <tr><td className="feat">Visual pipeline canvas</td><td className="no">No</td><td className="part">Partial</td><td className="part">Partial</td><td className="no">No</td><td className="yes us">Yes</td></tr>
                <tr><td className="feat">AI-drafted pipelines</td><td className="no">No</td><td className="no">No</td><td className="part">Partial</td><td className="no">No</td><td className="yes us">Yes</td></tr>
                <tr><td className="feat">Self-hostable (open source)</td><td className="no">No</td><td className="no">No</td><td className="no">No</td><td className="yes">Yes</td><td className="yes us">Yes</td></tr>
                <tr><td className="feat">Runtime lineage graph</td><td className="part">Partial</td><td className="part">Partial</td><td className="yes">Yes</td><td className="no">No (plugins)</td><td className="yes us">Yes</td></tr>
                <tr><td className="feat">Draft → prod promotion gates</td><td className="no">No</td><td className="no">No</td><td className="part">Partial</td><td className="no">No</td><td className="yes us">Yes</td></tr>
                <tr><td className="feat">Pricing basis</td><td className="no">Per-row credits</td><td className="no">Event volume</td><td className="no">Compute (DBU)</td><td className="no">Free + ops time</td><td className="yes us">Per workflow run</td></tr>
                <tr><td className="feat">Crash mid-run resumes</td><td className="part">Managed</td><td className="part">Managed</td><td className="part">Partial</td><td className="no">Restarts</td><td className="yes us">Yes</td></tr>
                <tr><td className="feat">Connector catalog breadth</td><td className="yes">300+</td><td className="yes">150+</td><td className="part">Partial</td><td className="part">Community operators</td><td className="part us">Early (CDC, warehouse)</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="wrap">
          <span className="kicker">PRICING</span>
          <h2 style={{ marginTop: 16 }}>Priced by what actually runs.</h2>
          <p className="lede">Every plan is DataFlow&apos;s durable execution, AI-assisted authoring, and the full canvas. The only thing that scales is how many runs a month you need.</p>

          <div className="pricing-grid">
            <div className="price-card">
              <h3>Free</h3>
              <div className="amount">$0<span>/mo</span></div>
              <div className="runs">500 workflow runs / mo</div>
              <ul><li>Visual canvas</li><li>Community support</li><li>1 environment</li></ul>
              <a className="btn outline" href="https://dataflow.cohestra.dev/login">Start free</a>
            </div>
            <div className="price-card">
              <h3>Starter</h3>
              <div className="amount">$10<span>/mo</span></div>
              <div className="runs">10,000 workflow runs / mo</div>
              <ul><li>Everything in Free</li><li>Email support</li><li>Dev + prod environments</li></ul>
              <a className="btn outline" href="https://dataflow.cohestra.dev/login">Start building</a>
            </div>
            <div className="price-card pop">
              <span className="pop-badge">MOST POPULAR</span>
              <h3>Growth</h3>
              <div className="amount">$20<span>/mo</span></div>
              <div className="runs">50,000 workflow runs / mo</div>
              <ul><li>Everything in Starter</li><li>Lineage + monitoring</li><li>30-day run history</li></ul>
              <a className="btn solid" href="https://dataflow.cohestra.dev/login" style={{ background: "#fff", color: "var(--violet-deep)" }}>Get started</a>
            </div>
            <div className="price-card">
              <h3>Scale</h3>
              <div className="amount">$200<span>/mo</span></div>
              <div className="runs">5,000,000 workflow runs / mo</div>
              <ul><li>Everything in Growth</li><li>Dedicated capacity</li><li>Priority support + SLA</li></ul>
              <a className="btn outline" href="#">Talk to us</a>
            </div>
          </div>

          <div className="selfhost-row">
            <div><b>Self-host, free forever.</b><br /><small>AGPL-3.0 · run it on your own infrastructure, no run limits.</small></div>
            <a className="btn outline" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">View on GitHub ↗</a>
          </div>
        </div>
      </section>

      <section className="closer">
        <div className="wrap">
          <div><span className="kicker">OPEN BY DEFAULT</span><h2 style={{ marginTop: 16 }}>Infrastructure you can inspect, extend, and own.</h2></div>
          <div className="closer-copy">
            <p>DataFlow is developed in public with transparent architecture, a public roadmap, and a real contribution path.</p>
            <a className="btn solid" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">Visit the repo ↗</a>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <a className="fbrand" href="#top">
            <img className="brand-mark brand-mark-small" src="/favicon.svg" alt="" />
            COHESTRA
          </a>
          <nav>
            <a href="/docs">Docs</a>
            <a href="#pricing">Pricing</a>
            <a href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">GitHub</a>
          </nav>
          <small>© 2026 Cohestra Contributors · AGPL-3.0</small>
        </div>
      </footer>
    </main>
  );
}
