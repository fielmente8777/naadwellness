import { packagesNaadType } from "@/@types/type";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

const OurPackagesCard: FC<packagesNaadType["packagesData"][0]> = ({
  packageType,
  description,
  name,
  duration,
  cta,
}) => {
  return (
    <div className="bg-white md:py-17 py-5 box-shadow md:px-12 px-4 rounded-3xl">
      <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-6">
        <div className="grid grid-cols-1 max-md:gap-6 md:grid-cols-7 md:col-span-4 md:divide-x-[0.5px] max-md:divide-y-[0.5px]  divide-primary items-center">
          <div className="flex  justify-center items-center gap-3 col-span-4  max-md:pb-4">
            <div className="w-15 md:w-20 aspect-square bg-primary rounded-full flex justify-center items-center">
              <div className="w-8 aspect-square relative">
                <Image
                  src={"/spa.png"}
                  alt={packageType}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <div className="grow w-full">
              <h3 className="md:text-[2rem] primary-font text-2xl text-primary font-plus">
                {name}
              </h3>
              <p className="text-light md:text-lg mt-3">{duration}</p>
            </div>
          </div>
          <div className="md:pl-6 max-md:pt-1.5 col-span-3">
            <p className="text-light md:text-lg">{description}</p>
          </div>
        </div>
        <div className="md:col-span-1">
          <Link
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border uppercase text-primary px-6 py-2.5 rounded-full flex items-center font-semibold gap-6 md:w-fit w-full justify-center hover:bg-primary hover:text-white transition"
          >
            {cta.label}
            <span aria-label="arrow">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OurPackagesCard;

export const ArrowIcon = () => (
  <svg
    width={11}
    height={12}
    viewBox="0 0 11 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.7695 0.634306C11.0763 0.946722 11.0763 1.45326 10.7695 1.76567L1.86473 10.8323C1.5579 11.1447 1.06041 11.1447 0.753565 10.8323C0.446728 10.5199 0.446728 10.0134 0.753565 9.70103L9.65838 0.634306C9.9652 0.32189 10.4626 0.32189 10.7695 0.634306Z"
      fill="currentColor"
    />
    <path
      d="M0 1.19999C0 0.75817 0.35178 0.399994 0.785714 0.399994H10.2143C10.6482 0.399994 11 0.75817 11 1.19999V10.8C11 11.2418 10.6482 11.6 10.2143 11.6C9.78034 11.6 9.42857 11.2418 9.42857 10.8V1.99999H0.785714C0.35178 1.99999 0 1.64182 0 1.19999Z"
      fill="currentColor"
    />
  </svg>
);
