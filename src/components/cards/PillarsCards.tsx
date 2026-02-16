"use client";
import { PillarsType } from "@/@types/type";
import { useWebContext } from "@/context-api/WebContext";
import Image from "next/image";

const PillarsCards: React.FC<PillarsType["pillars"][0]> = ({
  title,
  subtitle,
  description,
  cta,
  src,
  popUpData,
}) => {
  const { setIsOpenPillarPopup, setPillarPopupData } = useWebContext();
  const openPillarPopup = () => {
    setIsOpenPillarPopup(true);
    setPillarPopupData(popUpData);
  };
  return (
    <div className="grid md:grid-cols-[1fr_1.5fr] grid-cols-1 gap-10 items-center">
      <div className="w-full md:aspect-4/5 aspect-[4/4.2] relative">
        <Image src={src} alt={title} fill className="object-cover object-center rounded-md" />

        <div className="md:block hidden absolute -right-11 w-10 h-full top-0 ">
          <div className="w-full h-full relative">
            <Image
              src="/home-page/divide.png"
              alt="quote"
              fill
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="space-y-.5 p-4">
        <h3 className="text-3xl text-primary primary-font">{title}</h3>
        <p className="text-base text-primary">{subtitle}</p>
        <p className="text-base text-dark mt-2.5">{description}</p>
        <button
          onClick={openPillarPopup}
          className="text-primary italic text-base primary-font flex items-center gap-2 mt-2.5"
        >
          {cta}{" "}
          <span>
            {" "}
            <BtnIcon />
          </span>
        </button>
      </div>
    </div>
  );
};

export default PillarsCards;

export const BtnIcon = () => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <mask
      id="mask0_146_682"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x={0}
      y={0}
      width={16}
      height={16}
    >
      <path d="M16 0H0V16H16V0Z" fill="#7B594F" />
    </mask>
    <g mask="url(#mask0_146_682)">
      <path
        d="M5.60001 12.8V3.19995L10.4 7.99995L5.60001 12.8Z"
        fill="#7B584F"
      />
    </g>
  </svg>
);
