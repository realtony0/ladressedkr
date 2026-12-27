import { OwnerDashboard } from "@/components/dashboard/owner-dashboard";

export default function ProprioDashboardPage() {
  return <OwnerDashboard />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
