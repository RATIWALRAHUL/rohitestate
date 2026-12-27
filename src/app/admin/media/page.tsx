import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { MediaLibrary } from "@/components/admin/MediaLibrary";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Media Library — PlotInNaviMumbai Admin",
  robots: { index: false, follow: false },
};

export default async function AdminMediaPage() {
  await requireAdminPage();
  return (
    <AdminShell
      title="ImageKit Media Library"
      subtitle="Upload images, copy WebP CDN links, and manage all media assets."
    >
      <MediaLibrary />
    </AdminShell>
  );
}
