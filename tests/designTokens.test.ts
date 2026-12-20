import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

function parseRootCssVariables(css: string, label: string): Map<string, string> {
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
  assert.ok(rootMatch, `Expected a :root block in ${label}`);

  const vars = new Map<string, string>();
  const body = rootMatch[1];
  const varRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let match: RegExpExecArray | null;
  while ((match = varRegex.exec(body)) !== null) {
    vars.set(match[1], match[2].trim());
  }
  return vars;
}

const rootDir = process.cwd();
const webTokensCss = readFileSync(
  path.join(rootDir, "docs/ux/web-tokens.css"),
  "utf8"
);
const globalsCss = readFileSync(
  path.join(rootDir, "src/app/globals.css"),
  "utf8"
);

test("every :root token in docs/ux/web-tokens.css matches src/app/globals.css verbatim", () => {
  const specMap = parseRootCssVariables(webTokensCss, "docs/ux/web-tokens.css");
  const appMap = parseRootCssVariables(globalsCss, "src/app/globals.css");

  assert.ok(specMap.size > 0, "Expected :root custom properties in docs/ux/web-tokens.css");

  for (const [cssVar, specValue] of specMap.entries()) {
    assert.equal(
      appMap.has(cssVar),
      true,
      `Missing CSS variable ${cssVar} in src/app/globals.css :root`
    );
    assert.equal(
      appMap.get(cssVar),
      specValue,
      `Value drift detected for ${cssVar}: src/app/globals.css != docs/ux/web-tokens.css`
    );
  }
});

test("every :root custom property in src/app/globals.css is tracked in docs/ux/web-tokens.css", () => {
  const specMap = parseRootCssVariables(webTokensCss, "docs/ux/web-tokens.css");
  const appMap = parseRootCssVariables(globalsCss, "src/app/globals.css");

  for (const cssVar of appMap.keys()) {
    assert.equal(
      specMap.has(cssVar),
      true,
      `Untracked CSS variable ${cssVar} in src/app/globals.css (add it to docs/ux/web-tokens.css)`
    );
  }
});
