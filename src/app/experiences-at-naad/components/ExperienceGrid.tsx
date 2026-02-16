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
              <h3 className="text-xl secondary-font font-medium text-dark">
                {item.name}
              </h3>

              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {item.description}
              </p>

              <p className="text-sm text-gray-600 mt-3 flex items-center gap-2">
                <span>
                  <BadIcon />
                </span>
                {item.duration}
              </p>

              <Link
                href={`/product/${item.name
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-+|-+$/g, "")}`}
                className="mt-5 bg-[#EFE9E5] secondary-font italic font-medium text-[#6F4E45] text-base py-2 rounded-full text-center hover:bg-[#E5DCD6] transition"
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

export const BadIcon = () => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2.66634 8H13.333C14.0694 8 14.6663 8.59695 14.6663 9.33333V12C14.6663 12.3682 14.3679 12.6667 13.9997 12.6667H1.99967C1.63148 12.6667 1.33301 12.3682 1.33301 12V9.33333C1.33301 8.59695 1.92996 8 2.66634 8Z"
      stroke="#7C5A50"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.66699 8.00008V4.66675C2.66699 3.56218 3.56242 2.66675 4.66699 2.66675H11.3337C12.4382 2.66675 13.3337 3.56218 13.3337 4.66675V8.00008"
      stroke="#7C5A50"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.0005 12.6667V14.0001"
      stroke="#7C5A50"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.00049 12.6667V14.0001"
      stroke="#7C5A50"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.66699 5.33325H6.00032C5.26394 5.33325 4.66699 5.9302 4.66699 6.66658V6.66659C4.66699 7.40297 5.26394 7.99992 6.00032 7.99992H6.66699C7.40337 7.99992 8.00032 7.40297 8.00032 6.66659V6.66658C8.00032 5.9302 7.40337 5.33325 6.66699 5.33325Z"
      stroke="#7C5A50"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10 5.33337H9.33333C8.59695 5.33337 8 5.93033 8 6.6667V6.66671C8 7.40309 8.59695 8.00004 9.33333 8.00004H10C10.7364 8.00004 11.3333 7.40309 11.3333 6.66671V6.6667C11.3333 5.93033 10.7364 5.33337 10 5.33337Z"
      stroke="#7C5A50"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
