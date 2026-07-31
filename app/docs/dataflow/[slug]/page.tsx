import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCS, getDocBySlug, renderDoc } from "@/lib/docs";

const Arrow = () => <span aria-hidden="true">↗</span>;

export function generateStaticParams() {
  return DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};
  return {
    title: `${doc.title} — Cohestra DataFlow docs`,
    description: doc.description,
    alternates: { canonical: `/docs/dataflow/${doc.slug}` },
  };
}

export default async function DataflowDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const html = renderDoc(doc);
  const index = DOCS.findIndex((d) => d.slug === doc.slug);
  const next = DOCS[index + 1];

  return (
    <main className="docs-shell">
      <header className="docs-header">
        <Link className="brand" href="/" aria-label="Cohestra home">
          <img className="brand-mark" src="/favicon.svg" alt="" />
          <span>COHESTRA</span>
        </Link>
        <nav aria-label="Documentation navigation">
          <Link href="/">Home</Link>
          <Link href="/docs/dataflow">Docs</Link>
        </nav>
        <a className="header-github" href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar">
          <Link className="docs-back" href="/docs/dataflow">← All docs</Link>
          {DOCS.map((d) => (
            <a key={d.slug} href={`/docs/dataflow/${d.slug}`} aria-current={d.slug === doc.slug ? "page" : undefined}>
              {d.title}
            </a>
          ))}
        </aside>

        <article className="docs-article">
          <p className="docs-breadcrumb">DataFlow docs / {doc.category}</p>
          <span className="docs-badge dataflow-badge">{doc.category.toUpperCase()}</span>
          <h1>{doc.title}</h1>
          <p className="docs-lede">{doc.description}</p>
          <div className="docs-body" dangerouslySetInnerHTML={{ __html: html }} />

          <div className="source-note">
            Source: <a href={`https://github.com/Cohestra/cohestra-dataflow/blob/main/docs/${doc.file}`} target="_blank" rel="noreferrer">
              cohestra-dataflow/docs/{doc.file}
            </a>
          </div>

          {next && (
            <div className="docs-next">
              <span>NEXT</span>
              <a href={`/docs/dataflow/${next.slug}`}>
                <b>{next.title}</b>
                <small>{next.description}</small>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          )}
        </article>
      </div>

      <footer className="docs-footer">
        <span>cohestra.dev</span>
        <span>Documentation maintained with the source</span>
        <a href="https://github.com/Cohestra/cohestra-dataflow" target="_blank" rel="noreferrer">DataFlow on GitHub <Arrow /></a>
      </footer>
    </main>
  );
}
