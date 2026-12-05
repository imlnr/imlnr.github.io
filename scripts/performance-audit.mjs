import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";
import { once } from "node:events";
import { serveStatic } from "./serve-static.mjs";

// Runs against the production export. Scores are lab measurements, not real-user INP.
const server = serveStatic(4174);
await once(server, "listening");
let chrome;
try {
  chrome = await launch({
    chromeFlags: ["--headless", ...(process.env.CI ? ["--no-sandbox"] : [])],
  });
  await mkdir("reports/performance", { recursive: true });
  const samples = [];
  for (let run = 1; run <= 3; run++) {
    const result = await lighthouse("http://127.0.0.1:4174/", {
      port: chrome.port,
      output: ["html", "json"],
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });
    await writeFile(`reports/performance/run-${run}.html`, result.report[0]);
    await writeFile(`reports/performance/run-${run}.json`, result.report[1]);
    const audits = result.lhr.audits;
    samples.push({
      performance: result.lhr.categories.performance.score,
      lcp: audits["largest-contentful-paint"].numericValue,
      cls: audits["cumulative-layout-shift"].numericValue,
      tbt: audits["total-blocking-time"].numericValue,
    });
  }
  const median = (key) => samples.map((s) => s[key]).sort((a, b) => a - b)[1];
  const baseline = Object.fromEntries(
    Object.keys(samples[0]).map((key) => [key, median(key)]),
  );
  await writeFile(
    "reports/performance/baseline.json",
    JSON.stringify(
      {
        measuredAt: new Date().toISOString(),
        profile: "Lighthouse mobile default",
        median: baseline,
        samples,
      },
      null,
      2,
    ),
  );
  console.log("Mobile production baseline (median of 3):", baseline);
  // Initial guardrails; the saved report makes stricter budgets reviewable later.
  if (
    baseline.performance < 0.8 ||
    baseline.lcp > 3000 ||
    baseline.cls > 0.1 ||
    baseline.tbt > 300
  )
    process.exitCode = 1;
} finally {
  if (chrome) await chrome.kill();
  server.close();
}
