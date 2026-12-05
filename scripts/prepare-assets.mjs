import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { resolve, extname, basename } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import wawoff2 from "wawoff2";
import { generateSocialCard } from "./social-card.mjs";

const root = resolve(import.meta.dirname, "..");
const personal = JSON.parse(
  await readFile(resolve(root, "src/config/personalDetails.json"), "utf8"),
);
const projects = JSON.parse(
  await readFile(resolve(root, "src/config/projectDetails.json"), "utf8"),
);
await mkdir(resolve(root, "public/images/generated"), { recursive: true });
await mkdir(resolve(root, "src/generated"), { recursive: true });
const sources = new Set(
  [
    personal.portrait,
    ...projects.items.flatMap((p) => [
      p.image,
      ...(p.media ?? []).filter((m) => m.kind === "image").map((m) => m.src),
    ]),
  ].filter((s) => s?.startsWith("/")),
);
const manifest = {};
for (const source of sources) {
  const input = await readFile(resolve(root, "public", source.slice(1)));
  const meta = await sharp(input).metadata();
  const hash = createHash("sha256").update(input).digest("hex").slice(0, 10);
  const widths = [
    ...new Set(
      [320, 640, 960, 1280, meta.width].filter((w) => w <= meta.width),
    ),
  ].sort((a, b) => a - b);
  const variants = [];
  for (const width of widths) {
    const url = `/images/generated/${basename(source, extname(source))}-${hash}-${width}.webp`;
    const target = resolve(root, "public", url.slice(1));
    if (!(await stat(target).catch(() => null)))
      await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(target);
    variants.push({ width, src: url });
  }
  manifest[source] = { width: meta.width, height: meta.height, variants };
}
await writeFile(
  resolve(root, "src/generated/imageManifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
let originalBytes = 0,
  compressedBytes = 0;
for (const name of [
  "inter-400",
  "inter-500",
  "space-grotesk-500",
  "space-grotesk-600",
]) {
  const input = await readFile(resolve(root, `public/fonts/${name}.ttf`));
  const result = await wawoff2.compress(input);
  await writeFile(resolve(root, `public/fonts/${name}.woff2`), result);
  originalBytes += input.length;
  compressedBytes += result.length;
}
await generateSocialCard(personal, root);
console.log(
  `Prepared social card and responsive variants for ${sources.size} images. Fonts: ${Math.round(originalBytes / 1024)} → ${Math.round(compressedBytes / 1024)} KB.`,
);
