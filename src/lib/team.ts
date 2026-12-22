import { getCollection } from "astro:content";

export async function getTeam() {
  const team = await getCollection("team");
  return team.sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}
