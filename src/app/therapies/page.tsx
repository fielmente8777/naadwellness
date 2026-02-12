import TextBanner from "@/components/Banner/TextBanner";
import { therapiesPageData } from "./components/therapiespagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import TherapiesGallery from "./components/TherapiesGallery";

export default function TherapiesPage() {
  return (
    <main>
      <TextBanner {...therapiesPageData.heroSection} />
      <TherapiesGallery therapies={therapiesPageData?.therapiesList} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
