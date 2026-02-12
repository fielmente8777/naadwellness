import TextBanner from "@/components/Banner/TextBanner";
import CommonSlider from "@/components/sliders/CommonSlider";
import { mediaCoveragePageData } from "./components/mediapagedata";
import Press from "./components/Press";

export default function MediaCoveragePage() {
    return (
        <main className="background">
            <TextBanner {...mediaCoveragePageData.heroSection} />
            <Press {...mediaCoveragePageData.press} />
            <CommonSlider {...mediaCoveragePageData.influencerCoveragae} />
        </main>
    );
}
