import { getCollection, type CollectionEntry } from "astro:content";

export type ClubEvent = CollectionEntry<"events">;

const zone = "Europe/Zurich";
const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: zone, ...options });

export const formatTime = (d: Date) => fmt({ hour: "2-digit", minute: "2-digit" }).format(d);
export const formatDate = (d: Date) =>
  fmt({ weekday: "short", day: "numeric", month: "short" }).format(d);
export const formatFullDate = (d: Date) =>
  fmt({ weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(d);
export const formatTimeRange = (e: ClubEvent) =>
  `${formatTime(e.data.start)}–${formatTime(e.data.end)}`;

/** Registration link: the event's own URL, or the join form with the event preselected. */
export const registerHref = (e: ClubEvent) =>
  e.data.registrationUrl ?? `/join/?event=${encodeURIComponent(e.id)}`;

/** Events that have not ended at build time, soonest first. Pages also hide past events client-side. */
export async function getUpcomingEvents(now = new Date()) {
  const events = await getCollection("events");
  return events
    .filter((e) => e.data.end >= now)
    .sort((a, b) => a.data.start.valueOf() - b.data.start.valueOf());
}

export async function getPastEvents(now = new Date()) {
  const events = await getCollection("events");
  return events
    .filter((e) => e.data.end < now)
    .sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
}
