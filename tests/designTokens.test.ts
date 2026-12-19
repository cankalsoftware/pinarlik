import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

type TokenNode = {
  $value?: string;
  $extensions?: { cssVar?: string };
  [key: string]: unknown;
};

function collectCssVarTokens(
  node: unknown,
  out: Map<string, string> = new Map()
): Map<string, string> {
  if (!node || typeof node !== "object") return out;
  const candidate = node as TokenNode;
  if (
    typeof candidate.$value === "string" &&
    typeof candidate.$extensions?.cssVar === "string"
  ) {
    out.set(candidate.$extensions.cssVar, candidate.$value.trim());
    return out;
  }
  for (const [key, value] of Object.entries(candidate)) {
    if (key.startsWith("$")) continue;
    collectCssVarTokens(value, out);
  }
  return out;
}

function parseRootCssVariables(css: string): Map<string, string> {
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
  assert.ok(rootMatch, "Expected a :root block in src/app/globals.css");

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
const tokensJson = JSON.parse(
  readFileSync(path.join(rootDir, "docs/ux/design-tokens.json"), "utf8")
);
const globalsCss = readFileSync(
  path.join(rootDir, "src/app/globals.css"),
  "utf8"
);

test("every design-tokens.json cssVar token matches src/app/globals.css :root verbatim", () => {
  const tokenMap = collectCssVarTokens(tokensJson);
  const cssMap = parseRootCssVariables(globalsCss);

  assert.ok(tokenMap.size > 0, "Expected mapped CSS variable tokens");

  for (const [cssVar, tokenValue] of tokenMap.entries()) {
    assert.equal(
      cssMap.has(cssVar),
      true,
      `Missing CSS variable ${cssVar} in src/app/globals.css :root`
    );
    assert.equal(
      cssMap.get(cssVar),
      tokenValue,
      `Value drift detected for ${cssVar}: globals.css != design-tokens.json`
    );
  }
});

test("every :root custom property in src/app/globals.css is tracked in design-tokens.json", () => {
  const tokenMap = collectCssVarTokens(tokensJson);
  const cssMap = parseRootCssVariables(globalsCss);

  for (const cssVar of cssMap.keys()) {
    assert.equal(
      tokenMap.has(cssVar),
      true,
      `Untracked CSS variable ${cssVar} in src/app/globals.css (add it to docs/ux/design-tokens.json)`
    );
  }
});
