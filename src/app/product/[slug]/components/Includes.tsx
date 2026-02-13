"use client";

import LinkButton from "@/components/buttons/LinkButton";
import { useState } from "react";

interface IncludesProps {
  title?: string;
  tabs?: string[];
  benefits?: string[];
  cta?: {
    label: string;
    href: string;
  };
}

const Includes: React.FC<IncludesProps> = ({ title, tabs, benefits, cta }) => {
  // select tabs
  const [selectedTab, setSelectedTab] = useState(tabs ? tabs[0] : "");
  return (
    <div className="space-y-4 bg-background2 rounded-lg p-6">
      <div className="flex items-center gap-2.5 border-b-[0.5px] border-light">
        {tabs?.map((tab, index) => (
          <button
            key={index}
            className={`text-lg  border-b-[0.5px] secondary-font px-4.5 py-1.25 font-bold ${
              tab === selectedTab
                ? "border-primary text-primary"
                : "border-transparent text-light"
            }`}
            onClick={() => setSelectedTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {title && (
        <h2 className="text-dark text-2xl secondary-font font-medium">
          {title}
        </h2>
      )}

      <ul className="flex flex-col gap-2 list-disc pl-6">
        {benefits?.map((benefit, index) => (
          <li key={index} className="text-base text-dark">
            {benefit}
          </li>
        ))}
      </ul>
      {cta && (
        <LinkButton
          href={cta.href}
          label={cta.label}
          arrowIcon={false}
          className="md:w-fit w-full text-base secondary-font md:px-10 md:ml-auto italic flex  bg-primary text-white rounded-full"
        />
      )}
    </div>
  );
};

export default Includes;
