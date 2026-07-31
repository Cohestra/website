import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export type DocCategory = "Architecture" | "Self-hosting" | "Connectors";

export type DocMeta = {
  slug: string;
  file: string;
  title: string;
  description: string;
  category: DocCategory;
};

export const DOCS: DocMeta[] = [
  {
    slug: "architecture",
    file: "ARCHITECTURE.md",
    title: "DataFlow architecture",
    description: "Current runtime, module boundaries, data ownership, and scale seams.",
    category: "Architecture",
  },
  {
    slug: "setup",
    file: "SETUP.md",
    title: "Local setup",
    description: "Run the full stack locally.",
    category: "Self-hosting",
  },
  {
    slug: "deployment-gcp",
    file: "DEPLOYMENT_GCP.md",
    title: "GCP deployment and persistence",
    description: "Demo topology, persistence, secrets, backup, and production migration.",
    category: "Self-hosting",
  },
  {
    slug: "connectors",
    file: "CONNECTORS.md",
    title: "Connectors",
    description: "The exposed extension surface: add a REST source with zero code, or register a coded plugin.",
    category: "Connectors",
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
  const order: DocCategory[] = ["Architecture", "Self-hosting", "Connectors"];
  return order.map((category) => ({
    category,
    docs: DOCS.filter((d) => d.category === category),
  }));
}
