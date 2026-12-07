/**
 * What kind of project each one is: the one descriptive tag every project carries, shown first
 * in its meta line on the works list and its page. Edit this list to add more; the Studio's
 * dropdown reads it, and the site shows whatever is picked, lowercased.
 */
export const PROJECT_TYPES = [
  "UX case study",
  "App concept",
  "Interactive installation",
  "Wearable instrument",
  "Audio instrument",
  "Game",
  "Interactive 3D",
  "Generative visuals",
  "Web app",
  "Brand identity",
  "Editorial / zine",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
