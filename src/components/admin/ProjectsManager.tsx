"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import styles from "./ProjectsManager.module.css";

interface AdminProject {
  _id?: string;
  slug: string;
  name: string;
  tagline: string;
  status: string;
  theme: string;
  rera_number: string;
  approvals: string;
  land_area: string;
  location: string;
  units: string;
  plot_sizes: string;
  roads: string;
  description: string;
  heroWord: string;
  heroImage: string;
  overviewImage?: string;
  layoutImage?: string;
  qrImage?: string;
  gallery: string[];
  featured?: boolean;
  isPublished?: boolean;
}

const EMPTY_FORM: AdminProject = {
  slug: "",
  name: "",
  tagline: "",
  status: "Ongoing",
  theme: "",
  rera_number: "",
  approvals: "MSRDC Approved & MahaRERA Registered",
  land_area: "",
  location: "",
  units: "",
  plot_sizes: "",
  roads: "",
  description: "",
  heroWord: "",
  heroImage: "",
  overviewImage: "",
  layoutImage: "",
  qrImage: "",
  gallery: [],
  featured: false,
  isPublished: true,
};

export function ProjectsManager() {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [source, setSource] = useState<string>("");
  const [warning, setWarning] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminProject | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3200);
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects", { cache: "no-store" });
      const data = await res.json();
      setProjects(data.projects ?? []);
      setSource(data.source ?? "");
      setWarning(data.warning ?? data.error ?? null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const uploadFile = async (
    file: File,
    field: "heroImage" | "overviewImage" | "layoutImage" | "qrImage" | "gallery"
  ) => {
    if (!editing) return;
    setUploading(field);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append(
        "folder",
        `/plotinnavimumbai/projects/${editing.slug || "new"}`
      );
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error || "ImageKit upload failed.";
        setFormError(msg);
        showToast("error", msg);
        return;
      }
      const url = data.webpUrl || data.url;
      setEditing((prev) => {
        if (!prev) return prev;
        if (field === "gallery") {
          return { ...prev, gallery: [...prev.gallery, url] };
        }
        return { ...prev, [field]: url };
      });
      showToast("success", "Uploaded WebP image to ImageKit.");
    } finally {
      setUploading(null);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setFormError(null);
    if (!editing.name.trim()) {
      setFormError("Project name is required.");
      return;
    }
    setSaving(true);
    try {
      const isExisting = Boolean(editing._id);
      const url = isExisting ? `/api/projects/${editing._id}` : "/api/projects";
      const method = isExisting ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error || "Save failed.";
        setFormError(msg);
        showToast("error", msg);
        return;
      }
      setEditing(null);
      showToast("success", isExisting ? "Project updated in MongoDB." : "Project created in MongoDB.");
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: AdminProject) => {
    if (!p._id) return;
    if (!window.confirm(`Delete "${p.name}" from MongoDB?`)) return;
    const res = await fetch(`/api/projects/${p._id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("success", `Deleted "${p.name}".`);
      await load();
    } else {
      const d = await res.json().catch(() => ({}));
      showToast("error", d?.error || "Delete failed.");
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.topBar}>
        <div>
          <span className={styles.sourceBadge}>
            Source: {source === "mongodb" ? "Live MongoDB" : source || "Loading"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_FORM })}
          className={styles.primaryBtn}
        >
          + Add New Project
        </button>
      </div>

      {warning && <div className={styles.banner}>{warning}</div>}

      {loading ? (
        <div className={styles.grid}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={styles.card}>
              <Skeleton height="auto" width="100%" className={styles.cardImg} />
              <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                <Skeleton height={16} width="70%" />
                <Skeleton height={12} width="45%" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.grid}>
          {projects.map((p) => (
            <div key={p._id || p.slug} className={styles.card}>
              {/* eslint-disable-next-line @next/next/no-img-element -- project cover preview */}
              <img
                src={p.heroImage || "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/hero-land-panoramic.webp?tr=f-webp,q-82"}
                alt={p.name}
                className={styles.cardImg}
              />
              <div className={styles.cardBody}>
                <div className={styles.cardHead}>
                  <h3>{p.name}</h3>
                  {p.featured && <span className={styles.featured}>Featured</span>}
                </div>
                <p className={styles.cardMeta}>
                  {p.land_area} · RERA: {p.rera_number || "—"}
                </p>
                <p className={styles.cardLoc}>{p.location}</p>
                <p className={styles.cardCount}>{p.gallery?.length ?? 0} gallery images</p>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.editBtn}
                    onClick={() => {
                      setFormError(null);
                      setEditing({ ...p });
                    }}
                  >
                    Edit
                  </button>
                  <Link href={`/properties/${p.slug}`} className={styles.viewBtn}>
                    Live ↗
                  </Link>
                  {p._id && (
                    <button
                      type="button"
                      className={styles.delBtn}
                      onClick={() => handleDelete(p)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Editor */}
      {editing && (
        <div className={styles.modalBackdrop} onClick={() => setEditing(null)}>
          <form
            className={styles.modal}
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHead}>
              <h2>{editing._id ? `Edit ${editing.name}` : "Add New Project"}</h2>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setEditing(null)}
              >
                ✕
              </button>
            </div>

            {formError && <div className={styles.formError}>{formError}</div>}

            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Project Name *</span>
                <input
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>URL Slug</span>
                <input
                  placeholder="auto-generated if empty"
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>Location *</span>
                <input
                  value={editing.location}
                  onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>MahaRERA Number</span>
                <input
                  value={editing.rera_number}
                  onChange={(e) => setEditing({ ...editing, rera_number: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>Land Area</span>
                <input
                  placeholder="e.g. 23.82 Acres"
                  value={editing.land_area}
                  onChange={(e) => setEditing({ ...editing, land_area: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>Plot Sizes</span>
                <input
                  placeholder="e.g. 1,100–2,500 sq ft"
                  value={editing.plot_sizes}
                  onChange={(e) => setEditing({ ...editing, plot_sizes: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>Theme</span>
                <input
                  value={editing.theme}
                  onChange={(e) => setEditing({ ...editing, theme: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>Internal Roads</span>
                <input
                  value={editing.roads}
                  onChange={(e) => setEditing({ ...editing, roads: e.target.value })}
                />
              </label>
            </div>

            <label className={styles.field}>
              <span>Tagline</span>
              <input
                value={editing.tagline}
                onChange={(e) => setEditing({ ...editing, tagline: e.target.value })}
              />
            </label>

            <label className={styles.field}>
              <span>Description</span>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </label>

            <div className={styles.toggles}>
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                Featured on Homepage
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={editing.isPublished !== false}
                  onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
                />
                Published
              </label>
            </div>

            {/* ImageKit WebP Uploaders */}
            <div className={styles.uploadBox}>
              <h3>ImageKit WebP Uploads</h3>
              {(["heroImage", "overviewImage", "layoutImage", "qrImage"] as const).map(
                (field) => (
                  <div key={field} className={styles.uploadRow}>
                    <span className={styles.uploadLabel}>{field}</span>
                    <input
                      type="text"
                      value={editing[field] ?? ""}
                      placeholder="https://ik.imagekit.io/...?tr=f-webp,q-82"
                      onChange={(e) =>
                        setEditing({ ...editing, [field]: e.target.value })
                      }
                    />
                    <label className={styles.fileBtn}>
                      {uploading === field ? "Uploading..." : "Upload WebP"}
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadFile(f, field);
                        }}
                      />
                    </label>
                  </div>
                )
              )}

              <div className={styles.galleryBox}>
                <div className={styles.galleryHead}>
                  <span>Gallery ({editing.gallery.length} images)</span>
                  <label className={styles.fileBtn}>
                    {uploading === "gallery" ? "Uploading..." : "+ Add Gallery Image"}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadFile(f, "gallery");
                      }}
                    />
                  </label>
                </div>
                <div className={styles.galleryThumbs}>
                  {editing.gallery.map((g, idx) => (
                    <div key={`${g}-${idx}`} className={styles.thumb}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- gallery thumbnail */}
                      <img src={g} alt="" />
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            gallery: editing.gallery.filter((_, i) => i !== idx),
                          })
                        }
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.modalFoot}>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className={styles.primaryBtn}>
                {saving ? "Saving..." : "Save to MongoDB"}
              </button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={`${styles.toast} ${toast.type === "success" ? styles.toastSuccess : styles.toastError}`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
