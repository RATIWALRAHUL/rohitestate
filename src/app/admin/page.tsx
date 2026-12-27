import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Overview — PlotInNaviMumbai",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  await requireAdminPage();
  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Live MongoDB Atlas status, ImageKit WebP media sync, projects & leads."
    >
      <AdminOverview />
    </AdminShell>
  );
}
