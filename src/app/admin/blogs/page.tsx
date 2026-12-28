import { AdminShell } from "@/components/admin/AdminShell";
import { BlogsManager } from "@/components/admin/BlogsManager";
import { requireAdminPage } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  await requireAdminPage();
  return (
    <AdminShell
      title="Blog Posts"
      subtitle="Write, edit, upload WebP cover images, and publish buyer guides on /blog."
    >
      <BlogsManager />
    </AdminShell>
  );
}
