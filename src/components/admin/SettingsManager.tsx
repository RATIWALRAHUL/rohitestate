"use client";

import { useEffect, useState, type FormEvent } from "react";

interface SettingsData {
  businessName: string;
  founderName: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappUrl: string;
  email: string;
  address: string;
  addressShort: string;
  visitingHours: string;
  heroTitle: string;
  heroSubtitle: string;
  footerDisclaimer: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
}

export function SettingsManager() {
  const [form, setForm] = useState<SettingsData | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setForm(d.settings);
        if (d.warning) setWarning(d.warning);
      });
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setSavedMsg(res.ok ? "Settings saved to MongoDB." : data?.error || "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <p style={{ color: "#5b7184" }}>Loading settings...</p>;

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 10,
    border: "1px solid #cfdce6",
    fontSize: 14,
    fontFamily: "inherit",
    color: "#071525",
  };

  const labelStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    fontSize: 12.5,
    fontWeight: 700,
    color: "#3a5064",
  };

  const cardStyle: React.CSSProperties = {
    background: "#ffffff",
    border: "1px solid #e2ebf1",
    borderRadius: 20,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  };

  return (
    <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {warning && (
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 12,
            background: "#fff7e6",
            border: "1px solid #f4d28b",
            color: "#6b4506",
            fontSize: 14,
          }}
        >
          {warning}
        </div>
      )}

      <div style={cardStyle}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#071525" }}>Brand &amp; Contact</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <label style={labelStyle}>
            Business Name
            <input
              style={inputStyle}
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            Founder Name
            <input
              style={inputStyle}
              value={form.founderName}
              onChange={(e) => setForm({ ...form, founderName: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            Phone Display
            <input
              style={inputStyle}
              value={form.phoneDisplay}
              onChange={(e) => setForm({ ...form, phoneDisplay: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            WhatsApp URL
            <input
              style={inputStyle}
              value={form.whatsappUrl}
              onChange={(e) => setForm({ ...form, whatsappUrl: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            Email
            <input
              type="email"
              style={inputStyle}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            Visiting Hours
            <input
              style={inputStyle}
              value={form.visitingHours}
              onChange={(e) => setForm({ ...form, visitingHours: e.target.value })}
            />
          </label>
        </div>
        <label style={labelStyle}>
          Full Office Address
          <input
            style={inputStyle}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </label>
      </div>

      <div style={cardStyle}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#071525" }}>Homepage Copy</h2>
        <label style={labelStyle}>
          Hero Headline
          <input
            style={inputStyle}
            value={form.heroTitle}
            onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
          />
        </label>
        <label style={labelStyle}>
          Hero Subheading
          <textarea
            rows={2}
            style={inputStyle}
            value={form.heroSubtitle}
            onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
          />
        </label>
        <label style={labelStyle}>
          Footer Disclaimer
          <textarea
            rows={2}
            style={inputStyle}
            value={form.footerDisclaimer}
            onChange={(e) => setForm({ ...form, footerDisclaimer: e.target.value })}
          />
        </label>
      </div>

      <div style={cardStyle}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: "#071525" }}>Social Links</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <label style={labelStyle}>
            Instagram URL
            <input
              style={inputStyle}
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            YouTube URL
            <input
              style={inputStyle}
              value={form.youtubeUrl}
              onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            Facebook URL
            <input
              style={inputStyle}
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
            />
          </label>
          <label style={labelStyle}>
            LinkedIn URL
            <input
              style={inputStyle}
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
            />
          </label>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            border: 0,
            padding: "12px 26px",
            borderRadius: 999,
            background: "#071525",
            color: "#f6df96",
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
          }}
        >
          {saving ? "Saving..." : "Save Site Settings"}
        </button>
        {savedMsg && (
          <span style={{ fontSize: 14, fontWeight: 600, color: "#166534" }}>{savedMsg}</span>
        )}
      </div>
    </form>
  );
}
