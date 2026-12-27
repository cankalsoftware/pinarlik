/**
 * Content: Targeted StrykerJS mutation testing config scoped to `src/lib/contactService.ts` using the native `node:test` runner.
 * Functions: None (default-exported configuration object)
 */
/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
const config = {
  mutate: ["src/lib/contactService.ts"],
  testRunner: "command",
  commandRunner: {
    command:
      "node --experimental-strip-types --import ./scripts/ts-alias-register.mjs --test tests/contactService.test.ts",
  },
  coverageAnalysis: "off",
  reporters: ["clear-text", "progress"],
  tempDirName: ".stryker-tmp",
  thresholds: {
    high: 80,
    low: 65,
    break: 60,
  },
};

export default config;
