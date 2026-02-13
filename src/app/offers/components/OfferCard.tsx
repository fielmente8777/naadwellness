import { OffersGridProps } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import SwiperCarousel from "@/components/sliders/SwiperCarousel";
import Image from "next/image";
import { Pagination } from "swiper/modules";

const OfferCard: React.FC<OffersGridProps["offers"][0]> = ({
  images,
  packageLabel,
  title,
  description,
  includesTitle,
  includes,
  cta,
  footerNotes,
}) => {
  return (
    <div className="box-shadow rounded-2xl overflow-hidden">
      <div className="">
        <SwiperCarousel
          data={images}
          slidesPerView={1}
          spaceBetween={0}
          loop
          modules={[Pagination]}
          pagination={true}
          className="w-full"
          renderSlide={(src) => (
            <div className="w-full relative md:aspect-4/3 aspect-4/4">
              <Image
                src={src}
                alt="Image"
                className="object-cover rounded-3xl"
                fill
              />
            </div>
          )}
        />
      </div>
      <div className="flex flex-col gap-4 rounded-2xl box-shadow p-6 flex-1 grow">
        {packageLabel && (
          <span className="text-sm text-light">{packageLabel}</span>
        )}
        {title && (
          <h2 className="text-primary secondary-font text-2xl font-semibold">
            {title}
          </h2>
        )}
        {description && <p className="text-light text-base">{description}</p>}
        {footerNotes && (
          <ul className="flex items-center gap-2">
            {footerNotes?.map((item, index) => (
              <li
                key={index}
                className="text-dark text-sm bg-background2 rounded-sm p-1.5"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {includesTitle && (
          <p className="text-light text-sm uppercase font-medium">
            {includesTitle}
          </p>
        )}
        {includes && (
          <ul className="flex flex-col gap-2 grow">
            {includes?.map((item, index) => (
              <li
                key={index}
                className="text-light text-sm"
                dangerouslySetInnerHTML={{ __html: item }}
              />
            ))}
          </ul>
        )}
        {cta && (
          <LinkButton
            href={cta.href}
            label={cta.label}
            arrowIcon={false}
            className="border-none primary-font text-base italic text-primary bg-primary/25 rounded-full w-full justify-center"
          />
        )}
      </div>
    </div>
  );
};

export default OfferCard;
