import TextBanner from "@/components/Banner/TextBanner";
import CommonSlider2 from "@/components/sliders/CommonSlider2";
import { mediaCoveragePageData } from "./components/mediapagedata";
import Press from "./components/Press";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Media Coverage – naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com/media-coverage/",
  },
  openGraph: {
    title: "Media Coverage – naad",
    description: "",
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
            <CommonSlider2 perView={5} {...mediaCoveragePageData.influencerCoveragae} />
        </main>
    );
}
