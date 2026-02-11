import TextBanner from "@/components/Banner/TextBanner";
import { mediaCoveragePageData } from "./components/mediapagedata";
import Press from "./components/Press";
import InfluencerCoveragae from "./components/InfluencerCoveragae";

export default function MediaCoveragePage() {
    return (
        <main className="background">
            <TextBanner {...mediaCoveragePageData.heroSection} />
            <Press {...mediaCoveragePageData.press} />
            <InfluencerCoveragae {...mediaCoveragePageData.influencerCoveragae} />
        </main>
    );
}
