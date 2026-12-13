import assert from "node:assert/strict";
import { test } from "node:test";
import { getMarkdownHeadings } from "./markdown.ts";

test("extracts level-two and level-three headings with unique ids", () => {
  const headings = getMarkdownHeadings(
    "## Overview\n\n### Details\n\n## Overview",
  );

  assert.deepEqual(headings, [
    { id: "overview", text: "Overview", level: 2 },
    { id: "details", text: "Details", level: 3 },
    { id: "overview-1", text: "Overview", level: 2 },
  ]);
});

test("ignores heading-like text inside code fences", () => {
  const headings = getMarkdownHeadings(
    "## Real heading\n\n```md\n## Not a heading\n```\n",
  );

  assert.deepEqual(headings, [
    { id: "real-heading", text: "Real heading", level: 2 },
  ]);
});
