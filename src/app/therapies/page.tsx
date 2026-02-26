import TextBanner from "@/components/Banner/TextBanner";
import { therapiesPageData } from "./components/therapiespagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import TherapiesGallery from "./components/TherapiesGallery";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ayurvedic & Holistic Therapies | NAAD Wellness India",
  description: "Explore personalised therapy options including Ayurveda, naturopathy, yoga treatments and evidence-based healing solutions.",
  alternates: {
    canonical: "https://naadwellness.com/therapies/",
  },
  openGraph: {
    title: "Ayurvedic & Holistic Therapies | NAAD Wellness India",
    description: "Explore personalised therapy options including Ayurveda, naturopathy, yoga treatments and evidence-based healing solutions.",
    url: "https://naadwellness.com/therapies/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/therapies/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};

export default function TherapiesPage() {
  return (
    <main>
      <TextBanner {...therapiesPageData.heroSection} />
      <TherapiesGallery therapies={therapiesPageData?.therapiesList} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
