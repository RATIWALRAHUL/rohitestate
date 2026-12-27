import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Site Settings — PlotInNaviMumbai Admin",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  await requireAdminPage();
  return (
    <AdminShell
      title="Site Settings & Content"
      subtitle="Manage business contact info, hero copy, footer disclaimer and social links in MongoDB."
    >
      <SettingsManager />
    </AdminShell>
  );
}
