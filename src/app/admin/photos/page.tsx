import { AdminPhotosPage } from "@/components/admin/admin-photos-page";

export default function AdminPhotosRoute() {
  return <AdminPhotosPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
