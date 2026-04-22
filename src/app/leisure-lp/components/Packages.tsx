"use client";
import { packagesNaadType } from "@/@types/type";
import OurPackagesCard from "@/components/cards/OurPackagesCard";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import { SlideBtnIcon } from "@/utils/sliderButtonIcon";
import { useState } from "react";

const Packages: React.FC<packagesNaadType> = ({ title, packagesData }) => {
  const buttons = [...new Set(packagesData.map((item) => item.packageType))];
  // select packages type
  const [selectedType, setSelectedType] = useState(buttons[0]);
  const filteredPackages = packagesData.filter(
    (item) => item.packageType === selectedType
  );
  //   length more than 6 show more button
  const [showMore, setShowMore] = useState(false);

  const handleShowMore = () => {
    if (filteredPackages.length > 6) {
      setShowMore(!showMore);
    }
  };

  return (
    <SectionWithContainer>
      <div className="flex max-md:flex-col gap-6 justify-between overflow-hidden">
        <SectionHeading title={title} wrapperClassName="md:pb-12 pb-6" fontPrimary />
        <div className="flex md:items-center gap-4 max-md:flex-col h-fit">
          {buttons.map((item, index) => (
            <button
              key={index}
              className={`border text-nowrap px-5 py-3 rounded-full active:scale-95 flex items-center justify-between gap-6 transform trasinstion-all duration-300 ease-in-out ${
                item === selectedType
                  ? "bg-primary text-white "
                  : "text-primary hover:bg-primary hover:text-white"
              }`}
              onClick={() => setSelectedType(item)}
            >
              {item}
              <span className={index !== 0 ? "" : "rotate-180"}>
                <SlideBtnIcon />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="w-full flex flex-col gap-4 md:mt-10 mt-6">
        {filteredPackages
          .slice(0, showMore ? filteredPackages.length : 6)
          .map((card, index) => (
            <OurPackagesCard key={index} {...card} />
          ))}
      </div>
      {filteredPackages.length > 6 && (
        <button
          className="w-fit mx-auto text-primary rounded-full px-6 py-2 active:scale-95 border mt-4 ml-auto!"
          onClick={handleShowMore}
        >
          {showMore ? "Show Less" : "Show More"}
        </button>
      )}
    </SectionWithContainer>
  );
};

export default Packages;
