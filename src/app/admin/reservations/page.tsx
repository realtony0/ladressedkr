import { AdminReservationsPage } from "@/components/admin/admin-reservations-page";

export default function AdminReservationsRoute() {
  return <AdminReservationsPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
