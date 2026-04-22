import Form2 from "@/components/forms/Form2";
import { SectionWithContainer } from "@/components/sectionComponants";
import Testimonial from "@/components/sectionComponants/Testimonial";
import CommonSlider from "@/components/sliders/CommonSlider";
import { Metadata } from "next";
import { homePageData } from "../(home)/components/homepagedata";
import Banner from "./components/Banner";
import DoLessAndFeelMore from "./components/DoLessAndFeelMore";
import Experience from "./components/Experience";
import FeelEffortless from "./components/FeelEffortless";
import LandingAbout from "./components/LandingAbout";
import { landingPageData } from "./components/landingPageData";
import Rooms from "./components/Rooms";

export const metadata: Metadata = {
  title: "Leisure Resort Near Delhi NCR | Naad Wellness Retreat",
  description:
    "Escape to Naad Wellness, a luxury leisure resort near Delhi NCR. Perfect for weekend getaways, staycations, and wellness retreats with Ayurveda, yoga, meditation, and relaxing therapies.",

  keywords: [
    "resort near Delhi NCR",
    "weekend getaway Delhi",
    "wellness retreat Delhi NCR",
    "luxury resort Kundli",
    "staycation near Delhi",
    "Ayurveda retreat India",
    "Naad Wellness",
    "relaxation resort Delhi",
    "quick escape near Delhi",
  ],

  metadataBase: new URL("https://naadwellness.in/leisure-lp/"),

  alternates: {
    canonical: "https://naadwellness.in/leisure-lp/",
  },

  openGraph: {
    title: "Leisure Resort Near Delhi NCR | Naad Wellness",
    description:
      "Unwind at Naad Wellness – a peaceful resort near Delhi NCR offering yoga, meditation, spa therapies, and luxury stays for a perfect quick escape.",
    url: "https://naadwellness.in/leisure-lp/",
    siteName: "Naad Wellness",

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Leisure Resort Near Delhi NCR | Naad Wellness",
    description:
      "Luxury wellness retreat near Delhi NCR with Ayurveda, yoga, meditation & relaxing stay experiences.",
    images: ["/images/og-leisure.jpg"], // replace
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function LandingPage() {
  return (
    <main className="background">
      <Banner {...landingPageData.bannerData} />
      <SectionWithContainer containerClassName="border border-primary md:rounded-3xl p-0!">
        <div className="md:rounded-3xl md:py-3 bg-white px-0">
          <Form2 rounded />
        </div>
      </SectionWithContainer>
      <LandingAbout {...landingPageData.about} />
      <FeelEffortless {...landingPageData.feelEffortless} />
      <Experience {...landingPageData.experienceData} />
      <Rooms {...landingPageData.stayData} />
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
