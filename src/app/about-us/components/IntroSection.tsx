import Image from "next/image";
import { Container, Section } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";

interface SplitIntroSectionProps {
  title?: string;
  description: string[];
  image?: string;
}

export default function IntroSection({
  title,
  description,
  image,
}: SplitIntroSectionProps) {
  return (
    <Section
      className="relative flex justify-end md:pt-0 md:py-6"
      defaultPadding={false}
    >
      {/* Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full border-[50px] border-primary" />
      </div>

      <Container className="md:mx-0! px-0! md:max-w-356.5! relative grid md:grid-cols-2 md:gap-12 gap-4 items-center ">
        {/* LEFT CONTENT */}
        <div className="max-md:order-2 max-md:px-4">
          {title && (
            <SectionHeading title={title} level={1} wrapperClassName="mb-6" />
          )}

          <div className="space-y-5 text-gray-700 leading-relaxed">
            {description.map((para, index) => (
              <p key={index} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        {image && (
          <div className="relative w-full aspect-[4/3.8] overflow-hidden max-md:order-1">
            <Image
              src={image}
              alt="about image"
              fill
              className="object-cover"
            />
          </div>
        )}
      </Container>
    </Section>
  );
}
