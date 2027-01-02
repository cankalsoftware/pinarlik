// Content: Zero-dependency deterministic audit gate enforcing prompt frontmatter, retired model ID bans, KV-cache prefix stability, fixture PII/schema checks, zero committed .agents/mcp_config.json, and app-side SEO metadata length validation.
// Functions: auditPromptAssets, parseFrontmatter, validateSeoMetaCandidate, formatReport

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const STATIC_PREFIX_MARKER = "<!-- STATIC PREFIX END -->";
const BANNED_MODEL_ID = ["gemini", "4", "argon"].join("-");
const BANNED_MODEL_REGEX = new RegExp(`\\b${BANNED_MODEL_ID}\\b`, "i");
const PLACEHOLDER_REGEX = /\{\{[\s\S]*?\}\}/;
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;
const FORBIDDEN_KEY_REGEX =
  /(^|[_-])(gps|exif|lat|latitude|lng|lon|longitude|geolocation|email|e_mail|mail|phone|tel|mobile|address|ip|ip_address)($|[_-])/i;
const EMAIL_VALUE_REGEX = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const EXIF_VALUE_REGEX = /\b(GPSLatitude|GPSLongitude|ExifIFD)\b/i;

const REQUIRED_PROMPT_KEYS = ["id", "title", "owner", "model", "review_date"];
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".stryker-tmp"]);
const SCAN_TARGETS = ["src", ".github", ".agents", "docs/prompts", "scripts", ".pr_agent.toml"];
const SKIP_FILES = new Set([
  "scripts/audit-prompt-assets.mjs",
  "tests/auditPromptAssets.test.ts",
]);
const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".cjs",
  ".json",
  ".md",
  ".yml",
  ".yaml",
  ".toml",
  ".txt",
]);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function toPosixRelative(rootDir, fullPath) {
  return path.relative(rootDir, fullPath).split(path.sep).join("/");
}

function parseIsoDateUtc(value) {
  const match = ISO_DATE_REGEX.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

export function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { ok: false, error: "missing opening YAML frontmatter delimiter (---)" };
  }
  const closingIndex = normalized.indexOf("\n---\n", 4);
  const eofClosing = closingIndex === -1 && normalized.endsWith("\n---");
  if (closingIndex === -1 && !eofClosing) {
    return { ok: false, error: "missing closing YAML frontmatter delimiter (---)" };
  }

  const rawHeader = eofClosing
    ? normalized.slice(4, normalized.length - 4)
    : normalized.slice(4, closingIndex);
  const body = eofClosing ? "" : normalized.slice(closingIndex + 5);
  const fields = {};

  for (const line of rawHeader.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) {
      return { ok: false, error: `invalid frontmatter line: "${trimmed}"` };
    }
    const key = trimmed.slice(0, colonIdx).trim();
    let val = trimmed.slice(colonIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1).trim();
    }
    fields[key] = val;
  }

  return { ok: true, fields, body };
}

function collectFilesRecursively(dirPath, out = []) {
  if (!fs.existsSync(dirPath)) return out;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      collectFilesRecursively(path.join(dirPath, entry.name), out);
    } else if (entry.isFile()) {
      out.push(path.join(dirPath, entry.name));
    }
  }
  return out;
}

function scanFixtureNode(node, currentPath, issues, relFile) {
  if (Array.isArray(node)) {
    node.forEach((item, idx) => scanFixtureNode(item, `${currentPath}[${idx}]`, issues, relFile));
    return;
  }
  if (isPlainObject(node)) {
    for (const [key, val] of Object.entries(node)) {
      const nextPath = currentPath ? `${currentPath}.${key}` : key;
      if (FORBIDDEN_KEY_REGEX.test(key)) {
        issues.push(`${relFile}: forbidden GPS/EXIF/PII key "${nextPath}"`);
      }
      scanFixtureNode(val, nextPath, issues, relFile);
    }
    return;
  }
  if (typeof node === "string") {
    if (EMAIL_VALUE_REGEX.test(node)) {
      issues.push(`${relFile}: email-like value detected at "${currentPath}"`);
    }
    if (EXIF_VALUE_REGEX.test(node)) {
      issues.push(`${relFile}: EXIF/GPS marker detected at "${currentPath}"`);
    }
  }
}

