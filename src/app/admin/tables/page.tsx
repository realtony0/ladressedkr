import { AdminTablesPage } from "@/components/admin/admin-tables-page";

export default function AdminTablesRoute() {
  return <AdminTablesPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
