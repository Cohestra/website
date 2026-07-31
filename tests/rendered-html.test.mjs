import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);

async function render(pathname) {
  const importUrl = new URL(workerUrl);
  importUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(importUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

for (const [pathname, expected] of [
  ["/", /Data doesn&#x27;t just move here/],
  ["/docs", /Choose your path/],
  ["/docs/dataflow", /Build, connect, and deploy/],
  ["/docs/dataflow/architecture", /architecture-visual/],
  ["/docs/dataflow/setup", /Docker Compose/],
  ["/docs/dataflow/connectors", /13 sources and 12 sinks/],
]) {
  test(`renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(await response.text(), expected);
  });
}

test("get-started actions open the DataFlow app", async () => {
  const response = await render("/");
  const html = await response.text();
  assert.match(html, /href="https:\/\/dataflow\.cohestra\.dev\/login"/);
  assert.doesNotMatch(html, /href="#pricing">Get started/);
});

test("every website header and footer uses the current Cohestra mark", async () => {
  for (const pathname of ["/", "/docs", "/docs/dataflow", "/docs/dataflow/architecture"]) {
    const response = await render(pathname);
    const html = await response.text();
    assert.match(html, /class="brand-mark[^\"]*" src="\/favicon\.svg"/);
  }
});

test("internal GCP runbook is not published", async () => {
  const response = await render("/docs/dataflow/deployment-gcp");
  assert.equal(response.status, 404);
});
