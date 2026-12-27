import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects Manager — PlotInNaviMumbai Admin",
  robots: { index: false, follow: false },
};

export default async function AdminProjectsPage() {
  await requireAdminPage();
  return (
    <AdminShell
      title="Projects & ImageKit Media"
      subtitle="Create, edit, publish and upload WebP images straight to ImageKit CDN."
    >
      <ProjectsManager />
    </AdminShell>
  );
}
