import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

import routes from "@/data/routes.json";

export function BookHotels() {
  const images = [
    {
      src: "/images/fall-into-travel-1.jpg",
      alt: "Fall travel destination 1",
    },
    {
      src: "/images/fall-into-travel-2.jpg",
      alt: "Fall travel destination 2",
    },
    {
      src: "/images/fall-into-travel-3.jpg",
      alt: "Fall travel destination 3",
    },
    {
      src: "/images/fall-into-travel-4.jpg",
      alt: "Fall travel destination 4",
    },
  ];

  return (
    <section className="mb-[80px]">
      <div className="mx-auto mb-[20px] flex items-center justify-between max-md:flex-col max-md:gap-[16px] md:mb-[40px]">
        <SectionTitle
          title={"Fall into travel"}
          subTitle={
            "Going somewhere to celebrate this season? Whether you’re going home or somewhere to roam, we’ve got the travel tools to get you to your destination."
          }
          className={"flex-[0_0_50%]"}
        />
        <Button asChild variant={"outline"}>
          <Link scroll={false} href={"#"}>
            See all
          </Link>
        </Button>
      </div>
      <div className="grid gap-[24px] lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-[20px]">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative h-[180px] overflow-hidden rounded-[12px] sm:h-[200px]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div
          className="flex flex-col justify-between rounded-[12px] p-[24px] md:p-[40px]"
          style={{ backgroundColor: "#8DD3BB" }}
        >
          <div className="flex flex-col gap-[24px]">
            <h3 className="text-[1.5rem] font-semibold text-[#112211] md:text-[2rem]">
              Fall Into Travel
            </h3>
            <p className="text-[1rem] leading-relaxed text-[#112211]">
              Traveling is a unique experience as it&apos;s the best way to
              unplug from the pushes and pulls of daily life. It helps us to
              forget about our problems, frustrations, and fears at home.
              During our journey, we experience life in different ways. We
              explore new places, cultures, cuisines, traditions, and ways of
              living.
            </p>
          </div>
          <Button
            asChild
            className="mt-[24px] w-full bg-white text-[#112211] hover:bg-white/90"
          >
            <Link href={routes.hotels.path}>Book a Hotel</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
