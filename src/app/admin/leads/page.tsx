import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { LeadsDashboard } from "@/components/admin/LeadsDashboard";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leads Admin — PlotInNaviMumbai",
  robots: { index: false, follow: false },
};

export default async function AdminLeadsPage() {
  await requireAdminPage();
  return (
    <AdminShell
      title="Leads & Inquiries"
      subtitle="Track site visit requests, update statuses, add notes, call or WhatsApp buyers."
    >
      <LeadsDashboard />
    </AdminShell>
  );
}
