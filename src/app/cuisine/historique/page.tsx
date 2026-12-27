import { KitchenDashboard } from "@/components/dashboard/kitchen-dashboard";

export default function CuisineHistoriquePage() {
  return <KitchenDashboard historyOnly />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
