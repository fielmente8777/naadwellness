import VideoBanner from "@/components/Banner/VideoBanner";
import LandingAbout from "./components/LandingAbout";
import { SectionWithContainer } from "@/components/sectionComponants";
import Form2 from "@/components/forms/Form2";
import { landingPageData } from "./components/landingPageData";
import SignatureTherapies from "./components/SignatureTherapies";
import Packages from "./components/Packages";
import Rooms from "./components/Rooms";
import WellnessLed from "./components/WellnessLed";
import Testimonial from "@/components/sectionComponants/Testimonial";

export default function LandingPage() {
  return (
    <main className="bg-background">
      <VideoBanner {...landingPageData.bannerData} />
      <LandingAbout {...landingPageData.about} />
      <SectionWithContainer containerClassName="border border-primary md:rounded-3xl p-0!">
        <div className="md:rounded-3xl md:py-3 bg-white px-0">
          <Form2 rounded />
        </div>
      </SectionWithContainer>
      <SignatureTherapies {...landingPageData.signatureTherapiesData} />
      <Packages {...landingPageData.packagesNaadData} />
      <Rooms {...landingPageData.stayData} />
      <WellnessLed {...landingPageData.teamData} />
      <Testimonial {...landingPageData.testimonialData} />
    </main>
  );
}
