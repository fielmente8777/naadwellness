import { TeamType } from "@/@types/type";
import Image from "next/image";

const MemberCard: React.FC<TeamType["members"][0]> = ({name,role,src}) => {
  return (
    <div className="w-full relative">
      <div className="w-full relative md:aspect-[4/4.5] aspect-4/4">
        <Image
          src={src}
          alt={name}
          className="object-cover rounded-3xl"
          fill
        />
      </div>

      <div className="absolute z-10 inset-x-2 bottom-4 flex max-md:flex-col gap-4 md:items-center justify-between">
        <h3 className="capitalize! md:text-lg text-sm px-4 py-2 rounded-3xl bg-primary text-white">
          {name} {role}
        </h3>
      </div>
    </div>
  );
};

export default MemberCard;
