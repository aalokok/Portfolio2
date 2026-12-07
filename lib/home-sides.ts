// The home page headline's two sides. Plain (not client-only), so the server page can use it too.

/** The two sides of the home page headline: "creative technologist" or "creative designer". */
export const HOME_SIDES = ["creative-technology", "design"] as const;
export type HomeSide = (typeof HOME_SIDES)[number];
/** The side shown when the URL doesn't pick one (?view=design). */
export const DEFAULT_SIDE: HomeSide = "creative-technology";
export function isHomeSide(value: unknown): value is HomeSide {
  return HOME_SIDES.includes(value as HomeSide);
}
