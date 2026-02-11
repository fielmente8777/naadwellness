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
    <section className="bg-[#F7F5F2] py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-medium text-[#6F4E45] mb-16">
          {title}
        </h2>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {values.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Icon Image */}
              <div className="mb-6 relative w-16 h-16">
                <Image
                  src={item.icon}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
