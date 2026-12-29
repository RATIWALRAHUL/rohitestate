"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./MobileAutoCarousel.module.css";

export function MobileAutoCarousel({
  className,
  itemCount,
  intervalMs = 3600,
  label,
  children,
}: {
  className: string;
  itemCount: number;
  intervalMs?: number;
  label: string;
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const inViewRef = useRef(false);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[index] as HTMLElement | undefined;
    if (!child) return;
    const targetLeft =
      child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  };

  // Track which card is currently closest to center
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      Array.from(track.children).forEach((el, idx) => {
        const node = el as HTMLElement;
        const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
        const dist = Math.abs(center - nodeCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = idx;
        }
      });
      setActive(closest);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  // Viewport visibility observer so auto-scroll only runs when user reaches this section
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Smooth mobile auto-scroll (<= 860px) that pauses on touch/hover
  useEffect(() => {
    if (itemCount <= 1) return;
    const mq = window.matchMedia("(max-width: 860px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return; // don't auto-move content for these users

    const timer = window.setInterval(() => {
      if (!mq.matches || !inViewRef.current || pausedRef.current) return;
      setActive((prev) => {
        const next = (prev + 1) % itemCount;
        scrollToIndex(next);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [itemCount, intervalMs]);

  return (
    <div className={styles.wrap}>
      <div
        ref={trackRef}
        className={className}
        data-lenis-prevent
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          window.setTimeout(() => {
            pausedRef.current = false;
          }, 4200);
        }}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div className={styles.dots} role="tablist" aria-label={label}>
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={active === idx}
              aria-label={`Slide ${idx + 1} of ${itemCount}`}
              onClick={() => {
                setActive(idx);
                scrollToIndex(idx);
              }}
              className={`${styles.dot} ${active === idx ? styles.dotActive : ""}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
