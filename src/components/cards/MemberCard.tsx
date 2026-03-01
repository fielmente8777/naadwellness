"use client";
import { TeamType } from "@/@types/type";
import Image from "next/image";
import { useState } from "react";

const MemberCard: React.FC<TeamType["members"][0]> = ({
  name,
  role,
  src,
  description,
}) => {
  const [isHoverVisible, setIsHoverVisible] = useState(false);
  // in mobile view show hover card
  const handleClick = () => {
    if (isHoverVisible && window.innerWidth < 768) {
      setIsHoverVisible(false);
    }
  };
  return (
    <div
      className={`w-full relative md:aspect-[4/4.8] aspect-[4/5.2] overflow-hidden group ${description ? "rounded-lg" : "rounded-3xl"}`}
      onMouseEnter={() => setIsHoverVisible(true)}
      onMouseLeave={() => setIsHoverVisible(false)}
      onClick={handleClick}
    >
      <Image src={src} alt={name} className={`object-cover `} fill />
      {description && (
        <div className="absolute z-10 inset-0 bg-linear-to-t from-dark/90 from-2% to-transparent" />
      )}
      {description && (
        <div
          className={`absolute z-20 inset-x-8 bottom-4 flex flex-col gap-2 justify-between text-white transition-all duration-700 ease-in-out ${isHoverVisible && "opacity-0"}`}
        >
          <p className="text-sm font-semibold uppercase">{role}</p>
          <h3 className="text-3xl secondary-font">{name}</h3>
        </div>
      )}
      {description && (
        <div
          className={`absolute z-20 inset-0 p-8 text-center flex justify-center items-center text-white bg-primary/60 transition-all duration-700 ease-in-out ${isHoverVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
        >
          <p className="">{description}</p>
        </div>
      )}
      {!description && (
        <div className="absolute z-20 inset-x-2 bottom-4 flex max-md:flex-col gap-4 md:items-center justify-between">
          <h3 className="capitalize! md:text-lg text-sm px-4 py-2 rounded-3xl bg-primary text-white">
            {name} {role}
          </h3>
        </div>
      )}
    </div>
  );
};

export default MemberCard;
