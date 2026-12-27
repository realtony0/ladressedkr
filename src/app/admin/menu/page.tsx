import { AdminMenuPage } from "@/components/admin/admin-menu-page";

export default function AdminMenuRoute() {
  return <AdminMenuPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
