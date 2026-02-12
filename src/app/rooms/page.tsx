import TextBanner from "@/components/Banner/TextBanner";
import { roomsPageData } from "./components/roomspagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import RoomsCards from "./components/RoomsCards";

export default function RoomsPage() {
    return (
        <main className="background">
            <TextBanner {...roomsPageData.heroSection} />
            <RoomsCards cards={roomsPageData.roomsList} />
            <FindYou {...CommonData.findYou} />
        </main>
    );
}