import { Container, Section } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";
import React from "react";

interface ValueItem {
  icon: string; // image path
  title: string;
  description: string;
}

interface ValuesSectionProps {
  title: string;
  values: ValueItem[];
}

const ValuesSection: React.FC<ValuesSectionProps> = ({ title, values }) => {
  return (
    <Section className="bg-[#F7F5F2]">
      <Container className="">
        {/* Section Title */}
        <SectionHeading title={title} textCenter wrapperClassName="mb-12" />

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {values.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-4">
              {/* Icon Image */}
              <div className="relative w-16 h-16">
                <Image
                  src={item.icon}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-2xl secondary-font font-semibold text-gray-800">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default ValuesSection;
