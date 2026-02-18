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
    <div className="box-shadow rounded-2xl overflow-hidden flex flex-col grow">
      <div className="custom-pagination-white">
        <SwiperCarousel
          data={images}
          slidesPerView={1}
          spaceBetween={0}
          loop
          modules={[Pagination]}
          pagination={{ clickable: true }}
          className="w-full"
          renderSlide={(src) => (
            <div className="w-full relative md:aspect-[4/3.5] aspect-4/4">
              <Image
                src={src}
                alt="Image"
                className="object-cover rounded-t-3xl"
                fill
              />
            </div>
          )}
        />
      </div>
      <div className="flex flex-col gap-4 rounded-2xl box-shadow p-6 flex-1 grow">
        {packageLabel && (
          <span className="text-sm font-semibold uppercase text-light">{packageLabel}</span>
        )}
        {title && (
          <h2 className="text-primary secondary-font text-2xl font-semibold">
            {title}
          </h2>
        )}
        {description && (
          <p className="text-light text-[0.98rem]">{description}</p>
        )}
        {footerNotes && (
          <ul className="flex items-center gap-2">
            {footerNotes?.map((item, index) => (
              <li
                key={index}
                className="text-dark md:text-sm text-[0.75rem] text-nowrap font-medium bg-background2 rounded-sm p-1.5"
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {includesTitle && (
          <p className="text-light text-sm! uppercase font-medium">
            {includesTitle}
          </p>
        )}
        {includes && (
          <ul className="flex flex-col gap-2 grow">
            {includes.map((item, index) => {
              const isOr =
                item.trim().toLowerCase() === "or" ||
                item.trim().toLowerCase() === "-or-";

              if (isOr) {
                return (
                  <li
                    key={index}
                    className="text-center text-lg flex items-center gap-4 text-gray-400 font-medium"
                  >
                    <hr className="block w-full" /> OR <hr className="block w-full" />
                  </li>
                );
              }

              return (
                <li
                  key={index}
                  className="text-dark text-sm"
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              );
            })}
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
