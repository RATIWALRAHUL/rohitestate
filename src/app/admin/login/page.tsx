"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import styles from "../Auth.module.css";

export default function AdminLoginPage() {
  const router = useRouter();
  const [needsSetup, setNeedsSetup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) {
          router.replace("/admin");
        } else if (d.needsSetup) {
          setNeedsSetup(true);
        }
      })
      .catch(() => {});
  }, [router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const endpoint = needsSetup ? "/api/auth/setup" : "/api/auth/login";
      const payload = needsSetup ? { name, email, password } : { email, password };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Authentication failed.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <aside className={styles.brandPanel}>
        {/* eslint-disable-next-line @next/next/no-img-element -- transparent white brand logo */}
        <img
          src="https://ik.imagekit.io/fny3bw0st/plotinnavimumbai/site/logo-light.webp?tr=f-webp,q-82,w-240"
          alt="PlotInNaviMumbai"
          className={styles.logo}
        />

        <div className={styles.brandCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden />
            Protected Admin Portal
          </p>
          <h1 className={styles.brandTitle}>
            Manage projects, WebP media &amp; buyer leads securely.
          </h1>
          <p className={styles.brandSub}>
            Encrypted scrypt password hashing, HMAC-signed HttpOnly session cookies, and
            one-time SHA-256 password reset tokens.
          </p>
        </div>

        <div className={styles.secBadges}>
          <span className={styles.secBadge}>scrypt Hashing</span>
          <span className={styles.secBadge}>HttpOnly Sessions</span>
          <span className={styles.secBadge}>HMAC-SHA256</span>
        </div>

        <p aria-hidden className={styles.bgWord}>
          ADMIN
        </p>
      </aside>

      <main className={styles.formPanel}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>
              {needsSetup ? "Create First Admin Account" : "Admin Sign In"}
            </h2>
            <p className={styles.cardSub}>
              {needsSetup
                ? "No admin account exists yet. Set up your credentials below — this locks automatically after creation."
                : "Sign in to access your PlotInNaviMumbai dashboard."}
            </p>
          </div>

          {error && <div className={styles.errorBox}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            {needsSetup && (
              <div className={styles.floatField}>
                <input
                  id="admin-name"
                  type="text"
                  required
                  placeholder=" "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.input}
                />
                <label htmlFor="admin-name" className={styles.label}>
                  Full Name
                </label>
              </div>
            )}

            <div className={styles.floatField}>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
              <label htmlFor="admin-email" className={styles.label}>
                Admin Email
              </label>
            </div>

            <div className={styles.floatField}>
              <input
                id="admin-password"
                type={showPwd ? "text" : "password"}
                required
                minLength={needsSetup ? 8 : 1}
                autoComplete={needsSetup ? "new-password" : "current-password"}
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
              />
              <label htmlFor="admin-password" className={styles.label}>
                Password
              </label>
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPwd((v) => !v)}
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                {showPwd ? "Hide" : "Show"}
              </button>
            </div>

            <button type="submit" disabled={loading} className={styles.submitBtn}>
              {loading
                ? needsSetup
                  ? "Creating Account..."
                  : "Signing In..."
                : needsSetup
                  ? "Create Admin Account"
                  : "Sign In to Dashboard"}
            </button>
          </form>

          <div className={styles.linksRow}>
            <Link href="/">← Back to site</Link>
            {!needsSetup && <Link href="/admin/forgot-password">Forgot password?</Link>}
          </div>
        </div>
      </main>
    </div>
  );
}
