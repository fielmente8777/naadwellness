import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";

export default function GalleryPage() {
    return (
        <main>
            {/* <TextBanner {...therapiesPageData.heroSection} /> */}
            <FindYou {...CommonData.findYou} />
        </main>
    );
}