import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Pages CMS may save a cleared field as an empty string or null: treat both as missing. */
const blank = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === "" || v === null ? undefined : v), schema);

// Editable in Pages CMS (see .pages.yml). Entries marked `placeholder: true` are sample content.
const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z
    .object({
      title: z.string().min(1),
      topic: z.string().min(1),
      start: blank(z.coerce.date()),
      end: blank(z.coerce.date()),
      venue: z.string().min(1),
      address: blank(z.string().optional()),
      mapUrl: blank(z.url().optional()),
      level: blank(z.enum(["Beginners", "All levels", "Experienced"]).default("All levels")),
      price: blank(z.string().optional()),
      registrationUrl: blank(z.url().optional()),
      placeholder: blank(z.boolean().default(false)),
    })
    .refine((e) => e.end > e.start, {
      path: ["end"],
      error: "The event must end after it starts.",
    }),
});

const team = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/team" }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      role: blank(z.string().optional()),
      bio: blank(z.string().optional()),
      photo: blank(image().optional()),
      linkedin: blank(z.url().optional()),
      order: blank(z.number().default(99)),
      placeholder: blank(z.boolean().default(false)),
    }),
});

export const collections = { events, team };
