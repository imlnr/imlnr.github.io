import { readFile, stat, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const html = await readFile(resolve(root, "out/index.html"), "utf8");
const ids = new Set(
  [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
);
const links = new Set(
  [...html.matchAll(/\bhref="([^"]+)"/g)].map((match) =>
    match[1].replaceAll("&amp;", "&"),
  ),
);
const failures = [];
for (const link of links) {
  if (!link.startsWith("/") && !link.startsWith("#")) continue;
  const [path, hash] = link.split("#");
  if (hash && (!path || path === "/") && !ids.has(decodeURIComponent(hash)))
    failures.push(`Missing anchor: ${link}`);
  if (
    path &&
    path !== "/" &&
    !(await stat(resolve(root, "out", path.slice(1).split("?")[0])).catch(
      () => null,
    ))
  )
    failures.push(`Missing local file: ${path}`);
}
if (process.argv.includes("--external")) {
  const external = new Set();
  const collect = (value) => {
    if (!value || typeof value !== "object") return;
    for (const [key, item] of Object.entries(value)) {
      if (key === "url" && typeof item === "string" && /^https?:/.test(item))
        external.add(item);
      collect(item);
    }
  };
  for (const file of await readdir(resolve(root, "src/config")))
    if (file.endsWith(".json"))
      collect(
        JSON.parse(await readFile(resolve(root, "src/config", file), "utf8")),
      );
  for (const url of external) {
    try {
      let response = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(12000),
      });
      if ([403, 405].includes(response.status))
        response = await fetch(url, {
          headers: { Range: "bytes=0-0" },
          signal: AbortSignal.timeout(12000),
        });
      await response.body?.cancel();
      if ([404, 410].includes(response.status))
        failures.push(`${response.status}: ${url}`);
      else
        console.log(
          `${response.ok ? "OK" : "Manual verification needed"} (${response.status}): ${url}`,
        );
    } catch (error) {
      console.log(`Manual verification needed (${error.name}): ${url}`);
    }
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `Checked ${links.size} unique homepage links; local destinations exist.`,
  );
