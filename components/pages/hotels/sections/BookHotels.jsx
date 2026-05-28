import { FallIntoTravel } from "@/components/sections/FallIntoTravel";
import routes from "@/data/routes.json";

export function BookHotels() {
  return <FallIntoTravel ctaLabel="Book Hotel" ctaHref={routes.hotels.path} />;
}
