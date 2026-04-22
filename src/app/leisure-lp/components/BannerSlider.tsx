"use client";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

const BannerSlider = ({ images }: { images: string[] }) => {
  return (
    <div className="w-full px-8 lg:hidden">
      <SwiperCarousel
        data={images}
        slidesPerView={1}
        spaceBetween={0}
        loop
        modules={[Autoplay]}
        autoplay={{ delay: 5000 }}
        className="w-full"
        renderSlide={(src) => (
          <div className="w-full relative aspect-[4/5] border border-[#D9D9D9] rounded-2xl overflow-hidden">
            <Image
              src={src}
              alt="Image"
              className="object-cover"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}
      />
    </div>
  );
};

export default BannerSlider;
