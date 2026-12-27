/**
 * Content: Runs the native `node:test` unit suite 5 consecutive times to verify zero flakiness or order dependence.
 * Functions: runLoop()
 */
import { spawnSync } from "node:child_process";

const ITERATIONS = Number(process.env.DETERMINISM_RUNS || 5);
const ARGS = [
  "--experimental-strip-types",
  "--import",
  "./scripts/ts-alias-register.mjs",
  "--test",
  "tests/*.test.ts",
];

function runLoop() {
  for (let i = 1; i <= ITERATIONS; i += 1) {
    console.log(`\n[determinism] Run ${i}/${ITERATIONS}`);
    const result = spawnSync(process.execPath, ARGS, {
      stdio: "inherit",
    });
    if (result.status !== 0) {
      console.error(`[determinism] FAILED on run ${i}/${ITERATIONS}`);
      process.exit(result.status ?? 1);
    }
  }
  console.log(`\n[determinism] PASSED ${ITERATIONS}/${ITERATIONS} consecutive runs.`);
}

runLoop();
