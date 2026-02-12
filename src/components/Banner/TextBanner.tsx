import Image from "next/image";
import { SectionWithContainer } from "../sectionComponants";
import { SectionHeading } from "../typography";

const TextBanner: React.FC<{
  title: string;
  description?: string;
}> = ({ title, description }) => {
  return (
    <SectionWithContainer
      sectionClassName="bg-background2 py-4 relative"
      containerClassName="space-y-3 md:space-y-5 max-w-3xl! "
      defaultPadding={false}
    >
      <SectionHeading title={title} textCenter level={1} />
      {description && <p className="text-dark text-center">{description}</p>}

      <div className="absolute right-0 top-2 max-w-44 w-full h-full ">
        <div className="relative w-full aspect-square">
          <Image
            src={"/watermark.png"}
            alt="watermark"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default TextBanner;
