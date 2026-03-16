"use client";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Container, Section } from "@/components/sectionComponants";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper/modules";
import { SectionHeading } from "@/components/typography";

interface Programme {
  name: string;
  duration: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  packageType: string;
  image?: string;
}

interface Props {
  title: string;
  programmes: Programme[];
}

export default function HealingProgrammes({ title, programmes }: Props) {
  return (
    <Section className="relative healing-programmes">
      <Container className="max-w-7xl mx-auto px-6">
        {/* Title */}
        
        <SectionHeading title={title} textCenter wrapperClassName="mb-12" />

        {/* Swiper */}
        <SwiperCarousel
          data={programmes}
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000 }}
          spaceBetween={20}
          slidesPerView={1.2}
          pagination={{ clickable: true, el: ".custom-pagination" }}
          navigation
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          renderSlide={(item) => (
            <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition h-full">
              {/* Image */}
              <div className="relative aspect-[4/3.85] rounded-lg overflow-hidden">
                <Image
                  src={item.image || "/placeholder.jpg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Category */}
              <p className="text-xs tracking-widest text-[#9C7C6E] mt-4 uppercase">
                {item.packageType.replace(" Packages", "")}
              </p>

              {/* Title */}
              <h3 className="text-base font-medium text-[#4A2F28] mt-2 line-clamp-1">
                {item.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {item.description}
              </p>

              {/* CTA */}
              <Link
                href={`/product/${item.name.toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-+|-+$/g, "")}`}
                className="inline-flex items-center gap-2 text-sm text-[#6F4E45] mt-4 hover:underline"
              >
                Read more →
              </Link>
            </div>
          )}
        />
        <div className="custom-pagination h-6 flex items-center justify-center gap-2 mt-10" />
      </Container>
    </Section>
  );
}
