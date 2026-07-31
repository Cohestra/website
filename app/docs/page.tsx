import type { Metadata } from "next";
import Link from "next/link";
import { docsByCategory } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Documentation — Cohestra",
  description: "Documentation for Cohestra DataFlow.",
  alternates: { canonical: "/docs" },
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function DocsHome() {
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
          <Link href="/docs/dataflow">DataFlow docs</Link>
        </nav>
        <a className="header-github" href="https://github.com/Cohestra" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
      </header>

      <section className="docs-hero">
        <span className="section-kicker">COHESTRA DOCUMENTATION</span>
        <h1>Choose your path<br /><em>into DataFlow.</em></h1>
        <p>Cohestra&apos;s one MVP product is DataFlow. Pick where you want to start — these guides render straight from the docs maintained in the product repo.</p>
      </section>

      <section className="docs-link-groups" aria-label="Documentation index">
        {groups.map((group) => (
          <div className="docs-link-group" key={group.category}>
            <h2>{group.category}</h2>
            <ul className="docs-link-list">
              {group.docs.slice(0, 3).map((doc) => (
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

      <div style={{ padding: "0 0 60px" }}>
        <Link className="button primary" href="/docs/dataflow">See the full DataFlow docs index <Arrow /></Link>
      </div>

      <footer className="docs-footer">
        <span>cohestra.dev</span>
        <span>Documentation maintained with the source</span>
        <a href="https://github.com/Cohestra" target="_blank" rel="noreferrer">Cohestra on GitHub <Arrow /></a>
      </footer>
    </main>
  );
}
