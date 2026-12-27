import { AdminStaffSecurityPage } from "@/components/admin/admin-staff-security-page";

export default function AdminStaffSecurityRoute() {
  return <AdminStaffSecurityPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
