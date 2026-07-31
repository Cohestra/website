import type { Metadata } from "next";
import Link from "next/link";
import { docsByCategory } from "@/lib/docs";

export const metadata: Metadata = {
  title: "DataFlow documentation — Cohestra",
  description: "Architecture, self-hosting, and connectors docs for Cohestra DataFlow, sourced from the product repo.",
  alternates: { canonical: "/docs/dataflow" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function DataflowDocsHome() {
  const groups = docsByCategory();

  return (
    <main className="docs-shell">
      <header className="docs-header">
        <Link className="brand" href="/" aria-label="Cohestra home">
          <img className="brand-mark" src="/favicon.svg" alt="" />
          <span>COHESTRA</span>
        </Link>
        <nav aria-label="Documentation navigation">
          <Link href="/">Home</Link>
          <a href="#self-hosting">Self-hosting</a>
        </nav>
        <a className="header-github" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </header>

      <section className="docs-hero">
        <span className="section-kicker">DATAFLOW DOCUMENTATION</span>
        <h1>Build, connect, and deploy<br /><em>without editing the product.</em></h1>
        <p>
          User-facing guides maintained alongside{" "}
          <a href="https://github.com/Cohestra/cohestra-dataflow/tree/main/docs" target="_blank" rel="noreferrer">
            cohestra-dataflow/docs
          </a>{" "}
          — architecture, connectors, and self-hosting without internal deployment details.
        </p>
      </section>

      <section className="docs-link-groups" aria-label="Documentation index">
        {groups.map((group) => (
          <div className="docs-link-group" key={group.category} id={group.category === "Self-hosting" ? "self-hosting" : undefined}>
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
