import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { ImageResponse } = require("next/og");
const { createElement: h } = require("react");

export async function generateSocialCard(personal, root) {
  const font = await readFile(
    resolve(root, "public/fonts/space-grotesk-600.ttf"),
  );
  const flex = { display: "flex" };
  const image = new ImageResponse(
    h(
      "div",
      {
        style: {
          ...flex,
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          color: "#f3f6fc",
          background: "linear-gradient(125deg,#0b0e14 30%,#162538 100%)",
          fontFamily: "Portfolio",
        },
      },
      h(
        "div",
        { style: { ...flex, justifyContent: "space-between", fontSize: 26 } },
        h("span", { style: { color: "#34d3eb" } }, `${personal.brand}./`),
        h("span", null, personal.role),
      ),
      h(
        "div",
        { style: { ...flex, flexDirection: "column" } },
        h(
          "div",
          { style: { fontSize: 68, letterSpacing: -3 } },
          personal.displayName,
        ),
        h(
          "div",
          { style: { fontSize: 44, color: "#75a9ff", marginTop: 16 } },
          personal.hero.headline.join(" "),
        ),
        h(
          "div",
          { style: { fontSize: 26, color: "#b6c4d7", marginTop: 28 } },
          personal.hero.technologies.join(" · "),
        ),
      ),
      h(
        "div",
        {
          style: {
            ...flex,
            justifyContent: "space-between",
            borderTop: "2px solid #35d0b5",
            paddingTop: 24,
            fontSize: 23,
          },
        },
        h("span", null, personal.website.replace("https://", "")),
        h("span", null, personal.locationShort),
      ),
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Portfolio", data: font, weight: 600, style: "normal" }],
    },
  );
  await writeFile(
    resolve(root, "public/images/social-card.png"),
    Buffer.from(await image.arrayBuffer()),
  );
}
