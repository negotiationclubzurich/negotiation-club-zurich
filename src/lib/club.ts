import { z } from "astro/zod";
import data from "../data/club.json";

// club.json is edited in Pages CMS, so tolerate cleared optional fields and fail the build
// with a clear message when a required one is missing.
const text = z.string().trim().min(1);
const optional = z.preprocess((v) => v ?? "", z.string().trim());
const link = z.preprocess((v) => v ?? "", z.union([z.literal(""), z.url()]));
const format = z.object({ duration: optional, groupSize: optional, price: optional });

const club = z
  .object({
    founded: z.coerce.string(),
    email: z.email(),
    schedule: z.object({
      // Shown only once filled in.
      cadence: optional,
      time: optional,
      venue: optional,
      price: optional,
      language: text,
      groupSize: optional,
    }),
    socials: z.preprocess(
      (v) => v ?? {},
      z.object({ linkedin: link, instagram: link, whatsapp: link }),
    ),
    // The legal and privacy pages stay blank until `published` is on, which needs every detail.
    legal: z
      .object({
        published: z.preprocess((v) => v ?? false, z.boolean()),
        name: text,
        form: optional,
        street: optional,
        city: optional,
        country: text,
        responsible: optional,
        email: z.email(),
      })
      .refine((l) => !l.published || (l.form && l.street && l.city && l.responsible), {
        error: "Fill in every legal detail before publishing the legal pages.",
      }),
    partnerFormats: z.object({ campus: format, team: format }),
  })
  .parse(data);

export default club;

const { cadence, time, venue, price } = club.schedule;

export const free = price.toLowerCase() === "free";

/** Facts for a partner format, from the parts that are set. Empty when none is. */
export const formatFacts = ({ duration, groupSize, price }: z.infer<typeof format>) =>
  duration || groupSize || price
    ? [
        { label: "Length", value: duration },
        { label: "Group size", value: groupSize },
        { label: "Language", value: club.schedule.language },
        { label: "Cost", value: price },
      ].filter((fact) => fact.value)
    : [];

/** "every second Tuesday, usually 18:30–20:30, in Zurich", from the parts that are set, or "". */
export const regularSessions = [
  cadence && cadence.charAt(0).toLowerCase() + cadence.slice(1),
  time && `usually ${time}`,
  venue && `in ${venue}`,
]
  .filter(Boolean)
  .join(", ");
