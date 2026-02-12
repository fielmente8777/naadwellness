"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import SwiperCarousel from "./SwiperCarousel";
import { Section } from "../sectionComponants";

interface Item {
  title: string;
  items: {
    title?: string;
    image: string;
  }[];
  textCenter?: boolean;
  index?: number;
}

export default function CommonSlider({
  title,
  items,
  index,
  textCenter,
}: Item) {
  if (!items || items.length === 0) return null;

  return (
    <Section
      className={`w-full py-16 ${(index as number) % 2 == 0 ? "bg-red-500!" : "bg-black!"}}`}
    >
      <div className="max-w-6xl mx-auto">
        {title && (
          <h2
            className={`text-3xl font-serif ${textCenter ? "text-center" : "text-start"}  text-[#6b4e3d]`}
          >
            {title}
          </h2>
        )}
        <SwiperCarousel
          data={items}
          loop
          speed={800}
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          //   centeredSlides
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-6"
          renderSlide={(item) => (
            <div className="flex justify-center">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={item.image}
                  alt={item.title as string}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}
        />
      </div>
    </Section>
  );
}
