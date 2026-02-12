import { Section } from "@/components/sectionComponants";
import CommonSlider from "@/components/sliders/CommonSlider2";
import React from "react";

interface GallerySectionProps {
  galleryData: {
    title: string;
    items: {
      title?: string;
      image: string;
    }[];
  }[];
}

const GallerySection = ({ galleryData }: GallerySectionProps) => {
  return (
    <Section>
      {galleryData.map((section, index) => (
        <CommonSlider
          key={index}
          title={section.title}
          items={section.items}
          index={index}
        />
      ))}
    </Section>
  );
};

export default GallerySection;
