"use client";

import { useCallback, useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/Skeleton";

interface MediaFile {
  fileId: string;
  name: string;
  url: string;
  webpUrl: string;
  thumbnail: string;
  size: number;
  filePath: string;
}

export function MediaLibrary() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/media", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not load ImageKit media.");
        setFiles([]);
      } else {
        setFiles(data.files ?? []);
      }
    } catch {
      setError("Network error while loading media.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList?.length) return;
    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(fileList)) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", "/plotinnavimumbai/library");
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setError(data?.error || "Upload failed.");
        }
      }
      await load();
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (fileId: string) => {
    if (!window.confirm("Delete this file from ImageKit permanently?")) return;
    const res = await fetch(`/api/media?fileId=${encodeURIComponent(fileId)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setFiles((prev) => prev.filter((f) => f.fileId !== fileId));
    }
  };

  const copyUrl = async (fileId: string, url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedId(fileId);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <p style={{ fontSize: 14, color: "#5b7184" }}>
          {files.length} files stored on ImageKit (served automatically as compressed WebP).
        </p>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            onClick={load}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #cfdce6",
              background: "#fff",
              color: "#071525",
              fontWeight: 600,
              fontSize: 13.5,
            }}
          >
            Refresh
          </button>
          <label
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              background: "#071525",
              color: "#f6df96",
              fontWeight: 700,
              fontSize: 13.5,
              cursor: "pointer",
            }}
          >
            {uploading ? "Uploading..." : "+ Upload Images"}
            <input
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => handleUpload(e.target.files)}
            />
          </label>
        </div>
      </div>

      {error && (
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
          {error}
        </div>
      )}

      {loading ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} height={150} />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div
          style={{
            padding: 48,
            textAlign: "center",
            background: "#fff",
            border: "1px dashed #cfdce6",
            borderRadius: 18,
            color: "#5b7184",
          }}
        >
          No files in ImageKit yet. Upload an image above or run Seed + Upload from Overview.
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {files.map((f) => (
            <div
              key={f.fileId}
              style={{
                background: "#ffffff",
                border: "1px solid #e2ebf1",
                borderRadius: 16,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- ImageKit thumbnail */}
              <img
                src={f.thumbnail}
                alt={f.name}
                style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
              />
              <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                <p
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "#071525",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  title={f.name}
                >
                  {f.name}
                </p>
                <p style={{ fontSize: 11.5, color: "#6b7e8f" }}>
                  {Math.round(f.size / 1024)} KB · WebP Ready
                </p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => copyUrl(f.fileId, f.webpUrl)}
                    style={{
                      flex: 1,
                      padding: "6px 10px",
                      borderRadius: 8,
                      border: 0,
                      background: "#071525",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {copiedId === f.fileId ? "Copied!" : "Copy WebP URL"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(f.fileId)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 8,
                      border: "1px solid #f0c9c9",
                      background: "#fff5f5",
                      color: "#a12626",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
