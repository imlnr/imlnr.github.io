import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..");
const publicRoot = resolve(root, "public");
const errors = [];
const configs = {};
const fail = (at, message) => errors.push(`${at}: ${message}`);

function localAsset(value, at) {
  if (typeof value !== "string" || !value.startsWith("/"))
    return fail(at, "use a path starting with /, relative to public");
  const path = resolve(publicRoot, value.slice(1));
  if (!path.startsWith(publicRoot + sep) || !existsSync(path))
    fail(at, `asset does not exist in public: ${value}`);
}
function visit(value, at) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    const ids = new Set();
    value.forEach((item, index) => {
      if (item?.id) {
        if (ids.has(item.id)) fail(at, `duplicate id ${item.id}`);
        ids.add(item.id);
      }
      visit(item, `${at}[${index}]`);
    });
    return;
  }
  for (const [key, item] of Object.entries(value)) {
    const label = `${at}.${key}`;
    if (
      ["startDate", "endDate"].includes(key) &&
      item !== null &&
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(item)
    )
      fail(label, "use YYYY-MM, or null for an ongoing role");
    if (["url", "website"].includes(key) && item !== null) {
      try {
        if (!["https:", "http:"].includes(new URL(item).protocol))
          fail(label, "use an https or http URL");
      } catch {
        fail(label, "invalid URL");
      }
    }
    if (["image", "portrait", "resume"].includes(key) && item !== null)
      localAsset(item, label);
    visit(item, label);
  }
  if (value.startDate && value.endDate && value.endDate < value.startDate)
    fail(at, "endDate precedes startDate");
}

for (const file of readdirSync(resolve(root, "src/config")).filter((file) =>
  file.endsWith(".json"),
)) {
  try {
    configs[file] = JSON.parse(
      readFileSync(resolve(root, "src/config", file), "utf8"),
    );
    visit(configs[file], file);
  } catch (error) {
    fail(file, error.message);
  }
}

const arrays = {
  "projectDetails.json": "items",
  "educationDetails.json": "items",
  "experienceDetails.json": "items",
  "skillsDetails.json": "categories",
  "servicesDetails.json": "items",
  "certificationDetails.json": "items",
  "processDetails.json": "items",
};
for (const [file, key] of Object.entries(arrays)) {
  if (!Array.isArray(configs[file]?.[key]))
    fail(file, `must contain a ${key} array`);
}
if (!configs["skillsDetails.json"]?.categories?.length)
  fail("skillsDetails.json", "include at least one category");
if (!configs["presentationDetails.json"]?.workflow?.steps?.length)
  fail("presentationDetails.json", "include at least one workflow step");
const slugs = new Set();
for (const step of configs["processDetails.json"]?.items ?? []) {
  for (const key of ["id", "label", "icon", "headline", "description"])
    if (typeof step[key] !== "string" || !step[key].trim())
      fail(
        `processDetails.json (${step.id ?? "missing id"})`,
        `${key} must be a nonempty string`,
      );
  for (const key of ["deliverables", "diagram"])
    if (
      !Array.isArray(step[key]) ||
      step[key].some((item) => typeof item !== "string" || !item.trim())
    )
      fail(
        `processDetails.json (${step.id})`,
        `${key} must be an array of nonempty strings`,
      );
}
for (const project of configs["projectDetails.json"]?.items ?? []) {
  const at = `projectDetails.json (${project.id ?? "missing id"})`;
  for (const key of [
    "id",
    "slug",
    "title",
    "category",
    "kind",
    "description",
    "role",
    "overview",
    "challenge",
    "outcome",
  ]) {
    if (typeof project[key] !== "string" || !project[key].trim())
      fail(at, `${key} must be a nonempty string`);
  }
  for (const key of ["technologies", "links", "contributions", "decisions"])
    if (!Array.isArray(project[key])) fail(at, `${key} must be an array`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug))
    fail(at, "slug must use lowercase words separated by hyphens");
  if (slugs.has(project.slug)) fail(at, `duplicate slug ${project.slug}`);
  slugs.add(project.slug);
  if (typeof project.featured !== "boolean")
    fail(at, "featured must be true or false");
  if (!["image", "learning", "automation"].includes(project.visual))
    fail(at, "visual must be image, learning, or automation");
  if (project.image && !project.imageAlt?.trim())
    fail(at, "imageAlt is required for an image");
  if (project.visual === "image" && !project.image)
    fail(at, "image visual requires an image path");
  if (project.preview) {
    for (const key of ["detailTitle", "detailDescription", "detailAlt"])
      if (
        typeof project.preview[key] !== "string" ||
        !project.preview[key].trim()
      )
        fail(at, `preview.${key} must be a nonempty string`);
    if (!["folders", "center"].includes(project.preview.detailPosition))
      fail(at, "preview.detailPosition must be folders or center");
  }
}
const personal = configs["personalDetails.json"];
if (!personal?.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email))
  fail("personalDetails.json", "provide a valid email");
if (errors.length) {
  console.error(
    `Content validation failed:\n${errors.map((error) => `  - ${error}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(
  `Validated ${Object.keys(configs).length} content files, ${slugs.size} in-page project identifiers, and referenced local assets.`,
);
