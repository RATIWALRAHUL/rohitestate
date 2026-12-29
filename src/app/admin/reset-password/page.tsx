"use client";

import Link from "next/link";
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "../Auth.module.css";

function ResetFormInner() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const strength =
    password.length === 0
      ? 0
      : (password.length >= 8 ? 34 : 15) +
        (/[A-Z]/.test(password) ? 22 : 0) +
        (/[0-9]/.test(password) ? 22 : 0) +
        (/[^A-Za-z0-9]/.test(password) ? 22 : 0);

  const strengthColor =
    strength >= 75 ? "#166534" : strength >= 45 ? "#b45309" : "#b91c1c";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to reset password.");
      } else {
        setDone(true);
        setTimeout(() => router.replace("/admin/login"), 1800);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Invalid Reset Link</h2>
        <p className={styles.cardSub}>
          This URL is missing a reset token. Request a fresh link to reset your password.
        </p>
        <Link href="/admin/forgot-password" className={styles.submitBtn} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          Request New Link
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>Set New Password</h2>
        <p className={styles.cardSub}>Choose a strong password (minimum 8 characters).</p>
      </div>

      {error && <div className={styles.errorBox}>{error}</div>}
      {done && (
        <div className={styles.infoBox}>
          Password updated successfully! Redirecting to Sign In...
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.floatField}>
          <input
            id="new-password"
            type={showPwd ? "text" : "password"}
            required
            minLength={8}
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
          />
          <label htmlFor="new-password" className={styles.label}>
            New Password
          </label>
          <button
            type="button"
            className={styles.eyeBtn}
            onClick={() => setShowPwd((v) => !v)}
          >
            {showPwd ? "Hide" : "Show"}
          </button>
        </div>

        {password.length > 0 && (
          <div className={styles.strengthWrap}>
            <div className={styles.strengthBar}>
              <div
                className={styles.strengthFill}
                style={{ width: `${Math.min(100, strength)}%`, background: strengthColor }}
              />
            </div>
            <span>
              Strength: {strength >= 75 ? "Strong" : strength >= 45 ? "Medium" : "Weak"}
            </span>
          </div>
        )}

        <div className={styles.floatField}>
          <input
            id="confirm-password"
            type={showPwd ? "text" : "password"}
            required
            placeholder=" "
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={styles.input}
          />
          <label htmlFor="confirm-password" className={styles.label}>
            Confirm Password
          </label>
        </div>

        <button type="submit" disabled={loading || done} className={styles.submitBtn}>
          {loading ? "Updating..." : "Update Password"}
        </button>
      </form>

      <div className={styles.linksRow}>
        <Link href="/admin/login">← Back to Sign In</Link>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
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
            Security Verification
          </p>
          <h1 className={styles.brandTitle}>Create a strong new password.</h1>
          <p className={styles.brandSub}>
            Once saved, your reset link is immediately invalidated so it can never be reused.
          </p>
        </div>
        <p aria-hidden className={styles.bgWord}>
          SECURE
        </p>
      </aside>

      <main className={styles.formPanel}>
        <Suspense fallback={<p>Loading...</p>}>
          <ResetFormInner />
        </Suspense>
      </main>
    </div>
  );
}
