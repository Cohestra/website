import type { Metadata } from "next";
import Link from "next/link";
import { docsByCategory } from "@/lib/docs";

export const metadata: Metadata = {
  title: "DataFlow documentation — Cohestra",
  description: "Architecture, setup, operations, security, and roadmap docs for Cohestra DataFlow, sourced from the product repo.",
  alternates: { canonical: "/docs/dataflow" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function DataflowDocsHome() {
  const groups = docsByCategory();

  return (
    <main className="docs-shell">
      <header className="docs-header">
        <Link className="brand" href="/" aria-label="Cohestra home">
          <span className="brand-mark" aria-hidden="true" />
          <span>COHESTRA</span>
        </Link>
        <nav aria-label="Documentation navigation">
          <Link href="/">Home</Link>
          <a href="#getting-started">Getting Started</a>
        </nav>
        <a className="header-github" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </header>

      <section className="docs-hero">
        <span className="section-kicker">DATAFLOW DOCUMENTATION</span>
        <h1>Everything documented,<br /><em>sourced from the repo.</em></h1>
        <p>
          These pages render straight from{" "}
          <a href="https://github.com/Cohestra/cohestra-dataflow/tree/main/docs" target="_blank" rel="noreferrer">
            cohestra-dataflow/docs
          </a>{" "}
          — no separate copy to fall out of sync.
        </p>
      </section>

      <section className="docs-link-groups" aria-label="Documentation index">
        {groups.map((group) => (
          <div className="docs-link-group" key={group.category} id={group.category === "Getting Started" ? "getting-started" : undefined}>
            <h2>{group.category}</h2>
            <ul className="docs-link-list">
              {group.docs.map((doc) => (
                <li key={doc.slug}>
                  <a href={`/docs/dataflow/${doc.slug}`}>
                    <b>{doc.title}</b>
                    <span>{doc.description}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <footer className="docs-footer">
        <span>cohestra.dev</span>
        <span>Documentation maintained with the source</span>
        <a href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">DataFlow on GitHub <Arrow /></a>
      </footer>
    </main>
  );
}
