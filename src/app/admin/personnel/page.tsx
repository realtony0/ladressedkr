import { AdminStaffPage } from "@/components/admin/admin-staff-page";

export default function AdminPersonnelRoute() {
  return <AdminStaffPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
