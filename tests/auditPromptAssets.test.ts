// Content: Unit tests for scripts/audit-prompt-assets.mjs verifying real repo pass and failure detection across all 5 prompt/context invariants.
// Functions: createTempRepo, test suite

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { auditPromptAssets, validateSeoMetaCandidate } from "../scripts/audit-prompt-assets.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BANNED_ID = ["gemini", "4", "argon"].join("-");

function createTempRepo(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pinarlik-prompt-audit-"));
  for (const [relPath, content] of Object.entries(files)) {
    const full = path.join(dir, relPath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, "utf8");
  }
  return dir;
}

function validPrompt(overrides = {}) {
  const id = overrides.id ?? "sample-prompt";
  const reviewDate = overrides.reviewDate ?? "2027-07-01";
  const body =
    overrides.body ??
    "Static rules here.\n\n<!-- STATIC PREFIX END -->\n\nInput: {{payload}}\n";
  return [
    "---",
    `id: ${id}`,
    "title: Sample Prompt",
    "owner: P-06",
    "model: gemini-4-neon",
    `review_date: ${reviewDate}`,
    "---",
    "",
    body,
  ].join("\n");
}

function validFixture(overrides = {}) {
  return JSON.stringify(
    {
      fixture_id: "fx-01",
      prompt_id: overrides.prompt_id ?? "sample-prompt",
      description: "Clean test fixture",
      input: overrides.input ?? { product_name: "Chetner Ceviz" },
      expected_constraints: overrides.expected_constraints ?? { language: "tr" },
    },
    null,
    2
  );
}

test("repository passes all 5 prompt & context audit checks", () => {
  const result = auditPromptAssets(REPO_ROOT, { now: new Date("2027-01-02T00:00:00Z") });
  assert.equal(result.passed, true, JSON.stringify(result.checks, null, 2));
  assert.equal(result.checks.length, 5);
  assert.ok(result.promptCount >= 1);
  assert.ok(result.fixtureCount >= 1);
});

test("Check 1 fails on expired review_date and missing frontmatter", () => {
  const dir = createTempRepo({
    "docs/prompts/expired.prompt.md": validPrompt({ reviewDate: "2026-01-01" }),
    "docs/prompts/raw.prompt.md": "No frontmatter\n<!-- STATIC PREFIX END -->\n",
  });
  try {
    const result = auditPromptAssets(dir, {
      checkGit: false,
      now: new Date("2027-01-02T00:00:00Z"),
    });
    const check1 = result.checks.find((c) => c.id === 1);
    assert.equal(check1?.passed, false);
    assert.ok(check1?.issues.some((i) => i.includes("expired review_date")));
    assert.ok(check1?.issues.some((i) => i.includes("missing opening YAML")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("Check 2 fails when banned deprecated model ID appears in scanned files", () => {
  const dir = createTempRepo({
    ".pr_agent.toml": `[config]\nmodel = "gemini/${BANNED_ID}"\n`,
  });
  try {
    const result = auditPromptAssets(dir, { checkGit: false });
    const check2 = result.checks.find((c) => c.id === 2);
    assert.equal(check2?.passed, false);
    assert.ok(check2?.issues.some((i) => i.includes(".pr_agent.toml:2")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("Check 3 fails when volatile placeholder precedes static prefix marker", () => {
  const dir = createTempRepo({
    "docs/prompts/leaky.prompt.md": validPrompt({
      body: "Dynamic {{season}} leaked early.\n<!-- STATIC PREFIX END -->\n",
    }),
  });
  try {
    const result = auditPromptAssets(dir, {
      checkGit: false,
      now: new Date("2027-01-02T00:00:00Z"),
    });
    const check3 = result.checks.find((c) => c.id === 3);
    assert.equal(check3?.passed, false);
    assert.ok(check3?.issues.some((i) => i.includes("{{season}}")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("Check 4 fails on GPS, EXIF, email keys or email string values", () => {
  const dir = createTempRepo({
    "docs/prompts/sample.prompt.md": validPrompt(),
    "docs/prompts/fixtures/bad.json": validFixture({
      input: {
        gps_lat: 37.5,
        exif: { camera: "x" },
        note: "Contact user@example.test",
      },
    }),
  });
  try {
    const result = auditPromptAssets(dir, {
      checkGit: false,
      now: new Date("2027-01-02T00:00:00Z"),
    });
    const check4 = result.checks.find((c) => c.id === 4);
    assert.equal(check4?.passed, false);
    assert.ok(check4?.issues.some((i) => i.includes("gps_lat")));
    assert.ok(check4?.issues.some((i) => i.includes("exif")));
    assert.ok(check4?.issues.some((i) => i.includes("email-like")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("Check 5 fails when .agents/mcp_config.json exists", () => {
  const dir = createTempRepo({
    ".agents/mcp_config.json": "{}\n",
  });
  try {
    const result = auditPromptAssets(dir, { checkGit: false });
    const check5 = result.checks.find((c) => c.id === 5);
    assert.equal(check5?.passed, false);
    assert.ok(check5?.issues.some((i) => i.includes("mcp_config.json")));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("validateSeoMetaCandidate accepts valid flat Turkish SEO/AEO/GEO metadata", () => {
  const valid = {
    title: "Pınarlık Doğal Kabuklu Ceviz | Denizli Tavas",
    meta_description:
      "Denizli Tavas bahçelerimizden yeni sezon ince kabuklu Chetner ceviz ve el emeği kelebek iç ceviz çeşitlerini keşfedin.",
    faq_candidates: [
      {
        question: "Kabuklu ceviz nasıl saklanmalıdır?",
        answer:
          "Doğrudan güneş ışığı almayan, serin, kuru ve havadar bir kilerde bez çuval veya file içerisinde saklanmalıdır.",
      },
    ],
  };
  const result = validateSeoMetaCandidate(valid);
  assert.equal(result.ok, true, result.errors.join("; "));
});

test("validateSeoMetaCandidate enforces app-side length limits and flat schema", () => {
  const invalid = {
    title: "A".repeat(75),
    meta_description: "Kısa açıklama.",
    extra_field: true,
    faq_candidates: [
      {
        question: "Kısa?",
        answer: "Yetersiz.",
        nested: { unsupported: true },
      },
    ],
  };
  const result = validateSeoMetaCandidate(invalid);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes("title length")));
  assert.ok(result.errors.some((e) => e.includes("meta_description length")));
  assert.ok(result.errors.some((e) => e.includes('unexpected root key "extra_field"')));
  assert.ok(result.errors.some((e) => e.includes('unexpected key "nested"')));
});
