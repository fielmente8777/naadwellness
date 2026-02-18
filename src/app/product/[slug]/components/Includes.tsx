"use client";

import LinkButton from "@/components/buttons/LinkButton";
import { useMemo, useState } from "react";

interface IncludesProps {
  title?: string;
  includes: {
    category: string;
    benefits: string[];
    price?: {
      original: string;
      duration: string;
      tex: string;
    };
  }[];
  cta?: {
    label: string;
    href: string;
  };
}

const Includes: React.FC<IncludesProps> = ({ title, includes, cta }) => {
  const tabs = useMemo(() => includes.map((item) => item.category), [includes]);

  // initialize ONCE, safely
  const [selectedTab, setSelectedTab] = useState(() => tabs[0]);

  const activeInclude = useMemo(
    () => includes.find((item) => item.category === selectedTab),
    [includes, selectedTab]
  );
  console.log(activeInclude?.benefits);
  if (!tabs.length) return null;

  return (
    <div className="space-y-4 bg-background2 rounded-lg p-6">
      {/* Tabs */}
      <div className="flex lg:items-center hide-scroll max-lg:overflow-x-auto text-nowrap gap-2.5 border-b-[0.5px] border-light">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`text-lg border-b-[0.5px] secondary-font md:px-4.5 px-2.5 py-1.25 font-bold ${
              tab === selectedTab
                ? "border-primary text-primary"
                : "border-transparent text-light"
            }`}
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
        {activeInclude?.benefits.map((benefit, index) => (
          <li key={index} className="text-base text-dark">
            {benefit}
          </li>
        ))}
      </ul>
      <div className="flex md:flex-row flex-col md:items-center gap-4">
        {activeInclude?.price && (
          <div className="space-y-1">
            <p className="text-xl text-primary flex items-center gap-6">
              <span
                className="sr-only"
                data-original-price={activeInclude?.price.original}
                data-original-text={activeInclude?.price.original}
              >
                {activeInclude?.price.original}
              </span>
              <span className="font-semibold">
                {activeInclude?.price.original}
              </span>{" "}
              <span className="text-xs capitalize text-[#757575] font-semibold">
                {activeInclude?.price.duration}
              </span>
            </p>
            <p className="text-xs text-[#757575] font-semibold">
              {activeInclude?.price.tex}
            </p>
          </div>
        )}
        {cta && (
          <LinkButton
            href={cta.href}
            label={cta.label}
            arrowIcon={false}
            className="md:w-fit max-md:justify-center w-full text-nowrap text-base secondary-font md:px-10 md:ml-auto italic flex bg-primary text-white rounded-full"
          />
        )}
      </div>
    </div>
  );
};

export default Includes;
