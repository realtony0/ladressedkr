import { AdminKitchenAccessPage } from "@/components/admin/admin-kitchen-access-page";

export default function AdminKitchenAccessRoute() {
  return <AdminKitchenAccessPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
