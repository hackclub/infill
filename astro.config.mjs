// @ts-check
import { existsSync, readdirSync } from "node:fs";
import { defineConfig, envField } from "astro/config";
import starlight from "@astrojs/starlight";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

const v3Dir = "./src/content/docs/printers_v3";
const hasV3Printers = existsSync(v3Dir) && readdirSync(v3Dir).some((file) => /\.mdx?$/.test(file));

export default defineConfig({
  site: "https://uk.infill.hackclub.com",
  // pages stay static; only src/pages/api/* (prerender = false) is server-rendered.
  // `pnpm build && pnpm start` runs a standalone Node server (HOST/PORT env vars).
  adapter: node({ mode: "standalone" }),
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      AIRTABLE_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
  integrations: [
    // docs live in src/content/docs; the landing page at / is src/pages/index.astro
    starlight({
      title: "Infill",
      logo: { src: "./src/assets/logo.png" },
      favicon: "/favicon-32.png",
      head: [
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
        // Starlight sets the other share tags itself, but not an image
        { tag: "meta", attrs: { property: "og:image", content: "https://uk.infill.hackclub.com/images/og.jpg" } },
      ],
      customCss: [
        "@fontsource/poppins/400.css",
        "@fontsource/poppins/500.css",
        "@fontsource/poppins/600.css",
        // Tailwind entry for the docs (see the file for how it layers with Starlight)
        "./src/styles/docs.css",
      ],
      // code blocks: cream cards with hairline borders, like the landing page
      expressiveCode: {
        styleOverrides: {
          borderRadius: "5px",
          // Expressive Code derives colors from this, so it must be a real color (not a CSS var).
          // The code background follows --sl-color-gray-6/7 in src/styles/docs.css.
          borderColor: ({ theme }) => (theme.type === "dark" ? "#3a352e" : "#d9d0bd"),
          frames: { frameBoxShadowCssValue: "none" },
        },
      },
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/hackclub/infill" }],
      sidebar: [
        // pages in src/content/docs/overview are listed by hand: add new ones here
        {
          label: "Start here",
          items: ["overview/getting-started", "overview/schedule", "overview/faq"],
        },
        {
          label: "Design your printer",
          items: ["overview/prompts", "overview/designingtips", "overview/resources"],
        },
        {
          label: "Submit and build",
          items: ["overview/journaling", "overview/submission-requirements", "overview/building"],
        },
        // hidden until the first V3 journal is synced, then shows up by itself
        ...(hasV3Printers
          ? [{ label: "Printers (V3 UK)", items: [{ autogenerate: { directory: "printers_v3" } }] }]
          : []),
        {
          label: "Printers (V2)",
          collapsed: true,
          items: [{ autogenerate: { directory: "printers_v2" } }],
        },
        {
          label: "Printers (V1)",
          collapsed: true,
          items: [{ autogenerate: { directory: "printers_v1" } }],
        },
      ],
    }),
  ],
});
