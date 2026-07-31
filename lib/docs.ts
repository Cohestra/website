import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export type DocCategory =
  | "Getting Started"
  | "Concepts & Architecture"
  | "Architecture Decisions"
  | "Operations"
  | "Security"
  | "Roadmap";

export type DocMeta = {
  slug: string;
  file: string;
  title: string;
  description: string;
  category: DocCategory;
};

export const DOCS: DocMeta[] = [
  {
    slug: "setup",
    file: "SETUP.md",
    title: "Local setup",
    description: "Supported local development and verification flow.",
    category: "Getting Started",
  },
  {
    slug: "architecture",
    file: "ARCHITECTURE.md",
    title: "DataFlow architecture",
    description: "Current runtime, module boundaries, data ownership, and scale seams.",
    category: "Concepts & Architecture",
  },
  {
    slug: "medallion-architecture",
    file: "MEDALLION_ARCHITECTURE.md",
    title: "Medallion pipelines in DataFlow",
    description: "How bronze, silver, and gold layers map onto DataFlow pipelines.",
    category: "Concepts & Architecture",
  },
  {
    slug: "ai-builder",
    file: "AI_BUILDER.md",
    title: "AI Builder",
    description: "How AI-assisted authoring drafts a pipeline from a description.",
    category: "Concepts & Architecture",
  },
  {
    slug: "backend-contracts",
    file: "BACKEND_CONTRACTS.md",
    title: "Backend compatibility contracts",
    description: "The compatibility guarantees the backend makes to callers.",
    category: "Concepts & Architecture",
  },
  {
    slug: "adr-001-temporal-runtime",
    file: "ADR-001-TEMPORAL-RUNTIME.md",
    title: "ADR-001: Cassandra, Elasticsearch, and Go workflows",
    description: "Why Temporal's runtime is built on Cassandra persistence and Elasticsearch visibility.",
    category: "Architecture Decisions",
  },
  {
    slug: "adr-002-go-backend",
    file: "ADR-002-GO-BACKEND.md",
    title: "ADR-002: Go owns the backend",
    description: "Why the backend is Go, not a mixed-language stack.",
    category: "Architecture Decisions",
  },
  {
    slug: "deployment-gcp",
    file: "DEPLOYMENT_GCP.md",
    title: "GCP deployment and persistence",
    description: "Demo topology, persistence, secrets, backup, and production migration.",
    category: "Operations",
  },
  {
    slug: "connectors",
    file: "CONNECTORS.md",
    title: "Connectors",
    description: "Supported sources, transforms, and destinations.",
    category: "Operations",
  },
  {
    slug: "security-compliance",
    file: "SECURITY_COMPLIANCE.md",
    title: "Security and compliance readiness",
    description: "Security baseline, release controls, and certification evidence plan.",
    category: "Security",
  },
  {
    slug: "roadmap",
    file: "ROADMAP.md",
    title: "DataFlow roadmap",
    description: "Pending work, ordered from demo gate to one-million-DAG scale.",
    category: "Roadmap",
  },
];

const CONTENT_DIR = path.join(process.cwd(), "content", "dataflow-docs");

export function getDocBySlug(slug: string): DocMeta | undefined {
  return DOCS.find((d) => d.slug === slug);
}

export function renderDoc(meta: DocMeta): string {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, meta.file), "utf-8");
  const withoutTitle = raw.replace(/^#\s+.+\n/, "");
  return marked.parse(withoutTitle, { async: false }) as string;
}

export function docsByCategory(): Array<{ category: DocCategory; docs: DocMeta[] }> {
  const order: DocCategory[] = [
    "Getting Started",
    "Concepts & Architecture",
    "Architecture Decisions",
    "Operations",
    "Security",
    "Roadmap",
  ];
  return order.map((category) => ({
    category,
    docs: DOCS.filter((d) => d.category === category),
  }));
}
