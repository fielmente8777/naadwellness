import TextBanner from "@/components/Banner/TextBanner";
import CommonSlider2 from "@/components/sliders/CommonSlider2";
import { mediaCoveragePageData } from "./components/mediapagedata";
import Press from "./components/Press";

export default function MediaCoveragePage() {
    return (
        <main className="background">
            <TextBanner {...mediaCoveragePageData.heroSection} />
            <Press {...mediaCoveragePageData.press} />
            <CommonSlider2 perView={5} {...mediaCoveragePageData.influencerCoveragae} />
        </main>
    );
}