export function auditPromptAssets(rootDir, options = {}) {
  const now = options.now instanceof Date ? options.now : new Date();
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );
  const checkGit = options.checkGit ?? true;

  const promptsDir = path.join(rootDir, "docs", "prompts");
  const fixturesDir = path.join(promptsDir, "fixtures");

  const promptFiles = fs.existsSync(promptsDir)
    ? fs
        .readdirSync(promptsDir, { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.endsWith(".prompt.md"))
        .map((e) => path.join(promptsDir, e.name))
        .sort()
    : [];

  const fixtureFiles = fs.existsSync(fixturesDir)
    ? fs
        .readdirSync(fixturesDir, { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.endsWith(".json"))
        .map((e) => path.join(fixturesDir, e.name))
        .sort()
    : [];

  // Check 1 & Check 3: prompt YAML frontmatter + review_date + static prefix stability
  const check1Issues = [];
  const check3Issues = [];
  const loadedPromptIds = new Set();

  for (const filePath of promptFiles) {
    const rel = toPosixRelative(rootDir, filePath);
    const content = fs.readFileSync(filePath, "utf8");
    const parsed = parseFrontmatter(content);

    if (!parsed.ok) {
      check1Issues.push(`${rel}: ${parsed.error}`);
      check3Issues.push(`${rel}: cannot verify static prefix without valid frontmatter`);
      continue;
    }

    for (const key of REQUIRED_PROMPT_KEYS) {
      if (!parsed.fields[key]) {
        check1Issues.push(`${rel}: missing or empty frontmatter key "${key}"`);
      }
    }

    if (parsed.fields.id) {
      loadedPromptIds.add(parsed.fields.id);
    }

    if (parsed.fields.review_date) {
      const reviewDate = parseIsoDateUtc(parsed.fields.review_date);
      if (!reviewDate) {
        check1Issues.push(
          `${rel}: invalid ISO YYYY-MM-DD review_date "${parsed.fields.review_date}"`
        );
      } else if (reviewDate < todayUtc) {
        check1Issues.push(
          `${rel}: expired review_date "${parsed.fields.review_date}" (before ${todayUtc
            .toISOString()
            .slice(0, 10)})`
        );
      }
    }

    const markerIdx = parsed.body.indexOf(STATIC_PREFIX_MARKER);
    if (markerIdx === -1) {
      check3Issues.push(`${rel}: missing "${STATIC_PREFIX_MARKER}" marker`);
    } else {
      const staticPrefix = parsed.body.slice(0, markerIdx);
      const match = PLACEHOLDER_REGEX.exec(staticPrefix);
      if (match) {
        check3Issues.push(
          `${rel}: volatile placeholder "${match[0]}" found before ${STATIC_PREFIX_MARKER}`
        );
      }
    }
  }

  // Check 2: zero hits for banned deprecated model ID
  const check2Issues = [];
  const filesToScan = [];
  for (const target of SCAN_TARGETS) {
    const fullTarget = path.join(rootDir, target);
    if (!fs.existsSync(fullTarget)) continue;
    const stat = fs.statSync(fullTarget);
    if (stat.isFile()) {
      filesToScan.push(fullTarget);
    } else if (stat.isDirectory()) {
      collectFilesRecursively(fullTarget, filesToScan);
    }
  }

  let scannedFileCount = 0;
  for (const filePath of filesToScan) {
    const rel = toPosixRelative(rootDir, filePath);
    if (SKIP_FILES.has(rel)) continue;
    const ext = path.extname(filePath).toLowerCase();
    const baseName = path.basename(filePath);
    if (!TEXT_EXTENSIONS.has(ext) && baseName !== ".pr_agent.toml") continue;

    scannedFileCount += 1;
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      if (BANNED_MODEL_REGEX.test(lines[i])) {
        check2Issues.push(`${rel}:${i + 1}: banned deprecated model ID "${BANNED_MODEL_ID}"`);
      }
    }
  }

  // Check 4: fixture schema validation and zero GPS/EXIF/email/PII
  const check4Issues = [];
  for (const filePath of fixtureFiles) {
    const rel = toPosixRelative(rootDir, filePath);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch (err) {
      check4Issues.push(`${rel}: invalid JSON (${err instanceof Error ? err.message : String(err)})`);
      continue;
    }

    if (!isPlainObject(data)) {
      check4Issues.push(`${rel}: root JSON value must be an object`);
      continue;
    }

    for (const field of ["fixture_id", "prompt_id", "description"]) {
      if (typeof data[field] !== "string" || !data[field].trim()) {
        check4Issues.push(`${rel}: "${field}" must be a non-empty string`);
      }
    }

    if (!isPlainObject(data.input)) {
      check4Issues.push(`${rel}: "input" must be a plain object`);
    }

    if (!isPlainObject(data.expected_constraints) && !Array.isArray(data.expected_constraints)) {
      check4Issues.push(`${rel}: "expected_constraints" must be an object or array`);
    }

    if (
      promptFiles.length > 0 &&
      typeof data.prompt_id === "string" &&
      data.prompt_id.trim() &&
      !loadedPromptIds.has(data.prompt_id)
    ) {
      check4Issues.push(`${rel}: prompt_id "${data.prompt_id}" matches no prompt in docs/prompts/`);
    }

    scanFixtureNode(data, "", check4Issues, rel);
  }

  // Check 5: zero committed .agents/mcp_config.json files
  const check5Issues = [];
  if (checkGit) {
    try {
      const output = execFileSync(
        "git",
        ["ls-files", "--", ".agents/mcp_config.json", "**/.agents/mcp_config.json"],
        { cwd: rootDir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
      ).trim();
      if (output) {
        for (const tracked of output.split(/\r?\n/).filter(Boolean)) {
          check5Issues.push(`tracked forbidden file: ${tracked}`);
        }
      }
    } catch {
      const localMcpPath = path.join(rootDir, ".agents", "mcp_config.json");
      if (fs.existsSync(localMcpPath)) {
        check5Issues.push("forbidden file present: .agents/mcp_config.json");
      }
    }
  } else {
    const localMcpPath = path.join(rootDir, ".agents", "mcp_config.json");
    if (fs.existsSync(localMcpPath)) {
      check5Issues.push("forbidden file present: .agents/mcp_config.json");
    }
  }

  const checks = [
    {
      id: 1,
      name: "Prompt YAML frontmatter & unexpired review_date",
      passed: check1Issues.length === 0,
      summary: `${promptFiles.length} prompt file(s) checked`,
      issues: check1Issues,
    },
    {
      id: 2,
      name: `Zero banned deprecated model ID (${BANNED_MODEL_ID})`,
      passed: check2Issues.length === 0,
      summary: `${scannedFileCount} file(s) scanned`,
      issues: check2Issues,
    },
    {
      id: 3,
      name: `Zero volatile {{...}} before ${STATIC_PREFIX_MARKER}`,
      passed: check3Issues.length === 0,
      summary: `${promptFiles.length} prompt file(s) checked`,
      issues: check3Issues,
    },
    {
      id: 4,
      name: "Fixture JSON schema & zero GPS/EXIF/email/PII",
      passed: check4Issues.length === 0,
      summary: `${fixtureFiles.length} fixture file(s) checked`,
      issues: check4Issues,
    },
    {
      id: 5,
      name: "Zero committed .agents/mcp_config.json",
      passed: check5Issues.length === 0,
      summary: checkGit ? "git ls-files verified" : "filesystem verified",
      issues: check5Issues,
    },
  ];

  return {
    passed: checks.every((check) => check.passed),
    checks,
    promptCount: promptFiles.length,
    fixtureCount: fixtureFiles.length,
    scannedFileCount,
  };
}

export function validateSeoMetaCandidate(candidate) {
  const errors = [];
  if (!isPlainObject(candidate)) {
    return { ok: false, errors: ["candidate must be a plain JSON object"] };
  }

  const allowedRootKeys = new Set(["title", "meta_description", "faq_candidates"]);
  for (const key of Object.keys(candidate)) {
    if (!allowedRootKeys.has(key)) {
      errors.push(`unexpected root key "${key}" (additionalProperties: false)`);
    }
  }

  if (typeof candidate.title !== "string") {
    errors.push("title must be a string");
  } else {
    const len = candidate.title.trim().length;
    if (len < 10 || len > 60) {
      errors.push(`title length ${len} outside allowed 10..60 chars`);
    }
    if (EMAIL_VALUE_REGEX.test(candidate.title)) {
      errors.push("title must not contain email/PII");
    }
  }

  if (typeof candidate.meta_description !== "string") {
    errors.push("meta_description must be a string");
  } else {
    const len = candidate.meta_description.trim().length;
    if (len < 50 || len > 160) {
      errors.push(`meta_description length ${len} outside allowed 50..160 chars`);
    }
    if (EMAIL_VALUE_REGEX.test(candidate.meta_description)) {
      errors.push("meta_description must not contain email/PII");
    }
  }

  if (!Array.isArray(candidate.faq_candidates)) {
    errors.push("faq_candidates must be an array");
  } else {
    if (candidate.faq_candidates.length < 1 || candidate.faq_candidates.length > 5) {
      errors.push(
        `faq_candidates count ${candidate.faq_candidates.length} outside allowed 1..5 items`
      );
    }
    const allowedFaqKeys = new Set(["question", "answer"]);
    candidate.faq_candidates.forEach((item, idx) => {
      if (!isPlainObject(item)) {
        errors.push(`faq_candidates[${idx}] must be a plain object`);
        return;
      }
      for (const key of Object.keys(item)) {
        if (!allowedFaqKeys.has(key)) {
          errors.push(`faq_candidates[${idx}] unexpected key "${key}"`);
        }
      }
      if (typeof item.question !== "string") {
        errors.push(`faq_candidates[${idx}].question must be a string`);
      } else {
        const len = item.question.trim().length;
        if (len < 10 || len > 120) {
          errors.push(`faq_candidates[${idx}].question length ${len} outside allowed 10..120 chars`);
        }
        if (EMAIL_VALUE_REGEX.test(item.question)) {
          errors.push(`faq_candidates[${idx}].question must not contain email/PII`);
        }
      }
      if (typeof item.answer !== "string") {
        errors.push(`faq_candidates[${idx}].answer must be a string`);
      } else {
        const len = item.answer.trim().length;
        if (len < 20 || len > 300) {
          errors.push(`faq_candidates[${idx}].answer length ${len} outside allowed 20..300 chars`);
        }
        if (EMAIL_VALUE_REGEX.test(item.answer)) {
          errors.push(`faq_candidates[${idx}].answer must not contain email/PII`);
        }
      }
    });
  }

  return { ok: errors.length === 0, errors };
}

export function formatReport(result) {
  const lines = [];
  for (const check of result.checks) {
    const tag = check.passed ? "[PASS]" : "[FAIL]";
    lines.push(`${tag} Check ${check.id}: ${check.name} (${check.summary})`);
    for (const issue of check.issues) {
      lines.push(`       - ${issue}`);
    }
  }
  const passCount = result.checks.filter((c) => c.passed).length;
  lines.push(`Summary: ${passCount}/${result.checks.length} checks passed.`);
  return lines.join("\n");
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const result = auditPromptAssets(rootDir);
  console.log(formatReport(result));
  if (!result.passed) {
    process.exitCode = 1;
  }
}
