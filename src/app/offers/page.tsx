import TextBanner from "@/components/Banner/TextBanner";
import { offersPageData } from "./components/offerspagedata";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import OffersGrid from "./components/OffersGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wellness Retreat Offers & Special Packages | NAAD Wellness",
  description: "Explore seasonal wellness retreat offers and customised packages for detox, stress relief, healing and rejuvenation.",
  alternates: {
    canonical: "https://naadwellness.com/offers/",
  },
  openGraph: {
    title: "Wellness Retreat Offers & Special Packages | NAAD Wellness",
    description: "Explore seasonal wellness retreat offers and customised packages for detox, stress relief, healing and rejuvenation.",
    url: "https://naadwellness.com/offers/",
    siteName: "Naad Wellness",
   
    images: [
      {
        url: "https://naadwellness.com/offers/og-image.png",
        width: 800,
        height: 600,
        alt: "Naad Wellness",
      }
    ]
  },
};
export default function OffersPage() {
  return (
    <main>
      <TextBanner {...offersPageData.heroSection} />
      <OffersGrid offers={offersPageData.packages} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
}
