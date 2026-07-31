import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const client = path.join(root, "dist", "client");
const workerUrl = new URL(`../dist/server/index.js?export=${Date.now()}`, import.meta.url);
const { default: worker } = await import(workerUrl.href);

const routes = [
  "/",
  "/docs",
  "/docs/dataflow",
  "/docs/dataflow/architecture",
  "/docs/dataflow/setup",
  "/docs/dataflow/deployment-gcp",
  "/docs/dataflow/connectors",
];

await rm(out, { recursive: true, force: true });
await cp(client, out, { recursive: true });

for (const route of routes) {
  const response = await worker.fetch(
    new Request(`https://cohestra.dev${route}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );

  if (!response.ok) throw new Error(`Failed to render ${route}: ${response.status}`);

  const destination = route === "/"
    ? path.join(out, "index.html")
    : path.join(out, route.slice(1), "index.html");
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, await response.text());
}

await writeFile(path.join(out, "CNAME"), "cohestra.dev\n");
await writeFile(path.join(out, ".nojekyll"), "");
await cp(path.join(out, "index.html"), path.join(out, "404.html"));

console.log(`Exported ${routes.length} routes to ${out}`);
