# Laxminarayan Reddy — Portfolio

A responsive portfolio built with Next.js, TypeScript, and Tailwind CSS. Includes a dimensional animated hero, interactive skill areas, expandable project details, experience, education, and contact options. The portfolio is a single page exported as static files for GitHub Pages.

## Run locally

Use Node.js 24 (`nvm use`), then:

```sh
npm install
npm run dev
```

Open http://localhost:3000. No environment variables or legacy peer dependency flags are needed.

## Edit your content

Your content lives in **`src/config/`**. These are ordinary JSON objects; edit a value, add an item to an array, or remove an item from that array. Array order controls most lists; projects use their numeric `order` field. Changes appear during local development; rebuild and deploy to update the live site.

| File                        | What it controls                                                          |
| --------------------------- | ------------------------------------------------------------------------- |
| `personalDetails.json`      | Name, location, email, social links, résumé, portrait, hero and biography |
| `educationDetails.json`     | Education and training entries                                            |
| `experienceDetails.json`    | Roles, employers, dates, highlights and technologies                      |
| `skillsDetails.json`        | Skill categories, descriptions and technology lists                       |
| `projectDetails.json`       | Featured projects, archive and inline project details                     |
| `servicesDetails.json`      | Services and deliverables                                                 |
| `certificationDetails.json` | Certifications and optional credential links                              |
| `contactDetails.json`       | Contact copy, email subjects and message templates                        |
| `siteDetails.json`          | Navigation, section headings, SEO description and footer                  |
| `presentationDetails.json`  | Text and steps in the hero and conceptual project illustrations           |
| `processDetails.json`       | How I work: accordion steps, descriptions, diagrams and deliverables      |
| `footerDetails.json`        | Footer text, link labels, playful interaction and rainbow visibility      |

Arrays use `items`, except skills which uses `categories`. Keep each item's `id` unique. Dates use `YYYY-MM`; set `endDate` to `null` for a current role. Empty `items` arrays are supported. Keep at least one skill category and one workflow step.

To add experience, copy an object in `experienceDetails.json`, change its `id`, and edit its values:

```json
{
  "id": "new-role",
  "company": "Company name",
  "role": "Software Engineer",
  "location": "Remote",
  "startDate": "2026-12",
  "endDate": null,
  "summary": "A short description of your work.",
  "highlights": ["A specific contribution you made."],
  "technologies": ["TypeScript", "React"]
}
```

### Projects

Copy an existing project object, give it a unique `id` and `slug`, and edit its content. A project with `"slug": "my-project"` gets the in-page identifier `project-my-project`. Project details expand inside the homepage; no separate page or route is created.

- `featured: true` places it in Selected Work; `false` places it in the expandable archive.
- `visual: "image"` uses `image` and `imageAlt`. Put your image under `public/images/projects/` and use a path such as `/images/projects/my-project.webp`.
- `visual: "learning"` or `"automation"` uses a labeled concept illustration. Its text lives in `presentationDetails.json`.
- Image projects can include a `preview` object with `detailTitle`, `detailDescription`, `detailAlt`, and `detailPosition` (`"folders"` or `"center"`) to show an enlarged detail beside the original screenshot. This uses the same source image. Remove `preview` for a single overview image.
- `links` holds objects with `label` and `url`. Use `[]` when a project has no public links.
- Check that each destination actually belongs to the project before adding it. A successful HTTP response alone does not verify this: check repository contents and watch a video's content, including its title and creator. Omit unconfirmed links instead of guessing a URL.
- `overview`, `challenge`, `contributions`, `decisions`, `outcome`, and `note` populate its expandable details. `decisions` can be `[]` and `note` can be an empty string.
- Remove the entire object to remove a project. Keep slugs unique; they identify project cards and details within the page.

Use `order` to curate projects and `visible: false` to hide an item. Share `/#details-my-project` to open its case study automatically, including projects inside the archive. `ownership` and `role` describe your contribution; `resultSummary` is the short outcome visible before expansion. Optional `startDate`, `endDate`, and `team` remain hidden when null. Project end dates are optional; only provide a start date when you can verify it.

Additional optional arrays:

```json
{
  "metrics": [],
  "evidence": [],
  "media": [],
  "architecture": []
}
```

- `metrics`: `{ "value": "verified result", "label": "what was measured", "context": "measurement context" }`. Publish only defensible measurements.
- `evidence`: `{ "label": "Architecture notes", "url": "https://..." }` for public documentation, code, tests, or diagrams.
- `media`: `{ "kind": "image", "src": "/images/projects/example.webp", "alt": "What the screenshot shows", "caption": "Screen and context" }`. `kind: "video"` supports a local/HTTPS video file with native playback controls. Supply captioned recordings when audio conveys information.
- `architecture`: `{ "label": "Application layer", "detail": "Its responsibility" }`. These appear as a clearly labelled conceptual overview, not a production architecture claim.
- Existing YouTube project links also get a click-to-load walkthrough. No video iframe is requested until the visitor chooses to load it.

