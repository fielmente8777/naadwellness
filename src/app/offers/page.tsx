import TextBanner from "@/components/Banner/TextBanner";
import { offersPageData } from "./components/offerspagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";

export default function OffersPage() {
    return (
        <main>
            <TextBanner {...offersPageData.heroSection} />
            <FindYou {...CommonData.findYou} />
        </main>
    );
}