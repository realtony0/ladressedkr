import { VitrineCartePage } from "@/components/vitrine/carte-page";

export default function CarteRoute() {
  return <VitrineCartePage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
