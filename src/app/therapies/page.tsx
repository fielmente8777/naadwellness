import TextBanner from "@/components/Banner/TextBanner";
import { therapiesPageData } from "./components/therapiespagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";

export default function TherapiesPage() {
    return (
        <main>
            <TextBanner {...therapiesPageData.heroSection} />
            <FindYou {...CommonData.findYou} />
        </main>
    );
}