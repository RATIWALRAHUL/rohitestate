import type { Metadata } from "next";

// Applies to every /admin/* route (including login/forgot-password/reset-password)
// unless a child page sets its own `robots` field.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
