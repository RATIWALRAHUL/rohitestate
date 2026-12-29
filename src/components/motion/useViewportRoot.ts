"use client";

import { useSyncExternalStore } from "react";

// Nothing external changes after the element is found, so subscribe is a no-op;
// querySelector returns the same node reference each call, satisfying
// useSyncExternalStore's "stable snapshot" requirement.
function subscribe() {
  return () => {};
}

/** Resolves a CSS selector to its DOM element after mount, for use as
 * framer-motion's `viewport.root`. A selector (not a ref) is used so pages
 * composing these grids can stay Server Components. */
export function useViewportRoot(selector?: string) {
  const root = useSyncExternalStore(
    subscribe,
    () => (selector ? document.querySelector<HTMLElement>(selector) : null),
    () => null
  );

  return selector ? { current: root } : undefined;
}
