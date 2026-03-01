import TextBanner from "@/components/Banner/TextBanner";
import CommonSlider2 from "@/components/sliders/CommonSlider2";
import { mediaCoveragePageData } from "./components/mediapagedata";
import Press from "./components/Press";
import { Metadata } from "next";



export const metadata: Metadata = {
  title: "NAAD Wellness in the Press | Media Features",
  description: "Explore media coverage, press features and recognition of NAAD Wellness and its transformative healing philosophy.",
  alternates: {
    canonical: "https://naadwellness.com/media-coverage/",
  },
  openGraph: {
    title: "NAAD Wellness in the Press | Media Features",
    description: "Explore media coverage, press features and recognition of NAAD Wellness and its transformative healing philosophy.",
    url: "https://naadwellness.com/media-coverage/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/media-coverage/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};

export default function MediaCoveragePage() {
    return (
        <main className="background">
            <TextBanner {...mediaCoveragePageData.heroSection} />
            <Press {...mediaCoveragePageData.press} />
            <CommonSlider2 perView={5} textCenter {...mediaCoveragePageData.influencerCoveragae} />
        </main>
    );
}