Link review (2026-12-05): all five project repositories were publicly accessible, and each project's live-site address matched its repository metadata. SkyDrive's previous YouTube destination was an unrelated hand-gesture video; it was removed along with the recorded-demo claim. The SkyDrive button now uses the live site documented in its repository. LinkedIn and LeetCode restrict automated access, so their existing profile links were retained rather than classified as broken.

After adding or replacing images, run `npm run prepare:assets` or restart the dev server. The command creates responsive WebP variants and their manifest, compresses the local fonts to WOFF2, and generates a 1200×630 social sharing card from personal details. It also runs automatically before development and production builds. Keep the original fonts and their licenses. Generated files live in `public/images/generated/`, `src/generated/imageManifest.json`, `public/fonts/*.woff2`, and `public/images/social-card.png`; edit the source assets/config rather than these outputs.

### Work preferences and supporting details

`personalDetails.json` → `opportunities` supports `availability`, `workArrangements`, `timezone`, and `contactPreference`. Empty values stay hidden; no availability or work preference has been assumed. Certifications support optional `issuedDate` in `YYYY-MM` format. Skill categories include `context` and in-page `evidenceLinks`; `supportingGroups` separates languages, integrations, and tools. Process entries have optional project examples. Workflow scenarios in `presentationDetails.json` are explicitly educational examples, not verified descriptions of a production system.

### Images, résumé and contact

Put assets in `public/`, but omit `public` in JSON paths. The résumé is at `public/documents/Laxminarayan-Reddy-Resume.pdf` and the portrait is at `public/images/portrait.webp`. Replace the files or update their paths in `personalDetails.json`. All résumé links use the shared `ResumeLink` component: a normal click or Enter opens the PDF in a new tab and also downloads a copy. Modifier-clicks retain normal browser behavior; without JavaScript, the link still opens the PDF. `resumeDownloadName` controls the saved filename, `resumeLabel` the visible and accessible label, and `resumeActionDescription` the tooltip describing the action. Keep the PDF on the same site so the browser honors the download attribute. Social links, including LeetCode, are editable in the same config and appear in the hero, contact section and footer.

Contact buttons open an email draft with a subject and optional template; they do not submit a form or require a backend. The email-copy control provides a fallback message if clipboard access is unavailable. In `contactDetails.json`, `phone` is the international number used for calls and WhatsApp; `phoneDisplay` is its readable label. `showPhone` and `showWhatsApp` independently control their links in the contact section and footer. WhatsApp opens a chat without sending a message. Content bundled into a public website is not private: remove values you do not want distributed, even when a display flag is false.

Initial content comes from the supplied résumé and previous portfolio. Employment dates follow the résumé. Professional project illustrations are conceptual, not product screenshots. Review these details before publishing. No performance metrics or client testimonials have been invented.

## Design and behavior

- Global colors, typography and responsive rules: `src/app/globals.css`. Dark and light themes have separate accent and rainbow tokens in the two `:root` blocks.
- Section and component color roles: the opening block of `src/app/showcase.css`. Navy surfaces, blue headings and actions, and teal/cyan accents form the main palette. Green and amber are reserved for status and small identifying details. The decorative rainbow uses its own colors; footer landscape colors use the shared theme tokens.
- Project compositions, staggered entrances, process panels and contact cards: `src/app/showcase.css`.
- Rainbow ribbons and the illustrated footer: `src/app/landscape.css`. Set `rainbowEnabled` in `footerDetails.json` to show or hide both rainbow accents.
- Content density, larger controls, current-section navigation, case-study diagrams and final responsive refinements: `src/app/refinements.css`.
- Homepage sections: `src/app/page.tsx`.
- Interactive components: `src/components/`.
- Typed content imports: `src/lib/content.ts`.
- Expandable project details: `src/components/ProjectDetails.tsx`.
- Local Inter and Space Grotesk font files: `public/fonts/` (licenses included).

The hero assembles on entry and responds to a mouse pointer. Featured project cards stack and gently scale back as you scroll on screens where the cards fit. On mobile, short viewports, or while reading expanded details or using keyboard controls, they return to normal flow so content stays accessible. Project details and the archive expand within the page. Skill categories and the workflow demo work with keyboard and touch. Theme and motion choices are stored locally. OS reduced-motion settings disable decorative animation, pointer tilt and smooth scrolling; the header also has a pause control. Main content remains available without JavaScript.

A floating bottom-right “Back to top” link appears after scrolling 420px. It uses the theme colors, has a short entrance and hover animation, and respects the same motion preferences. Its label comes from `footerDetails.json`; mobile spacing accounts for device safe areas.

Project previews use the original SkyDrive screenshot and explicitly labelled concept illustrations for professional work. The workflow example runs locally and never submits a real task. The process section uses native disclosures, expands horizontally on desktop and vertically on mobile, and supports keyboard controls without JavaScript. Add or remove steps in `processDetails.json`; an empty `items` array hides the section. Contact cards still open email drafts; edit their headings and descriptions in `contactDetails.json`.

