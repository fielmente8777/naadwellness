import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";

interface LandingAboutProps {
  title: string;
  description: string[];
  cta: {
    label: string;
    href: string;
  };
}
const LandingAbout: React.FC<LandingAboutProps> = ({
  title,
  description,
  cta,
}) => {
  return (
    <SectionWithContainer
      defaultPadding={false}
      sectionClassName="relative pb-8 md:pb-26"
      containerClassName="grid md:grid-cols-2 grid-cols-1 md:gap-4 gap-10"
    >
      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between z-[-1]">
        <div className="w-full relative aspect-[4/.6] opacity-65">
          <Image src="/landing-page/group-3.png" alt={title} fill />
        </div>
      </div>
      <div className="flex flex-col gap-4 justify-between">
        <SectionHeading title={title} fontPrimary />
        <LinkButton
          href={cta.href}
          label={cta.label}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-primary max-md:hidden bg-white rounded-full uppercase"
        />
      </div>
      <div className="space-y-4">
        {description.map((desc, index) => (
          <p
            key={index}
            className="text-light"
            dangerouslySetInnerHTML={{ __html: desc }}
          />
        ))}
        <LinkButton
          href={cta.href}
          label={cta.label}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-primary md:hidden bg-white rounded-full uppercase"
        />
      </div>
      {/* <p
        className="text-light"
        dangerouslySetInnerHTML={{ __html: description }}
      /> */}
    </SectionWithContainer>
  );
};

export default LandingAbout;
