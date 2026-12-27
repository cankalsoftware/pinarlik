/**
 * Content: Lighthouse CI Core Web Vitals and SEO/accessibility budget config for key `pinarlik.com` routes.
 * Functions: None (CommonJS exported config)
 */
module.exports = {
  ci: {
    collect: {
      startServerCommand: "pnpm exec next start -H 127.0.0.1 -p 3001",
      startServerReadyPattern: "Ready in",
      url: [
        "http://127.0.0.1:3001/",
        "http://127.0.0.1:3001/urunler",
        "http://127.0.0.1:3001/iletisim",
      ],
      numberOfRuns: 1,
      settings: {
        chromeFlags: "--headless=new --no-sandbox",
        onlyCategories: ["performance", "accessibility", "seo", "best-practices"],
      },
    },
    assert: {
      assertions: {
        "largest-contentful-paint": ["warn", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
        "categories:seo": ["warn", { minScore: 0.9 }],
        "categories:accessibility": ["warn", { minScore: 0.9 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci",
    },
  },
};
