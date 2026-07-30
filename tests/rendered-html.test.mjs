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
  ["/", /Open data systems/],
  ["/docs", /Two products/],
  ["/docs/dataflow", /Cohestra DataFlow/],
  ["/docs/control-plane", /Cohestra Control Plane/],
  ["/docs/getting-started", /Install the control plane/],
]) {
  test(`renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(await response.text(), expected);
  });
}

test("homepage keeps each product on its own documentation route", async () => {
  const response = await render("/");
  const html = await response.text();
  assert.match(html, /href="\/docs\/dataflow"/);
  assert.match(html, /href="\/docs\/control-plane"/);
  assert.doesNotMatch(html, /href="https:\/\/cohestra\.dev\/docs"/);
});

test("homepage uses the Cohestra mark for its icon and visible brand", async () => {
  const response = await render("/");
  const html = await response.text();
  assert.match(html, /<link rel="icon" href="https:\/\/cohestra\.dev\/favicon\.svg"/);
  assert.match(html, /<meta name="theme-color" content="#07101f"/);
  assert.equal((html.match(/class="brand-mark" aria-hidden="true"/g) ?? []).length, 2);
});
