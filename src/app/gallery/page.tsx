import TextBanner from "@/components/Banner/TextBanner";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import { galleryPageData } from "./components/gallerypagedata";
import GallerySection from "./components/GallerySection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery - naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com/gallery/",
  },
  openGraph: {
    title: "Gallery - naad",
    description: "",
    url: "https://naadwellness.com/gallery/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/gallery/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};


export default function GalleryPage() {
 
  return (
    <main className="background">
      <TextBanner {...galleryPageData?.heroSection} />
      <GallerySection galleryData={galleryPageData?.galleryData} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
