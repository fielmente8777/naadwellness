import TextBanner from "@/components/Banner/TextBanner";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import ExperiencesGrid from "./components/ExperienceGrid";
import { experiencesAtNaadPageData } from "./components/experiencespagedata";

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
