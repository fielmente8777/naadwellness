import { ExperienceProps } from "@/@types/type";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import ExperienceSlider from "./ExperienceSlider";
import Image from "next/image";
import LinkButton from "@/components/buttons/LinkButton";

const Experience: React.FC<ExperienceProps> = ({
  title,
  description,
  cards,
  cta,
}) => {
  return (
    <SectionWithContainer
      sectionClassName="relative"
      containerClassName="md:space-y-16 space-y-8"
    >
      <div className="absolute inset-x-0 top-0 flex flex-col justify-between z-[-1]">
        <div className="w-full relative aspect-[4/.6] opacity-75">
          <Image src="/landing-page/group-4.png" alt={title} fill />
        </div>
      </div>
      <div>
        <p className="text-center">{description}</p>
        <SectionHeading title={title} textCenter fontPrimary />
      </div>
      <ExperienceSlider cards={cards} />
      <LinkButton
        href={cta.href}
        label={cta.label}
        target="_blank"
        rel="noopener noreferrer"
        className="md:w-fit mx-auto bg-white text-primary uppercase rounded-full w-full flex justify-center"
      />
    </SectionWithContainer>
  );
};

export default Experience;
