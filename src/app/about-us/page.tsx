import CareLedbyExperience from "@/components/sectionComponants/CareLedbyExperience";
import { aboutUsPageData } from "./components/aboutpagedata";
import IntroSection from "./components/IntroSection";
import SustainabilitySection from "./components/SustainbilitySection";
import ValuesSection from "./components/ValuesSection";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FourPillars from "@/components/sectionComponants/FourPillars";
import FindYou from "@/components/sectionComponants/FindYou";
import Faq from "@/components/sectionComponants/Faq";

export default function AboutUs() {
  return (
    <main>
      <IntroSection {...aboutUsPageData?.heroSection} />
      <ValuesSection {...aboutUsPageData?.valuesSection} />
      <SustainabilitySection {...aboutUsPageData?.sustainabilitySection} />
      <CareLedbyExperience {...CommonData.careTeamSection} />
      <FourPillars {...CommonData.pillarsSection} />
      <Faq {...CommonData.faqSection} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
