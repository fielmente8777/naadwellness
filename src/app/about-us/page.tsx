import CareLedbyExperience from "@/components/sectionComponants/CareLedbyExperience";
import { aboutUsPageData } from "./components/aboutpagedata";
import IntroSection from "./components/IntroSection";
import SustainabilitySection from "./components/SustainbilitySection";
import ValuesSection from "./components/ValuesSection";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FourPillars from "@/components/sectionComponants/FourPillars";
import FindYou from "@/components/sectionComponants/FindYou";
import Faq from "@/components/sectionComponants/Faq";
import Journal from "../(home)/components/Journal";
import { homePageData } from "../(home)/components/homepagedata";
import { Metadata } from "next";



export const metadata: Metadata = {
  title: "About NAAD Wellness | Holistic Healing Retreat & Experts",
  description: "Learn about NAAD Wellness, its Ayurvedic philosophy, expert practitioners and integrated approach to holistic health.",
  alternates: {
    canonical: "https://naadwellness.com/about-us/",
  },
  openGraph: {
    title: "About NAAD Wellness | Holistic Healing Retreat & Experts",
    description: "Learn about NAAD Wellness, its Ayurvedic philosophy, expert practitioners and integrated approach to holistic health.",
    url: "https://naadwellness.com/about-us/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/about-us/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};


export default function AboutUs() {
  return (
    <main className="background">
      <IntroSection {...aboutUsPageData?.heroSection} />
      <ValuesSection {...aboutUsPageData?.valuesSection} />
      <SustainabilitySection {...aboutUsPageData?.sustainabilitySection} />
      <CareLedbyExperience {...CommonData.careTeamSection} />
      <FourPillars {...CommonData.pillarsSection} />
      <Faq {...CommonData.faqSection} />
      <Journal {...homePageData.journalSection} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
