import LinkButton from "@/components/buttons/LinkButton";
import { Section } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";
import BannerSlider from "./BannerSlider";

interface BannerProps {
  images: string[];
  logo: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

const Banner: React.FC<BannerProps> = ({
  images,
  logo,
  title,
  description,
  cta,
}) => {
  return (
    <Section defaultPadding={false} className="grid md:grid-cols-2 grid-cols-1">
      <div className="relative overflow-hidden flex items-center justify-center after:bg-primary after:absolute after:inset-0 after:z-[-1] md:after:z-[-2] w-full h-full">
        {/* bg-element */}
        <div className="absolute inset-0 flex flex-col justify-between z-[-1]">
          <div className="w-full relative aspect-[4/2]">
            <Image src="/landing-page/group-1.png" alt={title} fill />
          </div>
          <div className="w-full relative aspect-[4/2]">
            <Image src="/landing-page/group-2.png" alt={title} fill />
          </div>
        </div>
        
        <div className="max-w-[574px] max-md:py-8 w-full md:mr-20 items-center flex flex-col gap-10 ml-auto">
          <div className="w-[215px] relative aspect-auto h-[80]">
            <Image src={logo} alt={title} fill className="object-contain" />
          </div>
          <div className="lg:grid hidden grid-cols-3 gap-6 w-full">
            {images.slice(0, 3).map((image, index) => (
              <div
                key={index}
                className="w-full aspect-[4/5] relative border border-[#D9D9D9] rounded-2xl overflow-hidden"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
            <BannerSlider images={images} />
          <div className="flex flex-col items-center text-center gap-4 px-4 md:px-10">
            <SectionHeading
              title={title}
              level={1}
              titleColor="white"
              textCenter
            />
            <p className="text-white">{description}</p>
            <LinkButton
              href={cta.href}
              label={cta.label}
              className="w-fit mx-auto text-primary bg-white uppercase rounded-full flex justify-center"
            />
          </div>
        </div>
      </div>
      <div className="w-full relative aspect-square">
        <Image src={images[3]} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/30 z-10 backdrop-blur-[1px]" />
        <div className="absolute inset-2  z-20 border-[0.5px] rounded-2xl overflow-hidden border-white">
          <div className="relative w-full  md:aspect-[4/3.98] aspect-square">
            <Image src={images[3]} alt={title} fill className="object-cover" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Banner;
