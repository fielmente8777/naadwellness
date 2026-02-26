import TextBanner from "@/components/Banner/TextBanner";
import { roomsPageData } from "./components/roomspagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import RoomsCards from "./components/RoomsCards";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wellness Accommodation & Healing Stay | NAAD Wellness Retreat",
  description: "Experience peaceful wellness-centric stays designed for rejuvenation, rest and therapeutic healing near Delhi.",
  alternates: {
    canonical: "https://naadwellness.com/rooms/",
  },
  openGraph: {
    title: "Wellness Accommodation & Healing Stay | NAAD Wellness Retreat",
    description: "Experience peaceful wellness-centric stays designed for rejuvenation, rest and therapeutic healing near Delhi.",
    url: "https://naadwellness.com/rooms/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/rooms/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};

export default function RoomsPage() {
    return (
        <main className="background">
            <TextBanner {...roomsPageData.heroSection} />
            <RoomsCards cards={roomsPageData.roomsList} />
            <FindYou {...CommonData.findYou} />
        </main>
    );
}