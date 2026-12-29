"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "../Auth.module.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ message: string; devResetUrl?: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not generate reset link.");
      } else {
        setResult(data);
      }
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
            Account Recovery
          </p>
          <h1 className={styles.brandTitle}>Reset your admin password securely.</h1>
          <p className={styles.brandSub}>
            Reset tokens are cryptographically random, SHA-256 hashed in MongoDB, single-use,
            and automatically expire after 15 minutes.
          </p>
        </div>
        <div className={styles.secBadges}>
          <span className={styles.secBadge}>15-Min Expiry</span>
          <span className={styles.secBadge}>SHA-256 Hashed Token</span>
        </div>
        <p aria-hidden className={styles.bgWord}>
          RESET
        </p>
      </aside>

      <main className={styles.formPanel}>
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Forgot Password</h2>
            <p className={styles.cardSub}>
              Enter your registered admin email to generate a secure password reset link.
            </p>
          </div>

          {error && <div className={styles.errorBox}>{error}</div>}
          {result && (
            <div className={styles.infoBox}>
              <p>{result.message}</p>
              {result.devResetUrl && (
                <>
                  <p style={{ marginTop: 8, fontWeight: 600 }}>
                    Local dev reset link (no EMAIL_API_KEY set):
                  </p>
                  <Link href={result.devResetUrl}>Open Reset Password Form →</Link>
                </>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.floatField}>
              <input
                id="forgot-email"
                type="email"
                required
                autoComplete="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
              />
              <label htmlFor="forgot-email" className={styles.label}>
                Admin Email
              </label>
            </div>

            <button type="submit" disabled={loading} className={styles.submitBtn}>
              {loading ? "Generating Link..." : "Send Reset Link"}
            </button>
          </form>

          <div className={styles.linksRow}>
            <Link href="/admin/login">← Back to Sign In</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
