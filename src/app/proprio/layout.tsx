import { requireRouteRoles } from "@/lib/helpers/server-route-auth";

export default async function ProprioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireRouteRoles(["admin", "proprio"]);
  return children;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
