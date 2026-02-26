import TextBanner from "@/components/Banner/TextBanner";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import ExperiencesGrid from "./components/ExperienceGrid";
import { experiencesAtNaadPageData } from "./components/experiencespagedata";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Wellness Retreat Programs in India | Holistic Healing at NAAD Wellness",
  description:
    "Discover curated wellness programs at NAAD Wellness — detox, de-stress & rejuvenation retreats designed for complete wellbeing and transformation.",
  alternates: {
    canonical: "https://naadwellness.com/experiences-at-naad/",
  },
  openGraph: {
    title:
      "Wellness Retreat Programs in India | Holistic Healing at NAAD Wellness",
    description:
      "Discover curated wellness programs at NAAD Wellness — detox, de-stress & rejuvenation retreats designed for complete wellbeing and transformation.",
    url: "https://naadwellness.com/experiences-at-naad/",
    siteName: "Naad Wellness",
    locale: "en-US",
    type: "website",
    images: [
      {
        url: "https://naadwellness.com/experiences-at-naad/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      },
    ],
  },
};

export default function ExperiencesAtNaad() {
  return (
    <main className="background">
      <TextBanner {...experiencesAtNaadPageData?.heroSection} />
      <ExperiencesGrid
        experiences={experiencesAtNaadPageData?.experiencesList}
      />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
