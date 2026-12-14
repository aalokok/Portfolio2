import type { PortableTextBlock } from "sanity";

export type ProjectMedia = {
  url: string;
  alt?: string | null;
  caption?: string | null;
  mimeType?: string | null;
  lqip?: string | null;
  dimensions?: { width: number; height: number } | null;
  /** Videos with a Mux streaming copy. */
  playbackId?: string | null;
};

/** An image or video placed inside the description. */
export type DescriptionMedia = ProjectMedia & {
  _type: "image" | "file";
  _key: string;
  position?: "full" | "wide" | "left" | "right" | "leftAlone" | "rightAlone" | "center" | null;
  /** Share of the story's width on desktop; unset keeps the position's usual size. */
  size?: "small" | "medium" | "large" | "full" | null;
  /** Videos only. */
  playback?: "ambient" | "player" | null;
};

export type Aspect = "original" | "square" | "landscape" | "portrait" | "wide";

/** Images side by side, wrapping into a grid. */
export type DescriptionImageRow = {
  _type: "imageRow";
  _key: string;
  images?: (ProjectMedia & { _key: string })[] | null;
  columns?: number | null;
  aspect?: Aspect | null;
  /** Older rows: true meant square. */
  crop?: boolean | null;
  caption?: string | null;
};

/** Rich text used inside other blocks. */
export type SimpleText = PortableTextBlock[];

export type DescriptionMediaText = {
  _type: "mediaText";
  _key: string;
  image?: ProjectMedia | null;
  text?: SimpleText | null;
  imageSide?: "left" | "right" | null;
  imageWidth?: "third" | "half" | "twoThirds" | null;
};

export type DescriptionEmbed = {
  _type: "embed";
  _key: string;
  url?: string | null;
  aspect?: "wide" | "landscape" | "square" | "portrait" | "phone" | null;
  caption?: string | null;
};

export type DescriptionAudio = {
  _type: "audio";
  _key: string;
  url?: string | null;
  mimeType?: string | null;
  title?: string | null;
  caption?: string | null;
};

export type DescriptionPullQuote = { _type: "pullQuote"; _key: string; quote?: string | null; attribution?: string | null };

export type DescriptionTextColumns = {
  _type: "textColumns";
  _key: string;
  columns?: { _key: string; heading?: string | null; text?: SimpleText | null }[] | null;
};

export type DescriptionCallout = {
  _type: "callout";
  _key: string;
  label?: string | null;
  text?: SimpleText | null;
  tone?: "neutral" | "blue" | "green" | null;
};

export type DescriptionStats = {
  _type: "stats";
  _key: string;
  items?: { _key: string; value?: string | null; label?: string | null }[] | null;
};

export type DescriptionCode = {
  _type: "codeBlock";
  _key: string;
  language?: string | null;
  filename?: string | null;
  code?: string | null;
};

export type DescriptionButtons = {
  _type: "buttons";
  _key: string;
  items?: { _key: string; label?: string | null; url?: string | null }[] | null;
};

export type DescriptionDivider = { _type: "divider"; _key: string; kind?: "line" | "small" | "large" | null };

export type DescriptionBlock =
  | PortableTextBlock
  | DescriptionMedia
  | DescriptionImageRow
  | DescriptionMediaText
  | DescriptionEmbed
  | DescriptionAudio
  | DescriptionPullQuote
  | DescriptionTextColumns
  | DescriptionCallout
  | DescriptionStats
  | DescriptionCode
  | DescriptionButtons
  | DescriptionDivider;

/** The Are.na boards page, in the main nav. */
export const INSPIRATION_HREF = "/inspiration";

/** Where a project's page lives. Its `order` doubles as its address. */
export function projectHref(order: number) {
  return `/works?project=${order}`;
}

/** A project's type, ready to show: lowercased, or null when none is set yet. */
export function projectTypeLabel(type?: string | null): string | null {
  return type?.trim() ? type.trim().toLowerCase() : null;
}

export type Project = {
  _id: string;
  title: string;
  slug?: { current?: string | null } | null;
  order: number;
  year?: number | null;
  summary?: string | null;
  /** What kind of project it is (one of PROJECT_TYPES); may be missing on older projects. */
  type?: string | null;
  tags?: string[] | null;
  link?: string | null;
  linkLabel?: string | null;
  liveLink?: string | null;
  moreLinks?: { _key: string; label?: string | null; url?: string | null }[] | null;
  collaborators?: { name?: string | null; role?: string | null; link?: string | null }[] | null;
  images?: ProjectMedia[] | null;
  galleryColumns?: number | null;
  specs?: { label: string; value: string }[] | null;
  description?: DescriptionBlock[] | null;
};

/** The story's opening paragraph in full (headings skipped), or null when the story has no text. */
export function projectIntro(project: Project): string | null {
  for (const block of project.description ?? []) {
    if (!("children" in block)) continue; // skip images, videos and other blocks
    if (/^h\d$/.test(String((block as { style?: string }).style ?? ""))) continue; // skip headings
    const children = block.children as { text?: string }[] | undefined;
    const text = children?.map((c) => c.text ?? "").join("").trim();
    if (text) return text;
  }
  return null;
}

/** The project's one-liner: its `summary`, or else the first sentence of its description. */
export function projectOneLiner(project: Project): string | null {
  if (project.summary?.trim()) return project.summary.trim();
  for (const block of project.description ?? []) {
    if (!("children" in block)) continue; // skip images and videos
    const children = block.children as { text?: string }[] | undefined;
    const text = children?.map((c) => c.text ?? "").join("").trim();
    if (text) return text.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? text;
  }
  return null;
}
