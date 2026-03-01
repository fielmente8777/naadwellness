import CareLedbyExperience from "@/components/sectionComponants/CareLedbyExperience";
import { CommonData } from "@/components/sectionComponants/CommonData";
import Faq from "@/components/sectionComponants/Faq";
import FindYou from "@/components/sectionComponants/FindYou";
import Banner from "./components/Banner";
import { diningCuisinePageData } from "./components/diningpagedata";
import { Container, Section } from "@/components/sectionComponants";
import Image from "next/image";
import CommonSlider2 from "@/components/sliders/CommonSlider2";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sattvic & Wellness Cuisine | NAAD Wellness Dining Experience",
  description:
    "Enjoy wholesome Ayurvedic-inspired sattvic cuisine supporting your wellness therapies and nutritional balance.",
  alternates: {
    canonical: "https://naadwellness.com/dining-cuisine/",
  },
  openGraph: {
    title: "Sattvic & Wellness Cuisine | NAAD Wellness Dining Experience",
    description:
      "Enjoy wholesome Ayurvedic-inspired sattvic cuisine supporting your wellness therapies and nutritional balance.",
    url: "https://naadwellness.com/dining-cuisine/",
    siteName: "Naad Wellness",

    images: [
      {
        url: "https://naadwellness.com/dining-cuisine/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      },
    ],
  },
};

export default function DiningAndCuisine() {
  return (
    <main className="background">
      <Banner {...diningCuisinePageData.heroSection} />
      <CommonSlider2 {...diningCuisinePageData.gallery} index={1} textCenter />
      <Section
        defaultPadding={false}
        className="relative w-full aspect-[4/4.5] md:aspect-[4/1.6] overflow-hidden"
      >
        <Image
          src={diningCuisinePageData.philosophySection.src}
          alt={diningCuisinePageData.philosophySection.title}
          className="object-cover"
          fill
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <Container className="flex flex-col gap-4 md:max-w-4xl! text-center">
            <h2 className="text-3xl md:text-5xl text-white font-semibold secondary-font max-w-4xl text-center mx-auto">
              <i>{diningCuisinePageData.philosophySection.title}</i>
            </h2>
            <p className="text-white">
              {diningCuisinePageData.philosophySection.description}
            </p>
          </Container>
        </div>
      </Section>
      <CareLedbyExperience {...CommonData.careTeamSection} />
      <Faq {...CommonData.faqSection} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
