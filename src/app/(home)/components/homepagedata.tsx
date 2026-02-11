import {
  AyushNabhCertified,
  EcoConsciousDesign,
  HimalayanSaltCave,
  TurkishHammam,
} from "@/utils/PageIcons";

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
    programmes: [
      {
        category: "medical",
        title: "Musculoskeletal Pain & Flexibility",
        description: "Supports joint comfort, flexibility, and…",
        cta: "Read more",
      },
      {
        category: "experiential",
        title: "Punarnava",
        description: "A gentle rejuvenation retreat to…",
        cta: "Read more",
      },
      {
        category: "experiential",
        title: "De-Stress at Naad",
        description: "A calming retreat to ease stress, quie…",
        cta: "Read more",
      },
      {
        category: "experiential",
        title: "Detox at Naad",
        description: "A cleansing journey to support…",
        cta: "Read more",
      },
    ],
  },

  philosophySection: {
    quote:
      `“Ancient wisdom applied to modern lives. Wellness that works with you.”`,
      src:"/home-page/philosophySection.jpg",
  },

  

  journalSection: {
    title: "The Naad Journal",
    posts: [
      {
        title:
          "Start Your New Year with Healing: A Naad Wellness Stay That Sets the Tone for the Year Ahead",
        excerpt:
          "The start of a new year is often a time for reflection and planning. Many people aim to improve their",
        cta: "Read More",
      },
      {
        title:
          "Arthritis Management 101: How to Identify Symptoms, Understand Causes, and Explore Treatment Options",
        excerpt:
          "Arthritis is one of the most common conditions affecting joints, mobility, and overall well-being. While often associated with aging, it",
        cta: "Read More",
      },
      {
        title:
          "Plan Your Wedding at Naad Wellness: India’s Best Destination Wedding Venue",
        excerpt:
          "Our nation has always been the land of larger than life celebrations. Royal palaces, vast beaches, and massive decorations to",
        cta: "Read More",
      },
    ],
  },
};
