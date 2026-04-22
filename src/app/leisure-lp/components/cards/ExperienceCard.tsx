import { ExperienceProps } from "@/@types/type";
import Image from "next/image";

const ExperienceCard: React.FC<
  ExperienceProps["cards"][0] & { active: number; index: number }
> = ({ image, title, index, active }) => {
  return (
    <div
      className={`w-full relative aspect-square rounded-3xl overflow-hidden transition-all duration-200 ease-in-out ${index === active ? "md:aspect-4/5 " : "md:aspect-[4/4.6] md:mt-5!"}`}
    >
      <Image src={image} alt={title} fill className="object-covers" />
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-primary py-1.5 shadow-inner backdrop-blur-md px-4 rounded-3xl">
        <p className="text-center capitalize text-white md:text-lg text-nowrap">{title}</p>
      </div>
    </div>
  );
};

export default ExperienceCard;
