import Link from "next/link";
import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAllProjects } from "@/lib/projects";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website Pages — PlotInNaviMumbai Admin",
  robots: { index: false, follow: false },
};

const CORE_PAGES = [
  { route: "/", name: "Homepage", type: "Editorial Landing", note: "Hero slider, Founder, Process, Townships, Trust, Services, Promises, CTA" },
  { route: "/why-navi-mumbai", name: "Why Navi Mumbai", type: "Content Page", note: "6 infrastructure catalysts & 5 focus nodes" },
  { route: "/services", name: "Services", type: "Content Page", note: "Residential, Commercial, Document Verification & Site Visits" },
  { route: "/about", name: "About Us", type: "Founder Page", note: "Rohit Kumawat story, principles, process & promises" },
  { route: "/contact", name: "Contact Us", type: "Lead Capture", note: "Floating-label form connected to MongoDB + WhatsApp" },
];

export default async function AdminPagesDirectory() {
  await requireAdminPage();
  const projects = getAllProjects();

  return (
    <AdminShell
      title="Website Pages & Routes"
      subtitle="Quick overview of every live page and dynamic property route."
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#071525", marginBottom: 14 }}>
            Core Website Pages ({CORE_PAGES.length})
          </h2>
          <div style={{ background: "#fff", border: "1px solid #e2ebf1", borderRadius: 18, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 640 }}>
              <thead>
                <tr style={{ background: "#f5f9fc", borderBottom: "1px solid #e2ebf1", textAlign: "left" }}>
                  <th style={{ padding: "14px 18px" }}>Page</th>
                  <th style={{ padding: "14px 18px" }}>Route</th>
                  <th style={{ padding: "14px 18px" }}>Type</th>
                  <th style={{ padding: "14px 18px" }}>Includes</th>
                  <th style={{ padding: "14px 18px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {CORE_PAGES.map((p) => (
                  <tr key={p.route} style={{ borderBottom: "1px solid #eef3f7" }}>
                    <td style={{ padding: "14px 18px", fontWeight: 600, color: "#071525" }}>{p.name}</td>
                    <td style={{ padding: "14px 18px", color: "#3d637b", fontFamily: "monospace" }}>{p.route}</td>
                    <td style={{ padding: "14px 18px" }}>{p.type}</td>
                    <td style={{ padding: "14px 18px", color: "#5b7184" }}>{p.note}</td>
                    <td style={{ padding: "14px 18px" }}>
                      <Link href={p.route} style={{ fontWeight: 700, color: "#071525" }}>
                        Open ↗
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#071525", marginBottom: 14 }}>
            Dynamic Property Pages ({projects.length})
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {projects.map((p) => (
              <div
                key={p.slug}
                style={{
                  background: "#fff",
                  border: "1px solid #e2ebf1",
                  borderRadius: 16,
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <p style={{ fontWeight: 700, color: "#071525", fontSize: 16 }}>{p.name}</p>
                <p style={{ fontSize: 12.5, color: "#3d637b", fontFamily: "monospace" }}>
                  /properties/{p.slug}
                </p>
                <p style={{ fontSize: 13, color: "#5b7184" }}>
                  {p.land_area} · RERA {p.rera_number}
                </p>
                <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                  <Link href={`/properties/${p.slug}`} style={{ fontSize: 13, fontWeight: 700, color: "#071525" }}>
                    View Live ↗
                  </Link>
                  <Link href="/admin/projects" style={{ fontSize: 13, fontWeight: 600, color: "#3d637b" }}>
                    Manage
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
