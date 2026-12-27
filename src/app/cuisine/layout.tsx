import { requireRouteRoles } from "@/lib/helpers/server-route-auth";

export default async function CuisineLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireRouteRoles(["cuisine", "serveur", "admin", "proprio"]);
  return children;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