The hero and footer share an original interactive SVG rainbow: move the pointer across either scene and the individual dashes turn toward it, gently move aside up close, and spring back when it leaves. Touch input works without preventing page scrolling. The animation loop stops when settled or offscreen. The footer adds gently moving layered waves and a code badge that also triggers the rainbow on click, tap, or keyboard activation. All effects respect the global motion control and OS reduced-motion preference. Footer links reuse existing navigation and personal details; no additional pages or services are needed.

## Validate and build

```sh
npm run validate:content
npm run typecheck
npm run build
```

Content validation runs automatically before a build. It checks project identifiers, external URLs, duplicate IDs, dates and referenced local files. Type checking checks content structure against the components. The build generates the single homepage, sitemap, robots file and 404 fallback in **`out/`**. The sitemap contains only the homepage.

The validator also checks icon names against the typed icon registry, in-page config links, optional project evidence/media, and workflow scenarios. Social sharing uses a static PNG so GitHub Pages serves the correct image type. Person structured data and canonical metadata are rendered at build time.

To inspect the actual static export:

```sh
npm run preview
```

Open http://localhost:4173. Use `npm run dev` for development; `next start` is not supported for static export.

### Regression and performance checks

```sh
npm run check:links
npm run check:links:external
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
npm run audit:performance
```

The browser suite targets the built `out/` directory. It covers 320/390/768/1024/1440px layouts, the short landscape menu, keyboard navigation, case-study hashes, reduced motion, theme persistence, Resume popup/download, metadata, and automated accessibility checks in Chromium, Firefox, and WebKit. It starts and stops its own static preview. These tests complement manual keyboard, zoom, and real-device checks; automated accessibility checks do not certify full accessibility.

The performance command needs Chrome/Chromium installed. It saves three mobile Lighthouse runs and a median baseline in `reports/performance/`, without uploading them to a third-party reporting service. Initial review thresholds are performance ≥80, LCP ≤3s, CLS ≤0.1, and TBT ≤300ms. These are lab guardrails; real-user INP is not measured. CI publishes the reports as an artifact and warns on performance failures while the initial baseline is being established. Browser regressions and missing local links fail the build. External link checks are manual because third-party sites can block automated requests; HTTP 404/410 fails, while timeouts and access restrictions are reported for manual verification.

## GitHub Pages

1. In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions**.
2. Commit and push your changes, including `package-lock.json`, to `main`.
3. The **Deploy portfolio to GitHub Pages** workflow installs with `npm ci`, checks types/content, builds, checks local links, runs the browser suite, saves performance reports, and publishes `out/`. It can also be run manually from Actions.

Pull requests to `main` build without deploying. Deployment uses the provided GitHub token. No personal access token is required. This configuration targets the user-site repository `imlnr.github.io`, so no repository-name base path is needed. If the `github-pages` environment restricts branches, allow `main`.

GitHub Pages serves static files. Request-time rendering, Server Actions and backend form handlers require separate hosting. All project content is rendered from JSON into the homepage at build time. Responsive image variants are generated locally; no Next.js image server is needed. Fonts are local, so builds do not need to download them.

## Content still needed to finish the review

The implementation supports the remaining factual material without publishing placeholders:

- Availability, preferred work arrangements, and preferred contact method.
- Project dates, team sizes, precise ownership boundaries, and verified impact metrics.
- Shareable Coachmaster and automation screenshots, recordings, technical evidence, and approved testimonials.
- An operational SkyDrive live deployment. Its existing source code and recorded demo remain linked.
- Certification issue date.

The linked project repositories are separate codebases. Their READMEs were not changed by this portfolio update. For a follow-up in those checkouts, replace boilerplate with exact setup commands, required environment variable names (never secret values), architecture, your contribution, screenshots, demo steps, tests and known limitations. The [AMIJAAN README](https://github.com/imlnr/ecommerce#readme) still contains Create React App boilerplate; the [PokéDex README](https://github.com/imlnr/pokedex#readme) includes optional/example configuration that needs confirmation. [EduSprint documentation](https://github.com/imlnr/software-kalaakar-5678#readme) helped make the archive description more specific. The portfolio does not claim unsupported metrics or individual ownership of an entire team project.

## Browser development warnings

The appearance initializer uses `next/script` with `beforeInteractive` so saved preferences load before hydration. The root HTML declares `data-scroll-behavior="smooth"`, matching the CSS. Navigation uses in-page anchors.

If React reports extra attributes such as `bis_skin_checked`, `bis_register`, or `__processed_…`, a browser extension is changing the HTML before React loads. An `M_ID` exception whose stack starts with `chrome-extension://eppiocemhmnlbhjplcgkofciiegomcon/` also originates in that extension, not the portfolio. To resolve that environment issue, remove the extension's access to localhost or test in a clean browser profile without it, then reload. No portfolio setting can fix code running inside an extension. The app deliberately does not suppress these errors or remove extension attributes.
