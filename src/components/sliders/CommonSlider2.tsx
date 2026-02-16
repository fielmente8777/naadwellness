"use client";

import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { SectionWithContainer } from "../sectionComponants";
import SwiperCarousel from "./SwiperCarousel";
import { useWebContext } from "@/context-api/WebContext";
import { it } from "node:test";

interface Item {
  title: string;
  items: {
    title?: string;
    image: string;
  }[];
  textCenter?: boolean;
  index?: number;
  perView?: number;
}

export default function CommonSlider2({
  title,
  items,
  index,
  textCenter,
  perView,
}: Item) {
  items = items.length > 3 ? [...items, ...items] : items;
  const { handleImagePopup } = useWebContext();

  const openPopUpImage = (index: number, imageArray: string[]) => {
    handleImagePopup(index, imageArray);
    console.log(imageArray);
  };

  if (!items || items.length === 0) return null;

  return (
    <SectionWithContainer
      sectionClassName={`w-full py-16 ${(index || 0) % 2 === 0 ? "bg-white" : ""}`}
      containerClassName="flex flex-col md:gap-12 gap-6"
    >
      {title && (
        <h2
          className={`text-3xl md:text-4xl  secondary-font ${textCenter ? "text-center" : "text-start"}  text-[#6b4e3d]`}
        >
          {title}
        </h2>
      )}
      <div className="">
        <SwiperCarousel
          data={items}
          loop
          speed={(index || 0) % 2 === 0 ? 1000 + 10 : 2000}
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          autoplay={{ delay: 2500 }}
          //   centeredSlides
          pagination={{ clickable: true, el: `.custom-pagination-${index}` }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: perView || 3 },
          }}
          className="mt-6"
          renderSlide={(item, index) => (
            <div className="flex justify-center">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={item.image}
                  alt={item.title as string}
                  fill
                  title="click to open in full screen"
                  className="object-cover cursor-zoom-in"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onClick={() =>
                    openPopUpImage(
                      index || 0,
                      items.map((item) => item.image)
                    )
                  }
                />
              </div>
            </div>
          )}
        />
      </div>
      {/* <div className="flex justify-center items-center gap-1.5 custom-pagination"></div> */}
      <div
        className={`flex justify-center items-center gap-1.5 custom-pagination custom-pagination-${index} h-6 ${
          items.length >= 3 ? "max-md:hidden" : ""
        }`}
      />
    </SectionWithContainer>
  );
}
