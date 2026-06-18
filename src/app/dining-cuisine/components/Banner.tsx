import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";
import Link from "next/link";
import { JSX } from "react";

interface BannerProps {
  src: string;
  title: string;
  paragraphs: string[];
  badges: {
    title: string;
    icon: JSX.Element;
  }[];
  contactSection: {
    title: string;
    links: {
      href: string;
      label: string;
    }[];
  };
}

const Banner: React.FC<BannerProps> = ({
  title,
  paragraphs,
  badges,
  contactSection,
  src,
}) => {
  return (
    <SectionWithContainer
      sectionClassName="bg-white md:py-16 max-md:pb-12"
      defaultPadding={false}
      containerClassName="grid md:grid-cols-2 md:gap-12 gap-6 px-0!"
    >
      <div className="w-full relative aspect-[4/3.5] overflow-hidden md:hidden">
        <Image src={src} alt={title} fill className="object-cover" />
      </div>
      <div className="flex flex-col gap-7 max-md:px-4">
        <SectionHeading title={title} level={1} />
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-light">
            {paragraph}
          </p>
        ))}
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              {badge.icon}
              <p className="text-center text-[0.9rem]! text-primary">
                {badge.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-6 max-md:px-4">
        <div className="w-full relative aspect-square md:aspect-[4/4.5] rounded-2xl overflow-hidden md:block hidden">
          <Image src={src} alt={title} fill className="object-cover" />
        </div>
        <div className="bg-background2 p-6 rounded-lg shadow">
          <SectionHeading
            title={contactSection.title}
            titleClassName="text-2xl!"
            titleColor="dark"
          />
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto]">
            <div className="flex flex-col gap-2 mt-3">
              {contactSection.links.slice(0, 4).map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            {/* <LinkButton
              arrowIcon={false}
              className="rounded-full mt-3 bg-primary text-white border-none italic secondary-font px-12 h-fit"
              href={contactSection.links[3].href}
              label={contactSection.links[3].label}
            /> */}
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Banner;
