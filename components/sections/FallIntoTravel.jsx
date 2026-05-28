import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const DEFAULT_SUBTITLE =
  "Going somewhere to celebrate this season? Whether you’re going home or somewhere to roam, we’ve got the travel tools to get you to your destination.";

const DEFAULT_DESCRIPTION =
  "Traveling is a unique experience as it's the best way to unplug from the pushes and pulls of daily life. It helps us to forget about our problems, frustrations, and fears at home. During our journey, we experience life in different ways. We explore new places, cultures, cuisines, traditions, and ways of living.";

const DEFAULT_IMAGES = [
  {
    src: "/images/fall-into-travel/1.jpg",
    alt: "Lush green hills with winding paths",
  },
  {
    src: "/images/fall-into-travel/2.jpg",
    alt: "Aerial view of a tropical coastline with palm trees",
  },
  {
    src: "/images/fall-into-travel/3.jpg",
    alt: "Serene garden with a pool and a rocky outcrop",
  },
  {
    src: "/images/fall-into-travel/4.jpg",
    alt: "Resort poolside with palm trees",
  },
];

/**
 * Shared "Fall into travel" section. Renders a 2x2 image collage on the
 * left and a teal text panel with a CTA on the right (Figma node 79:5780).
 *
 * Pages compose this section and pass the CTA label + href that matches
 * their context (e.g. "Book Flight" -> /flights, "Book Hotel" -> /hotels).
 */
export function FallIntoTravel({
  title = "Fall into travel",
  subTitle = DEFAULT_SUBTITLE,
  description = DEFAULT_DESCRIPTION,
  ctaLabel,
  ctaHref,
  seeAllHref = "#",
  images = DEFAULT_IMAGES,
}) {
  return (
    <section className="mb-[80px]">
      <div className="mx-auto mb-[20px] flex items-center justify-between max-md:flex-col max-md:gap-[16px] md:mb-[40px]">
        <SectionTitle
          title={title}
          subTitle={subTitle}
          className="flex-[0_0_50%]"
        />
        <Button asChild variant="outline">
          <Link scroll={false} href={seeAllHref}>
            See all
          </Link>
        </Button>
      </div>

      <div className="grid gap-[24px] lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-[20px]">
          {images.slice(0, 4).map((image, idx) => (
            <div
              key={`${image.src}-${idx}`}
              className="relative h-[200px] overflow-hidden rounded-[12px] bg-secondary"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div
          className="flex flex-col justify-between gap-[24px] rounded-[12px] p-[24px] md:p-[32px]"
          style={{ backgroundColor: "#8DD3BB" }}
        >
          <p className="text-[1rem] leading-[1.5] text-[#112211]">
            {description}
          </p>
          {ctaLabel && ctaHref ? (
            <Button
              asChild
              size="lg"
              className="w-full bg-white text-secondary hover:bg-white/90 focus:bg-white active:bg-white/80"
            >
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
