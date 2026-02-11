import { aboutUsPageData } from "./components/aboutpagedata";
import IntroSection from "./components/IntroSection";
import SustainabilitySection from "./components/SustainbilitySection";
import ValuesSection from "./components/ValuesSection";

export default function AboutUs() {
  return (
    <main>
      <IntroSection {...aboutUsPageData?.heroSection} />
      <ValuesSection {...aboutUsPageData?.valuesSection} />
      <SustainabilitySection {...aboutUsPageData?.sustainabilitySection} />
    </main>
  );
}
