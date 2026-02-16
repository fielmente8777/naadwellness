import TextBanner from "@/components/Banner/TextBanner";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import { galleryPageData } from "./components/gallerypagedata";
import GallerySection from "./components/GallerySection";

export default function GalleryPage() {
 
  return (
    <main className="background">
      <TextBanner {...galleryPageData?.heroSection} />
      <GallerySection galleryData={galleryPageData?.galleryData} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
