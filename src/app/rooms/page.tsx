import TextBanner from "@/components/Banner/TextBanner";
import { roomsPageData } from "./components/roomspagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import RoomsCards from "./components/RoomsCards";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooms - naad",
  description: "",
  alternates: {
    canonical: "https://naadwellness.com/rooms/",
  },
  openGraph: {
    title: "Rooms - naad",
    description: "",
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