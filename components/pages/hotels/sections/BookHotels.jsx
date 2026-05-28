import { SectionTitle } from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

import routes from "@/data/routes.json";

export function BookHotels() {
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
          <Link scroll={false} href={"#"}>See all</Link>
        </Button>
      </div>
      <div className="grid gap-[24px] md:grid-cols-2">
        <div className="grid grid-cols-2 gap-[20px]">
          <div className="relative h-[200px] overflow-hidden rounded-[12px]">
            <Image
              src="/images/fall-travel-1.jpg"
              alt="Fall travel destination 1"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-[200px] overflow-hidden rounded-[12px]">
            <Image
              src="/images/fall-travel-2.jpg"
              alt="Fall travel destination 2"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-[200px] overflow-hidden rounded-[12px]">
            <Image
              src="/images/fall-travel-3.jpg"
              alt="Fall travel destination 3"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-[200px] overflow-hidden rounded-[12px]">
            <Image
              src="/images/fall-travel-4.jpg"
              alt="Fall travel destination 4"
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-[12px] bg-[#8DD3BB] p-[24px]">
          <p className="text-[1rem] leading-relaxed text-secondary">
            Traveling is a unique experience as it&apos;s the best way to unplug
            from the pushes and pulls of daily life. It helps us to forget
            about our problems, frustrations, and fears at home. During our
            journey, we experience life in different ways. We explore new
            places, cultures, cuisines, traditions, and ways of living.
          </p>
          <Button asChild size="lg" className="mt-[24px] w-full bg-white text-secondary hover:bg-white/90">
            <Link href={routes.hotels.path}>Book Hotel</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
