import TextBanner from "@/components/Banner/TextBanner";
import { offersPageData } from "./components/offerspagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import OffersGrid from "./components/OffersGrid";

export default function OffersPage() {
  return (
    <main>
      <TextBanner {...offersPageData.heroSection} />
      <OffersGrid offers={offersPageData.packages} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
