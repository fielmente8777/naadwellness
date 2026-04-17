import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";

interface DoLessAndFeelMoreProps {
  title: string;
  description: string[];
  image: {
    name: string;
    role: string;
    src: string;
  };
  cta: {
    label: string;
    href: string;
  };
}

const DoLessAndFeelMore: React.FC<DoLessAndFeelMoreProps> = ({
  title,
  description,
  image,
  cta,
}) => {
  return (
    <SectionWithContainer
      defaultPadding={false}
      sectionClassName="bg-[#F5F1EF] border-y-[0.5px] border-primary py-10 relative"
    >
      <div className="absolute max-md:hidden top-0 left-1/2 -translate-x-1/2 w-px h-full bg-primary z-10" />
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4 md:gap-0  items-center">
        <div className="relative md:block hidden md:aspect-[4/5.25] overflow-hidden rounded-4xl w-full max-w-md aspect-[4/3.95]">
          <Image
            src={image.src}
            alt={image.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-primary py-1.5 shadow-inner backdrop-blur-md px-4 rounded-3xl">
            <p className="text-center capitalize text-white md:text-lg text-nowrap">
              {image.name} {image.role}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-6 md:gap-10 max-w-lg w-full mx-auto">
          <SectionHeading title={title} />
          <div className="relative md:hidden aspect-[4/5.25] overflow-hidden rounded-4xl w-full">
            <Image
              src={image.src}
              alt={image.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute bottom-3 inset-x-4 bg-primary py-1.5 shadow-inner backdrop-blur-md px-4 rounded-3xl">
              <p className="text-center capitalize text-white md:text-lg">
                {image.name} {image.role}
              </p>
            </div>
          </div>
          <div>
            {description.map((desc, index) => (
              <p
                key={index}
                className="text-dark/80"
                dangerouslySetInnerHTML={{ __html: desc }}
              />
            ))}
          </div>
          <LinkButton
            href={cta.href}
            label={cta.label}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-primary rounded-full uppercase"
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default DoLessAndFeelMore;
