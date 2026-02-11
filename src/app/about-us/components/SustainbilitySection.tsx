import Image from "next/image";
import React from "react";

interface SustainabilitySectionProps {
  title: string;
  description: string[];
  image: string; // pass image path
}

const SustainabilitySection: React.FC<SustainabilitySectionProps> = ({
  title,
  description,
  image,
}) => {
  return (
    <section className="bg-[#F7F5F2] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-medium text-[#6F4E45] mb-8 leading-snug">
              {title}
            </h2>

            <div className="space-y-6">
              {description.map((text, index) => (
                <p
                  key={index}
                  className="text-gray-600 text-sm md:text-base leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full aspect-[4/3.5] rounded-lg overflow-hidden">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
