import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: z.object({
    /** "project" goes in the Projects section, "work" in the internship grid. */
    kind: z.enum(["work", "project"]).default("work"),
    title: z.string(),
    tagline: z.string(),
    /**
     * One sentence, no jargon, for the index card. The tagline is the technical
     * hook and it stays on the case-study page, but a card grid of four jargon
     * strings is unreadable to a recruiter or a family member. Card gets `plain`,
     * page gets `tagline`.
     */
    plain: z.string(),
    /** Your actual role on it — reviewers look for ownership language. */
    role: z.string(),
    /** Where the work happened. Shown on the panel so context isn't a click away. */
    org: z.string(),
    period: z.string(),
    /** Lower sorts first on the index. */
    order: z.number(),
    featured: z.boolean().default(true),
    stack: z.array(z.string()),
    metrics: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .max(4)
      .default([]),
    /** One or two sentences, shown on the index card. */
    summary: z.string(),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),

    /**
     * Figures. Keys map to the DIAGRAMS table in components/Diagram.astro; images
     * in `images` below continue the numbering.
     *
     * ONLY THE FIRST ONE RENDERS FROM HERE. work/[...slug].astro puts figures[0]
     * above the prose and also uses it as the card thumbnail on the index. Later
     * figures go inline in the MDX body — `import Diagram` and place
     * `<Diagram name="..." fig={2} caption="..." />` next to the paragraph they
     * illustrate. Stacking every figure above the body left the prose as one
     * unbroken column however long it got, which is how a case study starts
     * reading as a wall of text.
     *
     * Don't explain that with a `{/* … *\/}` comment inside the MDX: Prettier
     * parses the stars as markdown emphasis, rewrites them to underscores, and
     * the build then dies on "Unterminated regular expression".
     */
    figures: z
      .array(
        z.object({
          diagram: z.enum([
            "pipeline",
            "render-path",
            "event-sourcing",
            "forecast",
            "benchmark",
            "ingest",
            "durango",
            "context-length",
          ]),
          caption: z.string(),
        }),
      )
      .default([]),

    /** Lead screenshot: Fig. 1 on the case study and the visual on the home page. */
    cover: z
      .object({
        src: z.string(),
        alt: z.string(),
        width: z.number(),
        height: z.number(),
        caption: z.string().optional(),
      })
      .optional(),

    /**
     * Real images dropped into public/. Paths are absolute from the site root
     * (e.g. "/work/bird-eval.png"); width/height are required so the browser
     * can reserve space and the page doesn't reflow as they load.
     */
    images: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          width: z.number(),
          height: z.number(),
          caption: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { work };
