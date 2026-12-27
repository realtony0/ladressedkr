import { OwnerHomePage } from "@/components/dashboard/owner-home-page";

export default function ProprioHomeRoute() {
  return <OwnerHomePage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
