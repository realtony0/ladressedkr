import { KitchenDashboard } from "@/components/dashboard/kitchen-dashboard";

export default function CuisinePage() {
  return <KitchenDashboard />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
