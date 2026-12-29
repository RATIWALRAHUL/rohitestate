"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pill } from "@/components/ui/Pill";
import styles from "./SmartHeader.module.css";

const PROJECT_LINKS = [
  {
    slug: "the-riyasat-sankalp",
    name: "The Riyasat Sankalp",
    meta: "37 Acres · Nadhal, Khalapur",
  },
  {
    slug: "sankalp-meadows",
    name: "Sankalp Meadows",
    meta: "13 Acres · Nadhal, Khalapur",
  },
  {
    slug: "riyasat-bliss",
    name: "Riyasat Bliss",
    meta: "23.82 Acres · Mohape, Panvel",
  },
  {
    slug: "riyasat-montera",
    name: "Riyasat Montera",
    meta: "17 Acres · Ambivali, Khalapur",
  },
  {
    slug: "riyasat-royalcrest",
    name: "Riyasat Royalcrest",
    meta: "15 Acres · Wavandhal, Panvel",
  },
];

export function SmartHeader() {
  const [mode, setMode] = useState<"top" | "hidden" | "glass">("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastY = useRef(0);

  // Seed real scroll position before first paint, so a browser-restored scroll
  // offset (common on mobile reload) doesn't flash "hidden" then "glass" over content.
  useLayoutEffect(() => {
    const y = window.scrollY;
    lastY.current = y;
    if (y >= 40) setMode("glass");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (mobileOpen) return;
      const y = window.scrollY;
      if (stopTimer.current) clearTimeout(stopTimer.current);

      if (y < 40) {
        setMode("top");
        lastY.current = y;
        return;
      }

      if (y > lastY.current + 6) {
        setMode("hidden");
        setMenuOpen(false);
      } else if (y < lastY.current - 6) {
        setMode("glass");
      }

      stopTimer.current = setTimeout(() => {
        if (window.scrollY >= 40) {
          setMode("glass");
        }
      }, 190);

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (stopTimer.current) clearTimeout(stopTimer.current);
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const headerClass =
    mobileOpen || mode === "glass"
      ? `${styles.header} ${mobileOpen ? styles.top : styles.glass}`
      : mode === "hidden"
        ? `${styles.header} ${styles.hidden}`
        : `${styles.header} ${styles.top}`;

  return (
    <>
      <header className={headerClass}>
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.logo}
            aria-label="PlotInNaviMumbai Home"
            onClick={() => setMobileOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- transparent brand logo */}
            <img
              src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/logo-light.webp?tr=f-webp,q-82,w-240"
              alt="PlotInNaviMumbai — Trust, Transparency, Growth"
              className={styles.logoImg}
            />
          </Link>

          <nav className={styles.navLinks} aria-label="Primary">
            <Link href="/why-navi-mumbai">Why Navi Mumbai</Link>

            <div
              className={styles.dropdownWrap}
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                className={styles.dropdownTrigger}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                Our Projects
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {menuOpen && (
                <div className={styles.dropdownPanel}>
                  {PROJECT_LINKS.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/properties/${p.slug}`}
                      className={styles.dropdownItem}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className={styles.dropdownName}>{p.name}</span>
                      <span className={styles.dropdownMeta}>{p.meta}</span>
                    </Link>
                  ))}
                  <Link
                    href="/#projects"
                    className={styles.dropdownAll}
                    onClick={() => setMenuOpen(false)}
                  >
                    View all projects →
                  </Link>
                </div>
              )}
            </div>

            <Link href="/services">Services</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className={styles.desktopCta}>
            <Pill href="/contact" className="pill-dark">
              Book Site Visit
            </Pill>
          </div>

          <button
            type="button"
            className={styles.mobileToggle}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      {mobileOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true" aria-label="Mobile menu">
          <nav className={styles.mobileNav}>
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link href="/why-navi-mumbai" onClick={() => setMobileOpen(false)}>
              Why Navi Mumbai
            </Link>
            <Link href="/services" onClick={() => setMobileOpen(false)}>
              Services
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>
              About Us
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>
              Contact
            </Link>

            <div className={styles.mobileFooter}>
              <Pill href="/contact">Connect With Us</Pill>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
