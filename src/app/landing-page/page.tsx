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
import { Metadata } from "next";
import CommonSlider from "@/components/sliders/CommonSlider";
import { homePageData } from "../(home)/components/homepagedata";


export const metadata: Metadata = {
  title: "Naad Wellness | Luxury Ayurveda & Wellness Retreat Near Delhi NCR",
  description:
    "aad Wellness is a luxury wellness retreat near Delhi NCR offering Ayurveda, yoga, meditation and personalised healing programs for mind and body.",
  alternates: {
    canonical: "https://naadwellness.com/landing-page",
  },
  openGraph: {
    title: "Naad Wellness | Luxury Ayurveda & Wellness Retreat Near Delhi NCR",
    description:
      "aad Wellness is a luxury wellness retreat near Delhi NCR offering Ayurveda, yoga, meditation and personalised healing programs for mind and body.",
    url: "https://naadwellness.com/landing-page",
    siteName: "Naad Wellness",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://naadwellness.com/landing-page/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      },
    ],
  },
};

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
      <CommonSlider
        {...homePageData.PressFeatures}
        wrapperSliderClassName="demo "
        sectionClassName="bg-background2"
      />
      <CommonSlider
        {...homePageData.partners}
        wrapperSliderClassName="demo"
        sectionClassName="bg-[#E9E7E2]"
      />
      <SectionWithContainer containerClassName="border border-primary bg-[#f5f1ef] md:rounded-3xl p-0!">
        <div className="md:rounded-3xl md:py-3 bg-white px-0">
          <Form2 rounded />
        </div>
      </SectionWithContainer>
      <Testimonial {...landingPageData.testimonialData} />
    </main>
  );
}
