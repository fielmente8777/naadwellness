"use client";
import { ExperienceProps } from "@/@types/type";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import ExperienceCard from "./cards/ExperienceCard";
import { Navigation } from "swiper/modules";
import { useState } from "react";

const ExperienceSlider: React.FC<{ cards: ExperienceProps["cards"] }> = ({
  cards,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="relative md:aspect-[4/1.62] w-full">
      <SwiperCarousel
        data={cards}
        slidesPerView={1}
        spaceBetween={20}
        loop
        modules={[Navigation]}
        navigation={{
          nextEl: ".experience-next",
          prevEl: ".experience-prev",
        }}
        centeredSlides={true}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 3 },
        }}
        swiperSlideClassName=""
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        renderSlide={(card, index) => (
          <ExperienceCard {...card} active={activeIndex} index={index || 0} />
        )}
      />
      <div className="absolute top-1/2 md:-left-7 -translate-y-1/2 w-full flex justify-between md:w-[104%] z-10">
        <button className="experience-prev w-8 md:w-12 aspect-square rounded-full bg-white box-shadow flex items-center justify-center">
          <Btn />
        </button>
        <button className="experience-next w-8 md:w-12 aspect-square rounded-full bg-white box-shadow flex items-center justify-center rotate-180">
          <Btn />
        </button>
      </div>
    </div>
  );
};

export default ExperienceSlider;

export const Btn = ({ props }: { props?: React.SVGProps<SVGSVGElement> }) => (
  <svg
    width={8}
    height={16}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M6.975 16L8 14.824 2.05 8 8 1.176 6.975 0 0 8l6.975 8z"
      fill="#1F1F1F"
    />
  </svg>
);
