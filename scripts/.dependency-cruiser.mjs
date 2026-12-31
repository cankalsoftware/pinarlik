/**
 * Content: Architectural fitness-function rules enforcing ADR-0001..0003 module boundaries via `dependency-cruiser` (`pnpm run arch:check`).
 * Functions: None (default-exported configuration object)
 */
/** @type {import("dependency-cruiser").IConfiguration} */
const config = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      comment: "Prevent circular dependencies across src/ modules.",
      from: {},
      to: {
        circular: true,
      },
    },
    {
      name: "types-layer-pure",
      severity: "error",
      comment: "src/types must stay pure TypeScript definitions with zero runtime or UI imports.",
      from: { path: "^src/types" },
      to: {
        path: ["^src/(data|lib|hooks|components|app)", "^node_modules/(react|next|nodemailer)"],
      },
    },
    {
      name: "data-layer-pure",
      severity: "error",
      comment: "ADR-0002: Static data modules must not import UI, React, Next.js, hooks, or services.",
      from: { path: "^src/data" },
      to: {
        path: ["^src/(components|hooks|lib|app)", "^node_modules/(react|next|nodemailer)"],
      },
    },
    {
      name: "lib-no-ui-or-app",
      severity: "error",
      comment: "ADR-0002: Pure domain services must never import UI components, hooks, or App Router pages.",
      from: { path: "^src/lib" },
      to: {
        path: ["^src/(components|hooks|app)", "^node_modules/react"],
      },
    },
    {
      name: "ui-and-hooks-no-server-internals",
      severity: "error",
      comment: "ADR-0002 / ADR-0003: UI and client hooks must call HTTP APIs rather than server-only mailers or API handlers.",
      from: { path: "^src/(components|hooks)" },
      to: {
        path: [
          "^src/app/api",
          "^node_modules/nodemailer",
          "^src/lib/(contactService|indexnowService|instagramService|rateLimit|supabaseServer|analyticsService)",
        ],
      },
    },
    {
      name: "proxy-no-ui-or-smtp",
      severity: "error",
      comment: "ADR-0001: Edge proxy handles redirects and rate limits only, never UI or SMTP.",
      from: { path: "^src/proxy\\.ts$" },
      to: {
        path: ["^src/(components|hooks|app)", "^node_modules/nodemailer"],
      },
    },
  ],
  options: {
    doNotFollow: {
      path: "node_modules",
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: "tsconfig.json",
    },
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "node", "default"],
    },
  },
};

export default config;
