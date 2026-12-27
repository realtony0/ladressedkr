import { OwnerReportsPage } from "@/components/dashboard/owner-reports-page";

export default function ProprioRapportsPage() {
  return <OwnerReportsPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
