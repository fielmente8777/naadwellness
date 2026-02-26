import TextBanner from "@/components/Banner/TextBanner";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import { galleryPageData } from "./components/gallerypagedata";
import GallerySection from "./components/GallerySection";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Photo Gallery | NAAD Wellness Retreat India",
  description: "Browse images of NAAD Wellness retreat spaces, therapies, accommodation and wellness experiences.",
  alternates: {
    canonical: "https://naadwellness.com/gallery/",
  },
  openGraph: {
    title: "Photo Gallery | NAAD Wellness Retreat India",
    description: "Browse images of NAAD Wellness retreat spaces, therapies, accommodation and wellness experiences.",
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
      <TextBanner {...galleryPageData?.heroSection} wrapperClassName="lg:px-16!" />
      <GallerySection galleryData={galleryPageData?.galleryData} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
