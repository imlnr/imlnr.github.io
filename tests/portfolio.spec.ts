import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import projectDetails from "../src/config/projectDetails.json";
import personal from "../src/config/personalDetails.json";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`content reflows at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.locator(".hero-name")).toHaveText(personal.displayName);
    await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
    for (const section of [
      ".hero",
      "#work",
      "#expertise",
      "#experience",
      "#about",
      "#contact",
      "footer",
    ]) {
      await page.locator(section).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
    }
    for (const project of projectDetails.items.filter(
      (project) => project.featured,
    )) {
      const details = page.locator(`#details-${project.slug}`);
      await details.locator("summary").click();
      await expect(details).toHaveAttribute("open", "");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      await details.locator("summary").click();
    }
    expect(errors).toEqual([]);
  });
}

test("landscape navigation scrolls and closes with keyboard focus intact", async ({
  page,
}) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile navigation" });
  expect(
    await menu.evaluate(
      (element) => element.getBoundingClientRect().bottom <= innerHeight + 1,
    ),
  ).toBe(true);
  expect(
    await menu.evaluate(
      (element) => element.scrollHeight > element.clientHeight,
    ),
  ).toBe(true);
  await menu.getByRole("link", { name: "Resume", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await menu.getByRole("link", { name: "Resume", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Open navigation" }).focus();
  await page.keyboard.press("Enter");
  await menu.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page.locator("#contact")).toBeFocused();
  await expect(menu).toBeHidden();
});

test("shared case-study links expand featured and archived content", async ({
  page,
}) => {
  for (const slug of ["coachmaster", "pokedex"]) {
    await page.goto(`/#details-${slug}`);
    const details = page.locator(`#details-${slug}`);
    await expect(details).toHaveAttribute("open", "");
    await expect(details.locator("summary")).toBeFocused();
    await expect(details.locator(".project-details-content")).toBeVisible();
  }
});

test("Resume keeps its label and opens a tab plus downloads on Enter", async ({
  page,
  context,
}) => {
  // Headless PDF viewers do not share a reliable document lifecycle across
  // engines. Use HTML at the same URL to test the app's new-tab navigation.
  // The separate, unmocked test below verifies the downloaded PDF bytes.
  await context.route(`**${personal.resume}`, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><html lang="en"><head><title>Resume preview target</title></head><body><h1>Resume preview target</h1></body></html>',
    }),
  );
  await page.goto("/");
  const link = page.locator(".hero-socials [data-resume-link]");
  await expect(link).toHaveAccessibleName("Resume");
  await expect(link).toHaveAccessibleDescription(
    personal.resumeActionDescription,
  );
  await link.focus();
  const [download, popup] = await Promise.all([
    page.waitForEvent("download"),
    page.waitForEvent("popup"),
    page.keyboard.press("Enter"),
  ]);
  expect(download.suggestedFilename()).toBe(personal.resumeDownloadName);
  await expect(popup).toHaveURL(new URL(personal.resume, page.url()).href);
  await expect(
    popup.getByRole("heading", { name: "Resume preview target" }),
  ).toBeVisible();
  await popup.close();
});

test("Resume downloads the actual PDF file", async ({ page }) => {
  await page.goto("/");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator(".hero-socials [data-resume-link]").click(),
  ]);
  expect(download.suggestedFilename()).toBe(personal.resumeDownloadName);
  expect(await download.failure()).toBeNull();
  const downloadPath = await download.path();
  expect(downloadPath).not.toBeNull();
  const bytes = await readFile(downloadPath!);
  expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
  expect(bytes).toEqual(
    await readFile(resolve("public", personal.resume.slice(1))),
  );
});

test("section navigation, scenario controls and theme persistence work", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main navigation", exact: true })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(
    page.locator('.desktop-nav a[href="/#contact"]'),
  ).toHaveAttribute("aria-current", "location");
  await page
    .getByRole("combobox", { name: "Scenario", exact: true })
    .selectOption("retry");
  await page.getByRole("button", { name: "Failure", exact: true }).click();
  await expect(page.locator(".workflow-description")).toContainText(
    "temporarily unavailable",
  );
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.locator(".workflow-description")).toContainText(
    "cap retries",
  );
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

for (const theme of ["dark", "light"]) {
  test(`${theme} theme has no automated WCAG A/AA violations`, async ({
    page,
  }) => {
    await page.goto("/");
    if (theme === "light")
      await page.getByRole("button", { name: "Switch to light theme" }).click();
    await page.locator("#details-coachmaster > summary").click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("static export includes sharing metadata, structured data and resume PDF", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /images\/social-card\.png/,
  );
  const person = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      "{}",
  );
  expect(person["@type"]).toBe("Person");
  expect(person.name).toBe(personal.name);
  const pdf = await request.get(personal.resume);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
