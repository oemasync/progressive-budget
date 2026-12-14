/**
 * Regression tests for the GitRoll accessibility / code-smell fixes
 * (scan jyshMn558VI1oqw2WXEC) in public/index.html and public/index.js.
 *
 * These are source-level guards: the flagged smells were redundant or
 * misused ARIA roles plus two JS idioms. The tests fail if any of those
 * patterns come back, and pass if the semantic replacements stay.
 */
const fs = require("fs");
const path = require("path");

const read = (rel) => fs.readFileSync(path.join(__dirname, "..", "public", rel), "utf8");
const html = read("index.html");
const js = read("index.js");

describe("public/index.html — redundant/misused ARIA roles removed", () => {
  test('no role="banner" (the page <header> already provides it)', () => {
    expect(html).not.toContain('role="banner"');
  });

  test('no role="form" (a <form> has an implicit form role)', () => {
    expect(html).not.toContain('role="form"');
  });

  test('no role="group" (replaced by <fieldset>)', () => {
    expect(html).not.toContain('role="group"');
  });

  test('no role="region" (replaced by <section>)', () => {
    expect(html).not.toContain('role="region"');
  });

  test('no role="img" on the interactive chart <canvas>', () => {
    expect(html).not.toContain('role="img"');
  });
});

describe("public/index.html — semantic replacements", () => {
  test("transaction actions use <fieldset> with a <legend>", () => {
    expect(html).toMatch(/<fieldset[^>]*class="transaction-buttons"/);
    expect(html).toMatch(/<legend class="sr-only">Transaction actions<\/legend>/);
  });

  test("transaction list scroll region uses <section>", () => {
    expect(html).toMatch(/<section class="table-container" aria-label="Transaction list">/);
  });
});

describe("public/index.html — accessibility behaviour preserved", () => {
  test("total still announces politely", () => {
    expect(html).toMatch(/class="total" aria-live="polite"/);
  });

  test("form still labelled by its heading", () => {
    expect(html).toMatch(/<form aria-labelledby="transaction-form-title">/);
  });

  test("chart canvas still carries its accessible name and description", () => {
    expect(html).toContain('aria-label="Line chart showing balance over time"');
    expect(html).toContain('aria-describedby="chart-description"');
  });

  test("error alert region is untouched", () => {
    expect(html).toContain('role="alert"');
  });
});

describe("public/index.js — flagged idioms fixed", () => {
  test("optional chaining instead of 'focus && focus()'", () => {
    expect(js).toContain("errorEl.focus?.();");
    expect(js).not.toContain("errorEl.focus &&");
  });

  test("offline-fallback catch block handles/logs the exception", () => {
    expect(js).toMatch(/catch \(err\) \{[^}]*console\.error\("[^"]*", err\);/s);
  });

  test("offline fallback still queues the transaction", () => {
    expect(js).toContain("saveRecord(transaction);");
  });
});
