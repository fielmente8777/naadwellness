"use client";

import Image from "next/image";
import { useState } from "react";
import SwiperCarousel from "./SwiperCarousel";

import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Navigation, Thumbs } from "swiper/modules";
import { useWebContext } from "@/context-api/WebContext";

interface ImageThumbSliderProps {
  image: string[];
}

const ImageThumbSlider: React.FC<ImageThumbSliderProps> = ({ image }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const { handleImagePopup } = useWebContext();
  return (
    <div className="md:space-y-6 space-y-4">
      {/* ===================== MAIN SLIDER ===================== */}
      <div className="">
        <SwiperCarousel
          data={image}
          slidesPerView={1}
          loop
          modules={[Navigation, Thumbs, Autoplay]}
          autoplay={{ delay: 2500 }}
          speed={1500}
          thumbs={{
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          navigation={{
            nextEl: ".sector-next",
            prevEl: ".sector-prev",
          }}
          renderSlide={(src, index) => (
            <div className="relative w-full md:aspect-[4/3.4] aspect-[4/3.5]">
              <Image
                src={src}
                alt={src}
                fill
                className="object-cover md:rounded-lg"
                onClick={() => handleImagePopup(index as number, image)}
              />
            </div>
          )}
        />
      </div>
      {/* ===================== THUMBS ===================== */}
      <div className="max-md:px-4">
        <SwiperCarousel
          data={image}
          onSwiper={setThumbsSwiper}
          loop={true}
          slidesPerView={3.5}
          spaceBetween={16}
          watchSlidesProgress
          slideToClickedSlide
          modules={[Thumbs]}
          breakpoints={{
            768: {
              slidesPerView: image.length,
            },
          }}
          className="w-full blur-swiper"
          renderSlide={(src) => (
            <div className="w-full aspect-4/4 relative">
              <Image
                src={src}
                alt="Image"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          )}
        />
      </div>

      {/* ===================== CONTROLS =====================
      <div className="flex items-center max-md:bg-background gap-2 max-md:order-3 max-md:py-4 md:absolute md:top-32 md:left-66 z-10 bg-white px-4 py-2 md:rounded-full">
        <button className="sector-prev bg-secondary text-primary px-6 py-2 rounded-full active:scale-95">
          <BtnPrev />
        </button>

        <button className="sector-next bg-secondary text-primary px-6 py-2 rounded-full active:scale-95">
          <BtnNext />
        </button>

        <LinkButton
          href={link.href}
          label={link.label}
          className="md:hidden ml-auto bg-white border-secondary text-secondary rounded-full"
        />
      </div> */}
    </div>
  );
};

export default ImageThumbSlider;
