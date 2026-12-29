"use client";

import { useEffect, useState } from "react";

/** Resolves a CSS selector to its DOM element after mount, for use as
 * framer-motion's `viewport.root`. A selector (not a ref) is used so pages
 * composing these grids can stay Server Components. */
export function useViewportRoot(selector?: string) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!selector) return;
    setRoot(document.querySelector<HTMLElement>(selector));
  }, [selector]);

  return selector ? { current: root } : undefined;
}
