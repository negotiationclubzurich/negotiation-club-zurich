import discussion from "./assets/photos/discussion.jpg";
import group from "./assets/photos/group.jpg";
import audience from "./assets/photos/audience.jpg";
import seminar from "./assets/photos/seminar.jpg";
import university from "./assets/photos/university.jpg";
import company from "./assets/photos/company.jpg";

export const photos = {
  // Generated illustrations of fictional workshop sessions in Zurich.
  discussion: {
    src: discussion,
    alt: "Small groups compare printed briefs around tables in a Zurich seminar room.",
  },
  group: {
    src: group,
    alt: "Five students discuss a proposal over handwritten notes by the window.",
  },
  audience: {
    src: audience,
    alt: "A participant raises a hand as a facilitator leads a discussion at the flipchart.",
  },
  seminar: {
    src: seminar,
    alt: "Three students present their findings beside a whiteboard covered in paper notes.",
  },
  // Unsplash photographs for the partnership panels.
  university: {
    src: university,
    alt: "An instructor gestures towards a whiteboard in a wood-panelled classroom.",
  },
  company: {
    src: company,
    alt: "Colleagues gather around a long conference table in a glass-walled meeting room.",
  },
} as const;
