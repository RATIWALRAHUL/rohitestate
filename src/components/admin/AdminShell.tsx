"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./AdminShell.module.css";

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects & Images" },
  { href: "/admin/media", label: "Media Library" },
  { href: "/admin/leads", label: "Leads & Inquiries" },
  { href: "/admin/pages", label: "Website Pages" },
  { href: "/admin/settings", label: "Site Settings" },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }, [router]);

  return (
    <div className={styles.shell}>
      <header className={styles.mobileTopBar}>
        {/* eslint-disable-next-line @next/next/no-img-element -- brand logo */}
        <img src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/logo-light.webp?tr=f-webp,q-82,w-240" alt="PlotInNaviMumbai" className={styles.mobileLogo} />
        <button
          type="button"
          className={styles.mobileToggle}
          aria-label={navOpen ? "Close admin menu" : "Open admin menu"}
          aria-expanded={navOpen}
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? "✕" : "☰"}
        </button>
      </header>

      {navOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setNavOpen(false)}
          aria-hidden
        />
      )}

      <aside className={`${styles.sidebar} ${navOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element -- brand logo */}
          <img
            src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/logo-light.webp?tr=f-webp,q-82,w-240"
            alt="PlotInNaviMumbai"
            className={styles.logo}
          />
          <span className={styles.badge}>Admin CMS</span>
        </div>

        <nav className={styles.nav} aria-label="Admin navigation">
          {NAV.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setNavOpen(false)}
                className={`${styles.navLink} ${active ? styles.navActive : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.sideFooter}>
          <Link href="/" className={styles.backLink}>
            ← View Live Website
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={handleLogout}
            className={styles.backLink}
            style={{
              width: "100%",
              textAlign: "left",
              border: 0,
              background: "transparent",
              cursor: "pointer",
              color: "#f6df96",
              marginTop: 4,
            }}
          >
            {loggingOut ? "Signing out..." : "Sign Out →"}
          </button>
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          <div className={styles.headerActions}>
            <Link href="/properties/the-riyasat-sankalp" className={styles.ghostBtn}>
              Preview Project
            </Link>
            <Link href="/contact" className={styles.ghostBtn}>
              Preview Form
            </Link>
          </div>
        </header>

        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
