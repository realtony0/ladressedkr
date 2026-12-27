import { AdminHomePage } from "@/components/admin/admin-home-page";

export default function AdminHomeRoute() {
  return <AdminHomePage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
