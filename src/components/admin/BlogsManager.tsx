"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/Skeleton";
import styles from "./BlogsManager.module.css";

interface BlogPost {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  readTime: string;
  author: string;
  published: boolean;
  publishedAt: string;
}

interface FormState {
  title: string;
  slug: string;
  category: string;
  author: string;
  coverImage: string;
  excerpt: string;
  content: string;
  published: boolean;
}

const EMPTY_FORM: FormState = {
  title: "",
  slug: "",
  category: "Buyer Guide",
  author: "Rohit Kumawat",
  coverImage: "https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/panvel-gated-township.webp?tr=f-webp,q-82",
  excerpt: "",
  content: "",
  published: true,
};

export function BlogsManager() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const showToast = useCallback((kind: "success" | "error", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => setToast(null), 3000);
  }, []);

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/blogs?all=1", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data?.error || "Could not load blog posts.");
      } else {
        setBlogs(data.blogs ?? []);
      }
    } catch {
      showToast("error", "Network error loading blog posts.");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  const startCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setShowForm(true);
  };

  const startEdit = (post: BlogPost) => {
    setEditingId(post._id);
    setForm({
      title: post.title,
      slug: post.slug,
      category: post.category,
      author: post.author,
      coverImage: post.coverImage,
      excerpt: post.excerpt,
      content: post.content,
      published: post.published,
    });
    setFormError(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setFormError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "/plotinnavimumbai/blogs");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data?.error || "Image upload failed.");
        return;
      }
      setForm((prev) => ({ ...prev, coverImage: data.webpUrl || data.url }));
      showToast("success", "Cover image uploaded to ImageKit (WebP).");
    } catch {
      setFormError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!form.title.trim()) {
      setFormError("Article title is required.");
      return;
    }
    if (!form.excerpt.trim()) {
      setFormError("Short summary / excerpt is required.");
      return;
    }
    if (!form.content.trim()) {
      setFormError("Article content is required.");
      return;
    }

    setSaving(true);
    try {
      const url = editingId ? `/api/blogs/${editingId}` : "/api/blogs";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data?.error || "Could not save article.");
        return;
      }
      if (editingId) {
        setBlogs((prev) => prev.map((b) => (b._id === editingId ? data.blog : b)));
        showToast("success", "Article updated successfully.");
      } else {
        setBlogs((prev) => [data.blog, ...prev]);
        showToast("success", "Article published successfully.");
      }
      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
    } catch {
      setFormError("Network error while saving article.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      if (!res.ok) {
        showToast("error", "Could not delete article.");
        return;
      }
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      setConfirmDeleteId(null);
      showToast("success", "Article deleted.");
    } catch {
      showToast("error", "Network error while deleting article.");
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.topBar}>
        <p className={styles.countText}>
          <strong>{blogs.length}</strong> article{blogs.length === 1 ? "" : "s"} in MongoDB ·
          Live page: <Link href="/blog" target="_blank">/blog ↗</Link>
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" onClick={loadBlogs} className={styles.secondaryBtn}>
            Refresh
          </button>
          <button type="button" onClick={startCreate} className={styles.primaryBtn}>
            + New Article
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <div className={styles.formHead}>
            <h2 className={styles.formTitle}>
              {editingId ? "Edit Blog Article" : "Write New Blog Article"}
            </h2>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>

          {formError && <div className={styles.inlineError}>{formError}</div>}

          <div className={styles.row2}>
            <div className={styles.field}>
              <label htmlFor="blog-title">Title *</label>
              <input
                id="blog-title"
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. How to Check a 7/12 Extract Before Buying a Plot"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="blog-slug">URL Slug (optional)</label>
              <input
                id="blog-slug"
                type="text"
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                placeholder="auto-generated-from-title"
              />
            </div>
          </div>

          <div className={styles.row2}>
            <div className={styles.field}>
              <label htmlFor="blog-category">Category</label>
              <select
                id="blog-category"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              >
                <option value="Buyer Guide">Buyer Guide</option>
                <option value="Documentation">Documentation</option>
                <option value="Navi Mumbai Growth">Navi Mumbai Growth</option>
                <option value="MahaRERA">MahaRERA</option>
                <option value="Site Visit Tips">Site Visit Tips</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="blog-author">Author</label>
              <input
                id="blog-author"
                type="text"
                value={form.author}
                onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="blog-cover">Cover Image (URL or ImageKit WebP Upload)</label>
            <div className={styles.coverRow}>
              <input
                id="blog-cover"
                type="text"
                value={form.coverImage}
                onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))}
                placeholder="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/panvel-gated-township.webp?tr=f-webp,q-82 or https://ik.imagekit.io/..."
              />
              <label className={styles.uploadLabel}>
                {uploading ? "Uploading..." : "Upload Cover"}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  disabled={uploading}
                  onChange={(e) => handleUpload(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="blog-excerpt">Short Excerpt / Summary *</label>
            <textarea
              id="blog-excerpt"
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
              placeholder="A crisp 1–2 sentence summary shown on the /blog listing card and SEO meta description."
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="blog-content">Article Content *</label>
            <textarea
              id="blog-content"
              rows={10}
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              placeholder={"Write paragraphs separated by a blank line.\n\n## Section Heading\n\n- Bullet point one\n- Bullet point two"}
            />
            <span className={styles.hint}>
              Formatting supported: blank line for new paragraph, <code>## Heading</code> for
              subheadings, and <code>- item</code> for bullet lists.
            </span>
          </div>

          <label className={styles.checkRow}>
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
            />
            Publish immediately on /blog
          </label>

          <div className={styles.formActions}>
            <button type="submit" disabled={saving} className={styles.primaryBtn}>
              {saving ? "Saving..." : editingId ? "Save Changes" : "Create Article"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className={styles.listGrid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={styles.blogCard}>
              <Skeleton height="auto" width="100%" className={styles.blogImg} />
              <div className={styles.blogBody}>
                <Skeleton height={16} width="70%" />
                <Skeleton height={12} width="45%" />
              </div>
            </div>
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className={styles.emptyBox}>
          No blog posts yet. Click <strong>+ New Article</strong> to publish your first guide.
        </div>
      ) : (
        <div className={styles.listGrid}>
          {blogs.map((post) => (
            <article key={post._id} className={styles.blogCard}>
              {/* eslint-disable-next-line @next/next/no-img-element -- blog cover preview */}
              <img src={post.coverImage} alt={post.title} className={styles.blogImg} />
              <div className={styles.blogBody}>
                <div className={styles.badgeRow}>
                  <span className={styles.catBadge}>{post.category}</span>
                  <span className={post.published ? styles.statusPub : styles.statusDraft}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                </div>
                <h3 className={styles.blogTitle}>{post.title}</h3>
                <p className={styles.blogExcerpt}>{post.excerpt}</p>
                <p className={styles.blogMeta}>
                  {post.author} · {post.readTime} · /{post.slug}
                </p>
                <div className={styles.actionsRow}>
                  <button
                    type="button"
                    className={styles.editBtn}
                    onClick={() => startEdit(post)}
                  >
                    Edit
                  </button>
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className={styles.liveLink}
                  >
                    Live ↗
                  </Link>
                  {confirmDeleteId === post._id ? (
                    <>
                      <button
                        type="button"
                        className={styles.confirmYes}
                        onClick={() => handleDelete(post._id)}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className={styles.secondaryBtn}
                        onClick={() => setConfirmDeleteId(null)}
                      >
                        No
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className={styles.delBtn}
                      onClick={() => setConfirmDeleteId(post._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {toast && (
        <div
          role="status"
          className={`${styles.toast} ${
            toast.kind === "error" ? styles.toastError : styles.toastSuccess
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
