"use client";
import { OffersGridProps } from "@/@types/type";
import { SectionWithContainer } from "@/components/sectionComponants";
import { useState } from "react";
import OfferCard from "./OfferCard";

const OffersGrid: React.FC<OffersGridProps> = ({ offers }) => {
  // filter button
  const buttons = [...new Set(offers.map((item) => item.category))];
  // select packages type
  const [selectedType, setSelectedType] = useState(buttons[0]);
  const filteredPackages = offers.filter(
    (item) => item.category === selectedType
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
      <div className="flex flex-col gap-6 justify-between overflow-hidden">
        <div className="flex md:items-center md:justify-center max-md:flex-col w-full">
          {buttons.map((item, index) => (
            <button
              key={index}
              className={`border-b text-nowrap px-8 py-2 flex items-center justify-between gap-6 transform trasinstion-all duration-300 ease-in-out ${
                item === selectedType
                  ? "text-primary border-primary"
                  : "text-primary"
              }`}
              onClick={() => setSelectedType(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages
            ?.filter((item) => item.show === true)
            .map((item, index) => {
              if (index < 6 || showMore === true) {
                return <OfferCard key={index} {...item} />;
              }
            })}
        </div>
        {filteredPackages.length > 6 && (
          <button
            onClick={handleShowMore}
            className="text-primary hover:underline"
          >
            {showMore ? "Show less" : "Show more"}
          </button>
        )}
      </div>
    </SectionWithContainer>
  );
};

export default OffersGrid;
