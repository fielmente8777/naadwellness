"use client";
import { SignatureTherapiesDataType } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import { SectionHeading } from "@/components/typography";
import { SlideBtnIcon } from "@/utils/sliderButtonIcon";
import Image from "next/image";
import { EffectFade, Navigation } from "swiper/modules";

const SignatureTherapies: React.FC<SignatureTherapiesDataType> = ({
  title,
  cta,
  therapies,
}) => {
  return (
    <SectionWithContainer
      sectionClassName="bg-background2"
      containerClassName="relative"
    >
      <SwiperCarousel
        data={therapies}
        slidesPerView={1}
        spaceBetween={0}
        modules={[Navigation, EffectFade]}
        navigation={{
          nextEl: ".therapies-next",
          prevEl: ".therapies-prev",
        }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={800}
        renderSlide={(therapie) => (
          <div className="w-full">
            <div className="grid md:grid-cols-[1.6fr_2fr] grid-cols-1 md:gap-18 gap-4">
              <div className="w-full relative aspect-4/4">
                <Image
                  src={therapie.src}
                  alt={therapie.name}
                  fill
                  className="object-cover rounded-3xl"
                />
              </div>
              <div className="w-full flex flex-col justify-center space-y-6">
                <SectionHeading title={title} fontPrimary />
                <div className="w-12 aspect-square relative">
                  <Image
                    src={therapie.icon}
                    alt={therapie.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="md:text-4xl text-[1.4rem] font-bold primary-font text-primary">
                  {therapie.name}
                </h3>
                <p className="text-light">{therapie.description}</p>
                <div className="flex items-center justify-between w-full">
                  <LinkButton
                    href={cta.href}
                    label={cta.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit text-primary rounded-full uppercase"
                  />
                  <div className="flex items-center gap-4">
                    <button className="therapies-prev text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95 rotate-180">
                      <SlideBtnIcon />
                      <span className="sr-only">Previous</span>
                    </button>
                    <button className="therapies-next text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95">
                      <SlideBtnIcon />
                      <span className="sr-only">Next</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      />

      {/* <div className="flex items-center justify-between">
        <LinkButton
          href={cta.href}
          label={cta.label}
          className="w-fit mx-auto text-primary rounded-full"
        />
        <div className="flex items-center gap-4">
          <button className="therapies-next text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95 rotate-180">
            <SlideBtnIcon />
          </button>
          <button className="therapies-prev text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95">
            <SlideBtnIcon />
          </button>
        </div>
      </div> */}
    </SectionWithContainer>
  );
};

export default SignatureTherapies;
