import VideoBanner from "@/components/Banner/VideoBanner";
import { landingPageData } from "../landing-page/components/landingPageData";

export default function Home() {
  return (
    <main className="bg-background">
      <div className="mt-20">
        <VideoBanner
          video={landingPageData.bannerData.video}
          title="Welcome To Naad"
          subtitle="India’s Top Wellness Destination"
          buttonText="Know My Stay"
          buttonLink="/stay"
          showMapText="Show on Maps"
        />
      </div>
    </main>
  );
}
