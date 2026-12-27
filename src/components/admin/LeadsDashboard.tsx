"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import styles from "./LeadsDashboard.module.css";

interface Lead {
  _id: string;
  name: string;
  phone: string;
  node?: string;
  project?: string;
  visitDate?: string;
  message?: string;
  status: "new" | "contacted" | "visit-scheduled" | "closed";
  adminNotes?: string;
  createdAt: string;
}

interface ToastState {
  id: number;
  kind: "success" | "error";
  text: string;
}

const STATUS_OPTIONS: {
  value: Lead["status"];
  label: string;
  hint: string;
  dot: string;
}[] = [
  { value: "new", label: "New", hint: "Awaiting first reply", dot: "#0e63a8" },
  { value: "contacted", label: "Contacted", hint: "In conversation", dot: "#b7791f" },
  { value: "visit-scheduled", label: "Visit Scheduled", hint: "Site visit booked", dot: "#15803d" },
  { value: "closed", label: "Closed", hint: "Completed or archived", dot: "#64748b" },
];

function getStatusMeta(status: Lead["status"]) {
  return STATUS_OPTIONS.find((s) => s.value === status) ?? STATUS_OPTIONS[0];
}

function buildWhatsAppHref(lead: Lead) {
  const digits = lead.phone.replace(/\D/g, "");
  const phone = digits.length === 10 ? `91${digits}` : digits;
  const projectLabel = lead.project || "plots in Navi Mumbai";
  const msg = `Hi ${lead.name}, this is Rohit Kumawat from PlotInNaviMumbai.com regarding your inquiry for ${projectLabel}. When would be a good time to speak?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

function formatCreatedAt(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusDropdown({
  value,
  disabled,
  onChange,
}: {
  value: Lead["status"];
  disabled?: boolean;
  onChange: (next: Lead["status"]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; openUp: boolean }>({
    top: 0,
    left: 0,
    openUp: false,
  });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const meta = getStatusMeta(value);

  useEffect(() => {
    if (!open) return;

    const closeOnOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const closeOnEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const closeOnScroll = () => setOpen(false);

    document.addEventListener("mousedown", closeOnOutside);
    document.addEventListener("keydown", closeOnEsc);
    window.addEventListener("scroll", closeOnScroll, true);
    window.addEventListener("resize", closeOnScroll);

    return () => {
      document.removeEventListener("mousedown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEsc);
      window.removeEventListener("scroll", closeOnScroll, true);
      window.removeEventListener("resize", closeOnScroll);
    };
  }, [open]);

  const toggle = () => {
    if (disabled) return;
    if (!open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const menuHeight = 224;
      const menuWidth = 216;
      const openUp = window.innerHeight - rect.bottom < menuHeight + 16;
      const left = Math.min(
        Math.max(12, rect.left),
        window.innerWidth - menuWidth - 12
      );
      setCoords({
        top: openUp ? rect.top - 8 : rect.bottom + 8,
        left,
        openUp,
      });
    }
    setOpen((prev) => !prev);
  };

  return (
    <div className={styles.statusWrap}>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`${styles.statusTrigger} ${styles[`st_${value.replace("-", "_")}`]}`}
      >
        <span className={styles.statusDot} style={{ background: meta.dot }} />
        <span>{meta.label}</span>
        <svg
          width="13"
          height="13"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
        >
          <path
            d="M2.5 4.5L6 8L9.5 4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          ref={menuRef}
          role="listbox"
          className={`${styles.statusMenu} ${coords.openUp ? styles.statusMenuUp : ""}`}
          style={{ top: coords.top, left: coords.left }}
        >
          {STATUS_OPTIONS.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                className={`${styles.statusOption} ${active ? styles.statusOptionActive : ""}`}
                onClick={() => {
                  setOpen(false);
                  if (!active) onChange(opt.value);
                }}
              >
                <span className={styles.statusDot} style={{ background: opt.dot }} />
                <span className={styles.statusOptionText}>
                  <span className={styles.statusOptionLabel}>{opt.label}</span>
                  <span className={styles.statusOptionHint}>{opt.hint}</span>
                </span>
                {active && (
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function LeadsDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [drawerNote, setDrawerNote] = useState("");
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((kind: "success" | "error", text: string) => {
    const id = Date.now();
    setToast({ id, kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3000);
  }, []);

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filter !== "all") params.set("status", filter);
      if (query.trim()) params.set("q", query.trim());
      const res = await fetch(`/api/inquiries?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not load inquiries.");
        setLeads([]);
      } else {
        setLeads(data.inquiries ?? []);
      }
    } catch {
      setError("Network error while loading leads.");
    } finally {
      setLoading(false);
    }
  }, [filter, query]);

  useEffect(() => {
    const t = setTimeout(loadLeads, 150);
    return () => clearTimeout(t);
  }, [loadLeads]);

  const selectedLead = useMemo(
    () => leads.find((l) => l._id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  );

  useEffect(() => {
    if (selectedLead) {
      setDrawerNote(selectedLead.adminNotes ?? "");
    }
  }, [selectedLead]);

  useEffect(() => {
    if (!selectedLead) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedLeadId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedLead]);

  const counts = useMemo(() => {
    const c = { total: leads.length, new: 0, contacted: 0, visit: 0, closed: 0 };
    for (const l of leads) {
      if (l.status === "new") c.new++;
      if (l.status === "contacted") c.contacted++;
      if (l.status === "visit-scheduled") c.visit++;
      if (l.status === "closed") c.closed++;
    }
    return c;
  }, [leads]);

  const updateLead = async (
    id: string,
    patch: Partial<Lead>,
    successMsg?: string
  ) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data?.error || "Could not update lead.");
        return false;
      }
      setLeads((prev) => prev.map((l) => (l._id === id ? data.inquiry : l)));
      showToast("success", successMsg || "Lead updated.");
      return true;
    } catch {
      showToast("error", "Network error while updating lead.");
      return false;
    } finally {
      setBusyId(null);
    }
  };

  const deleteLead = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        showToast("error", data?.error || "Could not delete lead.");
        return;
      }
      setLeads((prev) => prev.filter((l) => l._id !== id));
      setConfirmDeleteId(null);
      if (selectedLeadId === id) setSelectedLeadId(null);
      showToast("success", "Lead deleted permanently.");
    } catch {
      showToast("error", "Network error while deleting lead.");
    } finally {
      setBusyId(null);
    }
  };

  const copyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      showToast("success", `Copied ${phone}`);
    } catch {
      showToast("error", "Could not copy phone number.");
    }
  };

  const exportCsv = () => {
    if (leads.length === 0) {
      showToast("error", "No leads to export.");
      return;
    }
    const header = ["Name", "Phone", "Node", "Project", "Visit Date", "Status", "Message", "Notes", "Created At"];
    const escape = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [
        l.name,
        l.phone,
        l.node ?? "",
        l.project ?? "",
        l.visitDate ?? "",
        getStatusMeta(l.status).label,
        l.message ?? "",
        l.adminNotes ?? "",
        new Date(l.createdAt).toISOString(),
      ]
        .map(escape)
        .join(",")
    );
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plotinnavimumbai-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("success", `Exported ${leads.length} lead${leads.length === 1 ? "" : "s"} to CSV.`);
  };

  return (
    <div className={styles.wrap}>
      {/* Summary Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Leads</span>
          <span className={styles.statValue}>{counts.total}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>New</span>
          <span className={styles.statValue}>{counts.new}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Contacted</span>
          <span className={styles.statValue}>{counts.contacted}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Visit Scheduled</span>
          <span className={styles.statValue}>{counts.visit}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Closed</span>
          <span className={styles.statValue}>{counts.closed}</span>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.toolbar}>
        <div className={styles.tabs}>
          {[{ value: "all", label: "All" }, ...STATUS_OPTIONS].map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setFilter(t.value)}
              className={`${styles.tab} ${filter === t.value ? styles.tabActive : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className={styles.toolbarRight}>
          <input
            type="search"
            placeholder="Search name, phone, project..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.search}
          />
          <button type="button" onClick={exportCsv} className={styles.secondaryBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 3V15M12 15L7 10M12 15L17 10M5 20H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Export CSV
          </button>
          <button type="button" onClick={loadLeads} className={styles.refreshBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M20 11A8 8 0 1 0 18 16.5M20 4V11H13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className={styles.errorBanner}>
          <strong>Could not load leads:</strong> {error}
        </div>
      )}

      {loading ? (
        <div className={styles.tableCard}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <tbody>
                {Array.from({ length: 6 }).map((_, row) => (
                  <tr key={row} className={styles.row}>
                    {Array.from({ length: 6 }).map((__, col) => (
                      <td key={col}>
                        <Skeleton height={14} width={col === 0 ? "80%" : "60%"} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : leads.length === 0 ? (
        <div className={styles.emptyBox}>
          <p>No inquiries found.</p>
          <span>Try clearing your search filter or submit a new inquiry from /contact.</span>
        </div>
      ) : (
        <div className={styles.tableCard}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.stickyLeft}>Lead</th>
                  <th>Project &amp; Node</th>
                  <th>Visit Date</th>
                  <th>Message &amp; Notes</th>
                  <th>Status</th>
                  <th className={styles.stickyRight}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => {
                  const isBusy = busyId === l._id;
                  const confirming = confirmDeleteId === l._id;
                  return (
                    <tr key={l._id} className={styles.row}>
                      <td className={styles.stickyLeft}>
                        <div className={styles.leadName}>{l.name}</div>
                        <a href={`tel:${l.phone}`} className={styles.leadPhone}>
                          {l.phone}
                        </a>
                        <div className={styles.leadDate}>{formatCreatedAt(l.createdAt)}</div>
                      </td>
                      <td>
                        <div className={styles.projectText}>{l.project || "General Guidance"}</div>
                        <div className={styles.nodeBadge}>{l.node || "Any node"}</div>
                      </td>
                      <td className={styles.visitCell}>{l.visitDate || "—"}</td>
                      <td className={styles.msgCell}>
                        {l.message ? (
                          <p className={styles.msgText}>{l.message}</p>
                        ) : (
                          <p className={styles.msgMuted}>No message added</p>
                        )}
                        {editingNoteId === l._id ? (
                          <div className={styles.noteEdit}>
                            <textarea
                              rows={2}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="Add internal follow-up note..."
                              autoFocus
                            />
                            <div className={styles.noteBtns}>
                              <button
                                type="button"
                                className={styles.noteSaveBtn}
                                disabled={isBusy}
                                onClick={async () => {
                                  const ok = await updateLead(
                                    l._id,
                                    { adminNotes: noteDraft },
                                    "Follow-up note saved."
                                  );
                                  if (ok) setEditingNoteId(null);
                                }}
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingNoteId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className={styles.noteBtn}
                            onClick={() => {
                              setEditingNoteId(l._id);
                              setNoteDraft(l.adminNotes ?? "");
                            }}
                          >
                            {l.adminNotes ? `Note: ${l.adminNotes}` : "+ Add note"}
                          </button>
                        )}
                      </td>
                      <td>
                        <StatusDropdown
                          value={l.status}
                          disabled={isBusy}
                          onChange={(next) =>
                            updateLead(
                              l._id,
                              { status: next },
                              `Status changed to ${getStatusMeta(next).label}.`
                            )
                          }
                        />
                      </td>
                      <td className={styles.stickyRight}>
                        <div className={styles.actions}>
                          <a
                            href={`tel:${l.phone}`}
                            className={styles.callBtn}
                            title={`Call ${l.name}`}
                            aria-label={`Call ${l.name}`}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                              <path
                                d="M22 16.92V19.92C22 20.48 21.55 20.94 21 20.99C20.38 21.04 19.77 21.07 19.16 21C10.56 20.06 3.94 13.44 3 4.84C2.93 4.23 2.96 3.62 3.01 3C3.06 2.45 3.52 2 4.08 2H7.08C7.58 2 8.01 2.36 8.09 2.86C8.26 3.93 8.56 4.97 8.99 5.95C9.14 6.3 9.06 6.71 8.78 6.98L7.48 8.28C8.82 10.97 11.03 13.18 13.72 14.52L15.02 13.22C15.29 12.94 15.7 12.86 16.05 13.01C17.03 13.44 18.07 13.74 19.14 13.91C19.64 13.99 20 14.42 20 14.92V16.92H22Z"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </a>
                          <a
                            href={buildWhatsAppHref(l)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.waBtn}
                            title={`WhatsApp ${l.name}`}
                          >
                            WA
                          </a>
                          <button
                            type="button"
                            onClick={() => copyPhone(l.phone)}
                            className={styles.iconBtn}
                            title="Copy phone number"
                            aria-label={`Copy ${l.phone}`}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                              <rect
                                x="9"
                                y="9"
                                width="11"
                                height="11"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.9"
                              />
                              <path
                                d="M5 15H4A2 2 0 0 1 2 13V4A2 2 0 0 1 4 2H13A2 2 0 0 1 15 4V5"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedLeadId(l._id)}
                            className={styles.viewBtn}
                            title="View full details"
                          >
                            Details
                          </button>
                          {confirming ? (
                            <div className={styles.confirmRow}>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => deleteLead(l._id)}
                                className={styles.confirmDelBtn}
                              >
                                {isBusy ? "..." : "Yes"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className={styles.cancelDelBtn}
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(l._id)}
                              className={styles.delBtn}
                              title="Delete lead"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className={styles.tableFooter}>
            <span>
              Showing <strong>{leads.length}</strong> {leads.length === 1 ? "inquiry" : "inquiries"}
            </span>
            <span className={styles.scrollHint}>Scroll horizontally on narrow screens →</span>
          </div>
        </div>
      )}

      {/* Slide-over Lead Details Drawer */}
      {selectedLead && (
        <div
          className={styles.drawerBackdrop}
          onClick={() => setSelectedLeadId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Lead details for ${selectedLead.name}`}
        >
          <aside className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHead}>
              <div>
                <p className={styles.drawerEyebrow}>Inquiry Details</p>
                <h3 className={styles.drawerTitle}>{selectedLead.name}</h3>
                <p className={styles.drawerMeta}>
                  Received {formatCreatedAt(selectedLead.createdAt)}
                </p>
              </div>
              <button
                type="button"
                className={styles.drawerClose}
                onClick={() => setSelectedLeadId(null)}
                aria-label="Close drawer"
              >
                ×
              </button>
            </div>

            <div className={styles.drawerBody}>
              <div className={styles.drawerQuickRow}>
                <a href={`tel:${selectedLead.phone}`} className={styles.drawerCall}>
                  Call {selectedLead.phone}
                </a>
                <a
                  href={buildWhatsAppHref(selectedLead)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.drawerWa}
                >
                  Open WhatsApp
                </a>
              </div>

              <div className={styles.detailGrid}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Status</span>
                  <StatusDropdown
                    value={selectedLead.status}
                    disabled={busyId === selectedLead._id}
                    onChange={(next) =>
                      updateLead(
                        selectedLead._id,
                        { status: next },
                        `Status changed to ${getStatusMeta(next).label}.`
                      )
                    }
                  />
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Preferred Node</span>
                  <span className={styles.detailValue}>{selectedLead.node || "Any node"}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Interested Project</span>
                  <span className={styles.detailValue}>
                    {selectedLead.project || "General Guidance"}
                  </span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Preferred Visit Date</span>
                  <span className={styles.detailValue}>{selectedLead.visitDate || "Not specified"}</span>
                </div>
              </div>

              <div className={styles.drawerBlock}>
                <span className={styles.detailLabel}>Buyer Message</span>
                <p className={styles.drawerMessage}>
                  {selectedLead.message || "No message was included with this inquiry."}
                </p>
              </div>

              <div className={styles.drawerBlock}>
                <label htmlFor="drawer-note" className={styles.detailLabel}>
                  Internal Follow-up Notes
                </label>
                <textarea
                  id="drawer-note"
                  rows={4}
                  value={drawerNote}
                  onChange={(e) => setDrawerNote(e.target.value)}
                  placeholder="Write call summary, budget discussion, next follow-up date..."
                  className={styles.drawerTextarea}
                />
                <div className={styles.drawerNoteActions}>
                  <button
                    type="button"
                    disabled={busyId === selectedLead._id}
                    className={styles.noteSaveBtn}
                    onClick={() =>
                      updateLead(
                        selectedLead._id,
                        { adminNotes: drawerNote },
                        "Internal note saved."
                      )
                    }
                  >
                    Save Note
                  </button>
                  <button
                    type="button"
                    onClick={() => copyPhone(selectedLead.phone)}
                    className={styles.secondaryBtn}
                  >
                    Copy Phone
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.drawerFooter}>
              <button
                type="button"
                disabled={busyId === selectedLead._id}
                className={styles.delBtn}
                onClick={() => deleteLead(selectedLead._id)}
              >
                Delete Lead Permanently
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`${styles.toast} ${
            toast.kind === "error" ? styles.toastError : styles.toastSuccess
          }`}
        >
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
