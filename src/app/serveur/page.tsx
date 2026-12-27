import { redirect } from "next/navigation";

import { requireRouteRoles } from "@/lib/helpers/server-route-auth";

export default async function ServeurPage() {
  await requireRouteRoles(["cuisine", "admin", "proprio"]);
  redirect("/cuisine");
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
