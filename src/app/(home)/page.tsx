import VideoBanner from "@/components/Banner/VideoBanner";
import { landingPageData } from "../landing-page/components/landingPageData";
import LandingAbout from "../landing-page/components/LandingAbout";
import SignatureTherapies from "../landing-page/components/SignatureTherapies";
import WellnessLed from "../landing-page/components/WellnessLed";
import Rooms from "../landing-page/components/Rooms";
import Packages from "../landing-page/components/Packages";
import Testimonial from "@/components/Testimonial";

export default function Home() {
  return (
    <main className="bg-background">
      <VideoBanner {...landingPageData.bannerData}/>
      <LandingAbout {...landingPageData.about} />
      <SignatureTherapies {...landingPageData.signatureTherapiesData} />
      <Packages {...landingPageData.packagesNaadData}/>
      <Rooms {...landingPageData.stayData}/>
      <WellnessLed {...landingPageData.teamData}/>
      <Testimonial {...landingPageData.testimonialData}/>
    </main>
  );
}
