import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { helloWorld } from "../src/hello.js";

const pageUrl = new URL("../public/hello.html", import.meta.url);

test("hello page file exists", () => {
  assert.ok(existsSync(pageUrl));
});

test("hello page is HTML whose body displays exactly Hello world", () => {
  const html = readFileSync(pageUrl, "utf8");
  assert.match(html, /<!DOCTYPE html>/i);
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(body, "has body");
  const text = body[1].replace(/<[^>]*>/g, "").trim();
  assert.equal(text, "Hello world");
});

test("helloWorld output matches page text", () => {
  assert.equal(helloWorld(), "Hello world");
});

test("README documents the page location", () => {
  const md = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(md.includes("public/hello.html"));
});
