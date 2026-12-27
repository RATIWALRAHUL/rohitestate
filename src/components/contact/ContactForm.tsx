"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/seo";
import { validateInquiry } from "@/lib/validateInquiry";
import styles from "./ContactForm.module.css";

const PROJECTS = [
  "Not sure yet — need guidance",
  "The Riyasat Sankalp",
  "Sankalp Meadows",
  "Riyasat Bliss",
  "Riyasat Montera",
  "Riyasat Royalcrest",
];

const NODES = ["Panvel", "Ulwe", "Kharghar", "Taloja", "Dronagiri", "Any node"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [node, setNode] = useState("Panvel");
  const [project, setProject] = useState(PROJECTS[0]);
  const [visitDate, setVisitDate] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot — never shown to real users
  const [submitted, setSubmitted] = useState(false);

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (saving) return; // guard against double-submit beyond the disabled button

    const validationError = validateInquiry({ name, phone, visitDate, message });
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setSaving(true);
    setFormError(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          node,
          project,
          visitDate,
          message,
          company,
          source: "contact-page",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data?.error || data?.warning || "Could not submit your request. Please try again.");
        return;
      }

      const text = [
        `Hi Rohit, I'd like to schedule a consultation / site visit.`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Preferred Node: ${node}`,
        `Project: ${project}`,
        visitDate ? `Preferred Date: ${visitDate}` : null,
        message ? `Notes: ${message}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      setWaUrl(`${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`);
      setSubmitted(true);
    } catch {
      setFormError("Network error. Please check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  if (submitted) {
    return (
      <div className={styles.successCard}>
        <p className={styles.successBadge}>Inquiry Saved</p>
        <h3>Thank you, {name || "friend"}!</h3>
        <p>
          Your site-visit request has been received. Rohit Kumawat will reach out on{" "}
          <strong>{phone}</strong> shortly with honest answers and available slots.
        </p>
        <div className={styles.successActions}>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill"
            >
              <span>Message on WhatsApp (Optional)</span>
            </a>
          )}
          <a href={CONTACT.tel} className="pill pill-dark">
            <span>Call {CONTACT.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setVisitDate("");
              setMessage("");
              setWaUrl("");
            }}
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        name="company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />

      <div className={styles.formHead}>
        <h2 className={styles.formTitle}>Book a Guided Site Visit</h2>
        <p className={styles.formSub}>
          Takes 30 seconds — your inquiry is saved directly for Rohit Kumawat.
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          style={{
            padding: "12px 14px",
            borderRadius: 12,
            background: "#fff2f2",
            border: "1px solid #f4c2c2",
            color: "#981b1b",
            fontSize: 13.5,
            fontWeight: 500,
          }}
        >
          {formError}
        </div>
      )}

      <div className={styles.row2}>
        <div className={styles.floatField}>
          <input
            id="contact-name"
            type="text"
            required
            placeholder=" "
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
          />
          <label htmlFor="contact-name" className={styles.label}>
            Full Name *
          </label>
        </div>

        <div className={styles.floatField}>
          <input
            id="contact-phone"
            type="tel"
            required
            placeholder=" "
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={styles.input}
          />
          <label htmlFor="contact-phone" className={styles.label}>
            Phone / WhatsApp Number *
          </label>
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.floatField}>
          <select
            id="contact-node"
            value={node}
            onChange={(e) => setNode(e.target.value)}
            className={`${styles.input} ${styles.select}`}
          >
            {NODES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <label htmlFor="contact-node" className={`${styles.label} ${styles.labelPinned}`}>
            Preferred Node
          </label>
          <svg
            className={styles.chevron}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className={styles.floatField}>
          <input
            id="contact-date"
            type="date"
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
            className={`${styles.input} ${styles.dateInput}`}
          />
          <label htmlFor="contact-date" className={`${styles.label} ${styles.labelPinned}`}>
            Preferred Visit Date (Optional)
          </label>
        </div>
      </div>

      <div className={styles.floatField}>
        <select
          id="contact-project"
          value={project}
          onChange={(e) => setProject(e.target.value)}
          className={`${styles.input} ${styles.select}`}
        >
          {PROJECTS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <label htmlFor="contact-project" className={`${styles.label} ${styles.labelPinned}`}>
          Interested Project
        </label>
        <svg
          className={styles.chevron}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className={styles.floatField}>
        <textarea
          id="contact-message"
          rows={4}
          placeholder=" "
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${styles.input} ${styles.textarea}`}
        />
        <label htmlFor="contact-message" className={`${styles.label} ${styles.labelTextarea}`}>
          Your Requirements or Questions
        </label>
      </div>

      <div className={styles.formFooter}>
        <button type="submit" disabled={saving} className={styles.submitBtn}>
          <span>{saving ? "Submitting..." : "Submit Site Visit Request"}</span>
          <span className={`${styles.submitArrow} ${saving ? styles.saving : ""}`} aria-hidden>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
        <p className={styles.note}>Zero spam, zero pressure. Direct advisory response.</p>
      </div>
    </form>
  );
}
