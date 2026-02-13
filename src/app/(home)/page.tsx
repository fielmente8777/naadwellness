import VideoBanner from "@/components/Banner/VideoBanner";
import { landingPageData } from "../landing-page/components/landingPageData";

import { Container, Section } from "@/components/sectionComponants";
import CareLedbyExperience from "@/components/sectionComponants/CareLedbyExperience";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import FourPillars from "@/components/sectionComponants/FourPillars";
import Image from "next/image";
import HomeAbout from "./components/HomeAbout";
import { homePageData } from "./components/homepagedata";
import HealingProgrammes from "./components/HealingPrograms";
import CommonSlider from "@/components/sliders/CommonSlider";
import Journal from "./components/Journal";
import WebSiteTestimonial from "@/components/sectionComponants/WebSiteTestimonial";

export default function Home() {
  return (
    <main className="background">
      <div className="">
        <VideoBanner
          video={landingPageData.bannerData.video}
          title="Welcome To Naad"
          subtitle="India’s Top Wellness Destination"
          buttonText="Know My Stay"
          buttonLink="/stay"
          showMapText="Show on Maps"
        />
      </div>
      <HomeAbout {...homePageData.luxuryRetreatSection} />

      <HealingProgrammes {...homePageData?.curatedHealingProgrammes} />

      <Section
        defaultPadding={false}
        className="relative w-full aspect-video md:aspect-[4/1.5]"
      >
        <Image
          src={homePageData.philosophySection.src}
          alt={homePageData.philosophySection.quote}
          className="object-cover"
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
      <Journal {...homePageData.journalSection} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
