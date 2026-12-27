import { AdminHoursPage } from "@/components/admin/admin-hours-page";

export default function AdminHorairesRoute() {
  return <AdminHoursPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
