import VideoBanner from "@/components/Banner/VideoBanner";
import { landingPageData } from "../landing-page/components/landingPageData";
import LandingAbout from "../landing-page/components/LandingAbout";
import SignatureTherapies from "../landing-page/components/SignatureTherapies";
import WellnessLed from "../landing-page/components/WellnessLed";
import Rooms from "../landing-page/components/Rooms";
import Packages from "../landing-page/components/Packages";
import Testimonial from "@/components/Testimonial";
import {
  Container,
  SectionWithContainer,
} from "@/components/sectionComponants";
import Form2 from "@/components/forms/Form2";

export default function Home() {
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
