import CommonSlider2 from "@/components/sliders/CommonSlider2";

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
    <>
      {galleryData.map((section, index) => (
        <CommonSlider2
          key={index}
          title={section.title}
          items={section.items}
          index={index}
        />
      ))}
    </>
  );
};

export default GallerySection;
