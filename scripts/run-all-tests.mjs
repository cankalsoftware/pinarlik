/**
 * Content: Runs all Stage 7 test gates and writes one consolidated Markdown report under `docs/test-results/`.
 * Functions: runStep(label, command, args, required), readLighthouseRows(), buildDateStamp(), main()
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "docs", "test-results");
const SKIP_BUILD = process.argv.includes("--skip-build");
const WITH_MUTATION = process.argv.includes("--with-mutation");

function buildDateStamp(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function runStep(label, command, args, required = true) {
  console.log(`\n[test:all] Running: ${label}`);
  const start = Date.now();
  const res = spawnSync(command, args, {
    encoding: "utf8",
    shell: process.platform === "win32",
    maxBuffer: 20 * 1024 * 1024,
  });
  const durationSec = ((Date.now() - start) / 1000).toFixed(1);
  const output = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
  const ok = res.status === 0;
  const cleanedForWarn = output.replace(/ExperimentalWarning[^\n]*/gi, "").replace(/\[MODULE_TYPELESS_PACKAGE_JSON\] Warning[^\n]*/gi, "");
  const hasWarn =
    ok && /\bwarning\b|serious findings|⚠️/i.test(cleanedForWarn);

  return {
    label,
    cmd: [command, ...args].join(" "),
    status: ok ? (hasWarn ? "PASS (WARN)" : "PASS") : required ? "FAIL" : "WARN",
    ok,
    required,
    durationSec,
    output,
  };
}

function readLighthouseRows() {
  const dir = path.join(ROOT, ".lighthouseci");
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((f) => f.startsWith("lhr-") && f.endsWith(".json"))
    .sort()
    .map((file) => {
      const json = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
      return {
        url: json.finalDisplayedUrl || json.requestedUrl || file,
        perf: Math.round((json.categories?.performance?.score ?? 0) * 100),
        a11y: Math.round((json.categories?.accessibility?.score ?? 0) * 100),
        bp: Math.round((json.categories?.["best-practices"]?.score ?? 0) * 100),
        seo: Math.round((json.categories?.seo?.score ?? 0) * 100),
        lcpMs: Math.round(json.audits?.["largest-contentful-paint"]?.numericValue ?? 0),
        cls: Number((json.audits?.["cumulative-layout-shift"]?.numericValue ?? 0).toFixed(4)),
        tbtMs: Math.round(json.audits?.["total-blocking-time"]?.numericValue ?? 0),
      };
    });
}

function summarizeStep(step) {
  if (step.label.includes("Determinism")) {
    const match = step.output.match(/PASSED \d+\/\d+ consecutive runs/);
    const tests = step.output.match(/# pass (\d+)/g);
    const lastPass = tests ? tests[tests.length - 1] : "";
    return [match?.[0], lastPass].filter(Boolean).join(" · ") || step.status;
  }
  if (step.label.includes("Architecture")) {
    const match = step.output.match(/no dependency violations found \(([^)]+)\)/i);
    return match ? `0 violations (${match[1]})` : step.status;
  }
  if (step.label.includes("Lighthouse")) {
    return step.ok ? "All budgets passed (0 errors, 0 warnings)" : "Budget failure";
  }
  if (step.label.includes("Playwright")) {
    const match = step.output.match(/\d+ passed \([^)]+\)/);
    const serious = step.output.match(/serious findings/gi);
    return [
      match?.[0],
      serious ? `${serious.length} serious log(s)` : "0 serious findings",
    ]
      .filter(Boolean)
      .join(" · ");
  }
  if (step.label.includes("Mutation")) {
    const match = step.output.match(/Final mutation score of [0-9.]+/);
    return match?.[0] ?? step.status;
  }
  if (step.label.includes("ESLint")) {
    return step.ok ? "0 errors" : "Lint errors found";
  }
  if (step.label.includes("Build")) {
    const match = step.output.match(/Generating static pages[^\n]+/);
    return step.ok ? (match ? "Static build clean" : "Build clean") : "Build failed";
  }
  return step.status;
}

