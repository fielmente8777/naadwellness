import { experiencesAtNaadPageData } from "@/app/experiences-at-naad/components/experiencespagedata";
import {
  AyushNabhCertified,
  EcoConsciousDesign,
  HimalayanSaltCave,
  TurkishHammam,
} from "@/utils/PageIcons";
import { mediaCoveragePageData } from "../../media-coverage/components/mediapagedata";
import { BlogSlugPageData } from "@/app/[slug]/components/BlogSlugPageData";

export const homePageData = {
  bannerData: {
    title: "Welcome to Naad",
    subtitle: "India’s Top Wellness Destination",
    primaryCTA: "Curate My Stay",
    secondaryCTA: "Show on Maps",
  },

  luxuryRetreatSection: {
    image: "/home-page/luxuryRetreatSection.png",
    title: "Luxury Wellness Retreat Near Delhi",
    description: [
      "As a certified luxury wellness retreat near Delhi, Naad Wellness offers <b>Ayurveda, Naturopathy, Yoga,</b> and <b>Meditation</b>.",
      "Set in serene Sonipat greenery, we blend ancient wisdom with modern therapies to create transformative, holistic experiences for guests seeking genuine balance and renewal.",
    ],
    badges: [
      { title: "AYUSH & NABH Certified", icon: <AyushNabhCertified /> },
      { title: "Turkish Hammam", icon: <TurkishHammam /> },
      { title: "Eco-Conscious Design", icon: <EcoConsciousDesign /> },
      { title: "Himalayan Salt Cave", icon: <HimalayanSaltCave /> },
    ],
  },

  curatedHealingProgrammes: {
    title: "Curated Healing Programmes",
    programmes: experiencesAtNaadPageData.experiencesList,
  },

  philosophySection: {
    quote: `“Ancient wisdom applied to modern lives. Wellness that works with you.”`,
    src: "/home-page/philosophySection.jpg",
  },

  PressFeatures: {
    title: "Press & Features",
    images: mediaCoveragePageData.press.images,
  },
  partners: {
    // title: "Partners",
    images: [
      {
        src: "/partners/Artboard-1-100.jpg",
        alt: "Artboard 1",
      },
      {
        src: "/partners/Artboard-2-100.jpg",
        alt: "Artboard 2",
      },
      {
        src: "/partners/Artboard-5-100.jpg",
        alt: "Artboard 5",
      },
      {
        src: "/partners/Artboard-3-100.jpg",
        alt: "Artboard 3",
      },
      {
        src: "/partners/Land-rover-.jpg",
        alt: "Land Rover Logo",
      },
      {
        src: "/partners/logo-audi-.jpg",
        alt: "Audi Logo",
      },
      {
        src: "/partners/Artboard-6-100.jpg",
        alt: "Artboard 6",
      },
    ],
  },

  journalSection: {
    title: "The Naad Journal",
    posts: BlogSlugPageData,
  },
};
