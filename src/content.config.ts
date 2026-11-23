import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Research papers and projects.
 * Add a paper by creating a new .md file in src/content/research/.
 * The file name (without .md) becomes the URL: /research/<file-name>/
 */
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
    title: z.string(),
    authors: z.array(
      z.object({
        name: z.string(),
        url: z.string().optional(),
        affiliation: z.string().optional(),
      })
    ),
    // e.g. "Working paper", "Work in progress", "Published", "Forthcoming"
    status: z.string(),
    // Free-text version note shown next to the status, e.g. "Draft: July 2026"
    version: z.string().optional(),
    // Journal stage shown on its own highlighted line under the status,
    // e.g. stage: "Revise and Resubmit", journal: "Review of Asset Pricing Studies"
    journalStatus: z
      .object({ stage: z.string(), journal: z.string() })
      .optional(),
    // Lower numbers appear first within their section
    order: z.number().default(99),
    // Set false to hide from the homepage "Selected research" list
    selected: z.boolean().default(true),
    // Set true to take a paper off the site entirely (no page, not listed
    // anywhere) while keeping this file for later
    hidden: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    // Two–three sentence non-technical summary (shown by default)
    summary: z.string(),
    // Full academic abstract (shown behind a toggle)
    abstract: z.string().optional(),
    links: z
      .object({
        paper: z.string().optional(),
        ssrn: z.string().optional(),
        slides: z.string().optional(),
        appendix: z.string().optional(),
        code: z.string().optional(),
        data: z.string().optional(),
      })
      .default({}),
    awards: z.array(z.string()).default([]),
    presentations: z.array(z.string()).default([]),
    media: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .default([]),
      // Path (relative to the content file) to a figure image, plus alt/caption
      image: image().optional(),
      imageAlt: z.string().optional(),
      imageCaption: z.string().optional(),
      bibtex: z.string().optional(),
    }),
});

export const collections = { research };
