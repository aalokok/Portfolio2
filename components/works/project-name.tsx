import type { ReactNode } from "react";

// A plain module (no "use client"), so both the server-rendered project page and the client
// works list can use it.

/** Short labels for nav where Sanity titles are too long for the layout. */
export function projectNavDisplayTitle(title: string): string {
  if (title.trim().toLowerCase() === "realtimeaudiometamorphosis") return "RAM";
  return title;
}

/**
 * The text with every mention of the project's name set in italics. The name can appear as the
 * full title, the title split at its capitals ("Realtime Audio Metamorphosis"), the short display
 * name ("RAM"), or the first word of a longer title ("Bhag" for Bhag Club). Whole words only.
 */
export function italicizeName(text: string, title: string): ReactNode[] {
  const spaced = title.replace(/([a-z])([A-Z])/g, "$1 $2");
  const names = new Set([title, spaced, projectNavDisplayTitle(title)]);
  if (title.includes(" ")) names.add(title.split(" ")[0]);
  const pattern = [...names]
    .filter((n) => n.length > 1)
    .sort((a, b) => b.length - a.length)
    .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  return text
    .split(new RegExp(`(?<![\\p{L}\\p{N}])(${pattern})(?![\\p{L}\\p{N}])`, "giu"))
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

/** Italicize the name inside rendered block children, touching only plain-text pieces. */
export function italicizeNameIn(children: ReactNode, title: string): ReactNode {
  const list = Array.isArray(children) ? children : [children];
  return list.map((child, i) =>
    typeof child === "string" ? <span key={`n${i}`}>{italicizeName(child, title)}</span> : child,
  );
}
