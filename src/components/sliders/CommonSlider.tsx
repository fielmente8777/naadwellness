"use client";
import Image from "next/image";
import { SectionWithContainer } from "../sectionComponants";
import SwiperCarousel from "./SwiperCarousel";
import { SectionHeading } from "../typography";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";
interface Props {
  title?: string;
  images: {
    src: string;
    alt: string;
  }[];
  pagination?: boolean;
  wrapperSliderClassName?: string;
  sectionClassName?: string;
}
const CommonSlider: React.FC<Props> = ({
  title,
  images,
  pagination,
  wrapperSliderClassName,
  sectionClassName,
}) => {
  return (
    <SectionWithContainer
      containerClassName="space-y-8 md:space-y-12"
      sectionClassName={sectionClassName}
    >
      <SectionHeading textCenter title={title} />
      <div className={`space-y-6 ${wrapperSliderClassName}`}>
        <SwiperCarousel
          data={images}
          slidesPerView={1.5}
          spaceBetween={24}
          loop
          modules={[Pagination, Autoplay, FreeMode]}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          freeMode={{
            enabled: true,
            sticky: true,
          }}
          speed={5000}
          pagination={{ clickable: true, el: ".swiper-pagination" }}
          className="w-full"
          breakpoints={{
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 6,
            },
          }}
          renderSlide={(src) => (
            <div className="w-full relative md:aspect-[4/2.5] aspect-[4/1.9] rounded-lg overflow-hidden">
              <Image
                src={src.src}
                alt={src.alt}
                fill
                className="object-cover p-2.5"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{
                  background: "white",
                }}
              />
            </div>
          )}
        />
        {pagination && (
          <div className="swiper-pagination flex items-center justify-center"></div>
        )}
      </div>
    </SectionWithContainer>
  );
};

export default CommonSlider;
