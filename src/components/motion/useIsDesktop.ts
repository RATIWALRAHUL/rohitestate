"use client";

import { useSyncExternalStore } from "react";

function subscribeFactory(breakpoint: number) {
  return (onChange: () => void) => {
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  };
}

/** SSR-safe: false on server/first paint, corrected on mount, live-updates on resize. */
export function useIsDesktop(breakpoint = 768) {
  return useSyncExternalStore(
    subscribeFactory(breakpoint),
    () => window.matchMedia(`(min-width: ${breakpoint}px)`).matches,
    () => false
  );
}
