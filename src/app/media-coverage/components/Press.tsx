import { SectionWithContainer } from "@/components/sectionComponants";
import Image from "next/image";

interface PressProps {
  images: {
    src: string;
    alt: string;
  }[];
}
const Press: React.FC<PressProps> = ({ images }) => {
  return (
    <SectionWithContainer sectionClassName="bg-white">
      <div className="grid lg:grid-cols-6 md:grid-cols-3 grid-cols-2 gap-4">
        {images.map((image, index) => (
          <div key={index} className="w-full aspect-[4/2.3] relative border border-[#D9D9D9] rounded-lg overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover px-3"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>
    </SectionWithContainer>
  );
};

export default Press;