function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const dateStamp = buildDateStamp();
  const timestampIso = new Date().toISOString();

  const steps = [];

  if (SKIP_BUILD) {
    steps.push({
      label: "1. Production Build",
      cmd: "pnpm run build",
      status: "SKIPPED",
      ok: true,
      required: true,
      durationSec: "0.0",
      output: "Skipped via --skip-build.",
    });
  } else {
    steps.push(runStep("1. Production Build", "pnpm", ["run", "build"]));
  }

  steps.push(
    runStep("2. Unit Tests + 5× Determinism", "pnpm", ["run", "test:determinism"])
  );
  steps.push(
    runStep("3. Architectural Fitness (dependency-cruiser)", "pnpm", ["run", "arch:check"])
  );
  steps.push(runStep("4. ESLint Static Check", "pnpm", ["run", "lint"]));
  steps.push(
    runStep("5. Playwright E2E + axe-core + Snapshots", "pnpm", ["run", "test:e2e"])
  );
  steps.push(
    runStep("6. Lighthouse CI (Core Web Vitals)", "pnpm", ["run", "test:lighthouse"])
  );

  if (WITH_MUTATION) {
    steps.push(
      runStep("7. Targeted Mutation (StrykerJS)", "pnpm", ["run", "test:mutation"], false)
    );
  } else {
    steps.push({
      label: "7. Targeted Mutation (StrykerJS)",
      cmd: "pnpm run test:mutation",
      status: "SKIPPED",
      ok: true,
      required: false,
      durationSec: "0.0",
      output: "On-demand step — pass `--with-mutation` to include StrykerJS mutation testing.",
    });
  }

  const lhRows = readLighthouseRows();
  const snapDir = path.join(OUT_DIR, "snapshots");
  const snaps = existsSync(snapDir)
    ? readdirSync(snapDir)
        .sort()
        .map((name) => `${name} (${Math.round(statSync(path.join(snapDir, name)).size / 1024)} KB)`)
    : [];

  const anyFailed = steps.some((s) => s.required && !s.ok);
  const overall = anyFailed ? "FAIL" : "PASS";

  const lines = [
    `# Consolidated Test Run Results — ${dateStamp}`,
    "",
    `- **Generated At**: \`${timestampIso}\``,
    `- **Overall Status**: **\`${overall}\`**`,
    `- **ML Evaluation**: \`N/A\` *(no ML model ships in this repository)*`,
    "",
    "## 1. Executive Scorecard (All Stage 7 Gates)",
    "",
    "| Step | Command | Status | Duration | Summary |",
    "| :--- | :--- | :---: | :---: | :--- |",
    ...steps.map(
      (s) =>
        `| ${s.label} | \`${s.cmd}\` | **${s.status}** | ${s.durationSec}s | ${summarizeStep(s)} |`
    ),
    "",
    "## 2. Lighthouse CI Core Web Vitals",
    "",
  ];

  if (lhRows.length > 0) {
    lines.push(
      "| URL | Perf | A11y | BP | SEO | LCP (ms) | CLS | TBT (ms) |",
      "| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
      ...lhRows.map(
        (r) =>
          `| \`${r.url}\` | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.lcpMs} | ${r.cls} | ${r.tbtMs} |`
      )
    );
  } else {
    lines.push("_No Lighthouse JSON reports found under `.lighthouseci/`._");
  }

  lines.push(
    "",
    "## 3. Generated Artefacts",
    "",
    "- **Playwright HTML Report**: `docs/playwright-report/index.html` (`pnpm exec playwright show-report docs/playwright-report`)",
    `- **Responsive Snapshots**: ${snaps.length > 0 ? snaps.map((s) => `\`docs/test-results/snapshots/${s}\``).join(", ") : "_None found_"}`,
    "- **Lighthouse Raw Reports**: `.lighthouseci/lhr-*.json`",
    "- **Gate 05 Sign-Off Doc**: `docs/testing/gate-05-quality-readiness-signoff.md`",
    "",
    "## 4. Detailed Step Logs",
    ""
  );

  for (const s of steps) {
    const tail = s.output.split(/\r?\n/).slice(-30).join("\n");
    lines.push(
      `<details><summary><strong>${s.label}</strong> — ${s.status} (${s.durationSec}s)</summary>`,
      "",
      "```text",
      tail || "(no output)",
      "```",
      "",
      "</details>",
      ""
    );
  }

  const report = lines.join("\n");
  const datedFile = path.join(OUT_DIR, `test-run-${dateStamp}-results.md`);
  const latestFile = path.join(OUT_DIR, "latest-results.md");
  writeFileSync(datedFile, report, "utf8");
  writeFileSync(latestFile, report, "utf8");

  console.log(`\n[test:all] Overall: ${overall}`);
  console.log(`[test:all] Wrote: ${datedFile}`);
  console.log(`[test:all] Wrote: ${latestFile}`);

  if (anyFailed) {
    process.exit(1);
  }
}

main();
