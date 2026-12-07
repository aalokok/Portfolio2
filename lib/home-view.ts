"use client";

import { useSyncExternalStore } from "react";
import type { HomeSide } from "@/lib/home-sides";


// Which side of the home page is showing (technologist or designer). The headline switch
// sets it; the featured work panel on the right follows it.
let current: HomeSide | null = null;
const listeners = new Set<() => void>();

export function setHomeView(view: HomeSide) {
  if (view === current) return;
  current = view;
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** The side showing now; `initial` (from the URL) until the headline is switched. */
export function useHomeView(initial: HomeSide): HomeSide {
  return useSyncExternalStore(subscribe, () => current ?? initial, () => initial);
}
