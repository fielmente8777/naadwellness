import LandingNavbar from "../navbar/LandingNavbar";
import { LazyLoadedVideo } from "../Video";

interface BannerProps {
  video: {
    src: string;
    poster: string;
  };
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonLink?: string;
  showMapText?: string;
}

const VideoBanner: React.FC<BannerProps> = ({
  video: { src, poster },
  title,
  subtitle,
  buttonText,
  buttonLink,
  showMapText,
}) => {
  const hasContent = title || subtitle || buttonText || showMapText;

  return (
    <section
      className={`max_screen_width md:aspect-[4/1.85] aspect-square relative overflow-hidden  ${!hasContent ? "md:rounded-b-[56px] rounded-b-[48px]" : ""}`}
    >
      {/* Video */}
      <LazyLoadedVideo
        src={src}
        poster={poster}
        loop
        autoPlay
        muted
        controls={false}
        preload="auto"
      />

      {/* Dark Overlay */}
      {hasContent && <div className="absolute inset-0 bg-black/40 z-10" />}

      {/* Navbar */}
      {!hasContent && (
        <div className="absolute top-0 inset-x-0 z-20">
          <LandingNavbar />
        </div>
      )}

      {/* Center Content */}
      {hasContent && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-6">
          {title && (
            <h1 className="text-3xl md:text-5xl font-semibold">{title}</h1>
          )}

          {subtitle && (
            <p className="mt-3 text-sm md:text-lg opacity-90">{subtitle}</p>
          )}

          {buttonText && buttonLink && (
            <a
              href={buttonLink}
              className="mt-6 bg-white text-primary px-6 py-3 rounded-full text-sm font-medium hover:opacity-90 transition"
            >
              {buttonText}
            </a>
          )}

          {showMapText && (
            <p className="mt-4 text-sm opacity-80">{showMapText}</p>
          )}
        </div>
      )}
    </section>
  );
};

export default VideoBanner;

// import LandingNavbar from "../navbar/LandingNavbar";
// import { LazyLoadedVideo } from "../Video";

// interface BannerProps {
//   video: {
//     src: string;
//     poster: string;
//   };
// }
// const VideoBanner: React.FC<BannerProps> = ({ video: { src, poster } }) => {
//   return (
//     <section className="max_screen_width  md:aspect-[4/1.85] aspect-square relative overflow-hidden md:rounded-b-[56px] rounded-b-[48px]">
//       <LazyLoadedVideo
//         src={src}
//         poster={poster}
//         loop
//         autoPlay
//         muted
//         controls={false}
//         preload="auto"
//       />
//       <div className="absolute top-0 inset-x-0 z-20">
//         <LandingNavbar />
//       </div>
//     </section>
//   );
// };

// export default VideoBanner;
