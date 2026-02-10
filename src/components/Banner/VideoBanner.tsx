import LandingNavbar from "../navbar/LandingNavbar";
import { LazyLoadedVideo } from "../Video";

interface BannerProps {
  video: {
    src: string;
    poster: string;
  };
}
const VideoBanner: React.FC<BannerProps> = ({ video: { src, poster } }) => {
  return (
    <section className="max_screen_width  md:aspect-[4/1.85] aspect-square relative overflow-hidden md:rounded-b-[56px] rounded-b-[48px]">
      <LazyLoadedVideo
        src={src}
        poster={poster}
        loop
        autoPlay
        muted
        controls={false}
        preload="auto"
      />
      <div className="absolute top-0 inset-x-0 z-20">
        <LandingNavbar />
      </div>
    </section>
  );
};

export default VideoBanner;
