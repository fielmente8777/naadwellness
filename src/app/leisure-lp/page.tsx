import VideoBanner from "@/components/Banner/VideoBanner";
import Form2 from "@/components/forms/Form2";
import { SectionWithContainer } from "@/components/sectionComponants";
import Testimonial from "@/components/sectionComponants/Testimonial";
import CommonSlider from "@/components/sliders/CommonSlider";
import { Metadata } from "next";
import { homePageData } from "../(home)/components/homepagedata";
import Experience from "./components/Experience";
import FeelEffortless from "./components/FeelEffortless";
import LandingAbout from "./components/LandingAbout";
import { landingPageData } from "./components/landingPageData";
import Rooms from "./components/Rooms";
import DoLessAndFeelMore from "./components/DoLessAndFeelMore";
import Banner from "./components/Banner";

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
  authors: [{ name: "Naad Wellness", url: "https://naadwellness.in" }],
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    }
  },
};

export default function LandingPage() {
  return (
    <main className="background">
      <Banner {...landingPageData.bannerData} />
      {/* <VideoBanner {...landingPageData.bannerData} /> */}
      <SectionWithContainer containerClassName="border border-primary md:rounded-3xl p-0!">
        <div className="md:rounded-3xl md:py-3 bg-white px-0">
          <Form2 rounded />
        </div>
      </SectionWithContainer>
      <LandingAbout {...landingPageData.about} />
      <FeelEffortless {...landingPageData.feelEffortless} />
      {/* <SignatureTherapies {...landingPageData.signatureTherapiesData} /> */}
      {/* <Packages {...landingPageData.packagesNaadData} /> */}
      <Experience {...landingPageData.experienceData} />
      <Rooms {...landingPageData.stayData} />
      {/* <WellnessLed {...landingPageData.teamData} /> */}
      <DoLessAndFeelMore {...landingPageData.doLessAndFeelMoreData} />
      <CommonSlider
        {...homePageData.PressFeatures}
        wrapperSliderClassName="demo "
        sectionClassName="bg-background2"
      />
      <Testimonial {...landingPageData.testimonialData} />
      <CommonSlider
        {...homePageData.partners}
        wrapperSliderClassName="demo"
        sectionClassName="bg-[#e9e7e2] border-b-[0.5px] border-primary"
      />
      <SectionWithContainer containerClassName="border border-primary bg-[#f5f1ef] md:rounded-3xl p-0!">
        <div className="md:rounded-3xl md:py-3 bg-white px-0">
          <Form2 rounded />
        </div>
      </SectionWithContainer>
    </main>
  );
}
