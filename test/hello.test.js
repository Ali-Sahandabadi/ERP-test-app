import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { helloWorld } from "../src/hello.js";

test("helloWorld", () => assert.equal(helloWorld(), "Hello world"));
test("hello page", () => {
  const html = readFileSync(new URL("../public/hello.html", import.meta.url), "utf8");
  assert.ok(html.includes("<p>Hello world</p>"));
});
test("README documents page", () => {
  const md = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(md.includes("public/hello.html"));
});
