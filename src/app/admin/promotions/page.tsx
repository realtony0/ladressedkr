import { AdminPromotionsPage } from "@/components/admin/admin-promotions-page";

export default function AdminPromotionsRoute() {
  return <AdminPromotionsPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
