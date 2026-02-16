import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";
import { JSX } from "react";

interface HomeAboutProps {
  image: string;
  title: string;
  description: string[];
  badges: {
    title: string;
    icon: JSX.Element;
  }[];
}
const HomeAbout: React.FC<HomeAboutProps> = ({
  image,
  title,
  description,
  badges,
}) => {
  return (
    <SectionWithContainer sectionClassName="bg-white" containerClassName="grid md:grid-cols-[1.3fr_1fr] grid-cols-1 gap-4 md:gap-16">
      <div className="flex flex-col md:gap-8 gap-6">
        <SectionHeading title={title} />
        {description.map((desc, index) => (
          <p
            key={index}
            className="text-dark/80"
            dangerouslySetInnerHTML={{ __html: desc }}
          />
        ))}
        <div className="grid md:grid-cols-4 grid-cols-2 md:gap-16 gap-8 mt-3.5">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              {badge.icon}
              <p className="text-center md:text-[0.9rem]! text-[0.8rem] text-primary">{badge.title}</p>
            </div>
          ))}
        </div>
      </div>
      {/* image */}
      <div className="w-full relative md:aspect-square aspect-[4/3.95] md:mt-0 mt-6">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
    </SectionWithContainer>
  );
};

export default HomeAbout;
