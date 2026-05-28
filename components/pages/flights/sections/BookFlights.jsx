import { FallIntoTravel } from "@/components/sections/FallIntoTravel";
import routes from "@/data/routes.json";

export function BookFlights() {
  return (
    <FallIntoTravel ctaLabel="Book Flight" ctaHref={routes.flights.path} />
  );
}
