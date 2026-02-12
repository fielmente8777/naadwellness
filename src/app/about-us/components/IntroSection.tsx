import Image from "next/image";
import { Container, Section } from "@/components/sectionComponants";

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
      className="relative flex justify-end md:pt-0 py-6"
      defaultPadding={false}
    >
      {/* Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full border-[50px] border-primary" />
      </div>

      <Container className="mx-0! max-w-362.5! relative grid md:grid-cols-2 gap-12 items-center ">
        {/* LEFT CONTENT */}
        <div>
          {title && (
            <h2 className="text-3xl md:text-4xl font-serif text-primary leading-snug mb-6">
              {title}
            </h2>
          )}

          <div className="space-y-5 text-gray-700 leading-relaxed">
            {description.map((para, index) => (
              <p key={index} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        {image && (
          <div className="relative w-full aspect-[4/3.5] overflow-hidden">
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
