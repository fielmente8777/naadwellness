"use client";

import { SectionWithContainer } from "@/components/sectionComponants";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Experience {
  name: string;
  duration: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  packageType: string;
  image?: string;
}

interface ExperiencesGridProps {
  experiences: Experience[];
}

export default function ExperiencesGrid({ experiences }: ExperiencesGridProps) {
  const [activeTab, setActiveTab] = useState("Experiential Packages");

  const filteredExperiences = experiences.filter(
    (item) => item.packageType === activeTab
  );

  return (
    <SectionWithContainer sectionClassName="bg-white">
      {/* Top Tabs + Currency */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex gap-10 text-sm font-medium">
          <button
            onClick={() => setActiveTab("Experiential Packages")}
            className={`pb-1 border-b-2 transition ${
              activeTab === "Experiential Packages"
                ? "border-[#7A5C52] text-[#7A5C52]"
                : "border-transparent text-gray-500 hover:text-[#7A5C52]"
            }`}
          >
            Experiential
          </button>

          <button
            onClick={() => setActiveTab("Medical Packages")}
            className={`pb-1 border-b-2 transition ${
              activeTab === "Medical Packages"
                ? "border-[#7A5C52] text-[#7A5C52]"
                : "border-transparent text-gray-500 hover:text-[#7A5C52]"
            }`}
          >
            Medical
          </button>
        </div>

        {/* <select className="border rounded-md px-3 py-1 text-sm text-gray-600">
            <option>INR (₹)</option>
            <option>USD ($)</option>
          </select> */}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-4 gap-10">
        {filteredExperiences.map((item, index) => (
          <div key={index} className="flex flex-col group">
            {/* Image */}
            <div className="relative w-full h-64 rounded-xl overflow-hidden">
              <Image
                src={item.image || "/placeholder.jpg"}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="mt-5 flex flex-col grow">
              <h3 className="text-base font-medium text-[#5C4033]">
                {item.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {item.description}
              </p>

              <p className="text-sm text-gray-600 mt-3">{item.duration}</p>

              <Link
                href={`/product/${item.name
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-+|-+$/g, "")}`}
                className="mt-5 bg-[#EFE9E5] text-[#6F4E45] text-sm py-2 rounded-full text-center hover:bg-[#E5DCD6] transition"
              >
                {item.cta.label}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </SectionWithContainer>
  );
}
