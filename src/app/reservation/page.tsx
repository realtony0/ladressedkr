import { VitrineReservationPage } from "@/components/vitrine/reservation-page";

export default function ReservationRoute() {
  return <VitrineReservationPage />;
}

// Cloudflare Pages execute le code sur le runtime edge.
export const runtime = "edge";
