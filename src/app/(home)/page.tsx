import VideoBanner from "@/components/Banner/VideoBanner";
import { landingPageData } from "../landing-page/components/landingPageData";
import { Container, Section } from "@/components/sectionComponants";
import CareLedbyExperience from "@/components/sectionComponants/CareLedbyExperience";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import FourPillars from "@/components/sectionComponants/FourPillars";
import WebSiteTestimonial from "@/components/sectionComponants/WebSiteTestimonial";
import CommonSlider from "@/components/sliders/CommonSlider";
import Image from "next/image";
import { contact } from "../../utils/constent";
import HealingProgrammes from "./components/HealingPrograms";
import HomeAbout from "./components/HomeAbout";
import { homePageData } from "./components/homepagedata";
import Journal from "./components/Journal";

export default function Home() {
  const video = {
    src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/Naad-Wellness/naad-web-V_2-1.mp4",
    poster: "/bnr.jpg",
  };

  return (
    <main className="background">
      <div className="">
        <VideoBanner
          video={video}
          title="Welcome To Naad"
          subtitle="India’s Top Wellness Destination"
          buttonText="Curate My Stay"
          showMapText="Show on Maps"
          href={contact.addressLink}
        />
      </div>
      <HomeAbout {...homePageData.luxuryRetreatSection} />

      <HealingProgrammes {...homePageData?.curatedHealingProgrammes} />

      <Section
        defaultPadding={false}
        className="relative w-full aspect-[4/4.5] md:aspect-[4/1.5]"
      >
        <Image
          src={homePageData.philosophySection.src}
          alt={homePageData.philosophySection.quote}
          className="object-cover object-center"
          fill
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <Container>
            <h2 className="text-2xl md:text-5xl text-white/80 primary-font max-w-4xl text-center mx-auto">
              {homePageData.philosophySection.quote}
            </h2>
          </Container>
        </div>
      </Section>
      <FourPillars {...CommonData.pillarsSection} />
      <CareLedbyExperience {...CommonData.careTeamSection} />
      <WebSiteTestimonial />
      <CommonSlider
        {...homePageData.PressFeatures}
        wrapperSliderClassName="demo"
      />
      <CommonSlider
        {...homePageData.partners}
        wrapperSliderClassName="demo"
        sectionClassName="bg-white"
      />
      <Journal {...homePageData.journalSection} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
