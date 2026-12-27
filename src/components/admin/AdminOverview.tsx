"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

interface AdminStatus {
  dbConfigured: boolean;
  dbConnected: boolean;
  imageKitConfigured: boolean;
  projectsCount: number;
  leadsCount: number;
  newLeadsCount: number;
  warning?: string;
  error?: string;
}

export function AdminOverview() {
  const [status, setStatus] = useState<AdminStatus | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/status", { cache: "no-store" });
    if (res.ok) {
      setStatus(await res.json());
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const cardStyle: React.CSSProperties = {
    background: "#ffffff",
    border: "1px solid #e2ebf1",
    borderRadius: 18,
    padding: 22,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {status?.warning && (
        <div
          style={{
            padding: "16px 20px",
            borderRadius: 14,
            background: "#fff7e6",
            border: "1px solid #f4d28b",
            color: "#6b4506",
            fontSize: 14,
          }}
        >
          <strong>MongoDB Setup Needed:</strong> {status.warning}
        </div>
      )}

      {status?.error && (
        <div
          style={{
            padding: "16px 20px",
            borderRadius: 14,
            background: "#fff1f1",
            border: "1px solid #f5bcbc",
            color: "#8f1d1d",
            fontSize: 14,
          }}
        >
          <strong>Connection Error:</strong> {status.error}
        </div>
      )}

      {/* Status Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 16,
        }}
      >
        <div style={cardStyle}>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", color: "#5b7184", textTransform: "uppercase" }}>
            MongoDB Atlas
          </span>
          <span style={{ fontSize: 22, fontWeight: 700, color: status?.dbConnected ? "#166534" : "#9a5b08" }}>
            {status?.dbConnected ? "Connected" : status?.dbConfigured ? "Error" : "Needs Password"}
          </span>
        </div>

        <div style={cardStyle}>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", color: "#5b7184", textTransform: "uppercase" }}>
            ImageKit CDN (WebP)
          </span>
          <span style={{ fontSize: 22, fontWeight: 700, color: status?.imageKitConfigured ? "#166534" : "#9a5b08" }}>
            {status?.imageKitConfigured ? "Keys Ready" : "Missing Keys"}
          </span>
        </div>

        <div style={cardStyle}>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", color: "#5b7184", textTransform: "uppercase" }}>
            Projects in DB
          </span>
          <span style={{ fontSize: 32, fontWeight: 700, color: "#071525", lineHeight: 1 }}>
            {status?.projectsCount ?? "—"}
          </span>
        </div>

        <div style={cardStyle}>
          <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", color: "#5b7184", textTransform: "uppercase" }}>
            Total Leads ({status?.newLeadsCount ?? 0} New)
          </span>
          <span style={{ fontSize: 32, fontWeight: 700, color: "#071525", lineHeight: 1 }}>
            {status?.leadsCount ?? "—"}
          </span>
        </div>
      </div>

      {/* Quick Navigation */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        <Link
          href="/admin/projects"
          style={{
            ...cardStyle,
            textDecoration: "none",
            background: "#071525",
            color: "#ffffff",
            borderColor: "#071525",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 700 }}>Manage Projects &amp; Images →</span>
          <span style={{ fontSize: 13.5, color: "rgba(255,255,255,0.75)" }}>
            Add, edit, delete projects and upload WebP images straight to ImageKit.
          </span>
        </Link>

        <Link
          href="/admin/leads"
          style={{
            ...cardStyle,
            textDecoration: "none",
            color: "#071525",
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 700 }}>Manage Leads &amp; Inquiries →</span>
          <span style={{ fontSize: 13.5, color: "#5b7184" }}>
            Track status, add internal notes, call or WhatsApp buyers directly.
          </span>
        </Link>
      </div>
    </div>
  );
}
