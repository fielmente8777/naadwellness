import { roomsPageData } from "@/app/rooms/components/roomspagedata";
import { contact } from "@/utils/constent";

export const landingPageData = {
  bannerData: {
    video: {
      src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/Naad-Wellness/naad-web-V_2-1.mp4",
      poster: "/bnr.jpg",
    },
  },
  about: {
    title: "Holistic Healing.<br/><i>Personalized</i> for You.",
    description:
      "<b>Naad Wellness</b> offers deeply personalized wellness experiences that harmonize body, mind, and soul. Through time-honored holistic therapies and conscious living practices, we guide you toward lasting health in a serene, nature-led setting.",
  },

  signatureTherapiesData: {
    title: "Our Signature <i>Therapies</i>",
    cta: { label: "Book Now", href: contact.WhatsappCta },
    therapies: [
      {
        src: "/Abhyanga.jpg",
        icon: "/Abhyanga-icon.png",
        name: "Abhyanga – Signature Ayurvedic Massage",
        description:
          "A deeply relaxing full-body herbal oil massage that improves circulation, calms the nervous system and revitalises your body from head to toe — perfect for stress relief and restful sleep.",
      },
      {
        src: "/Shirodhara.jpg",
        icon: "/Shirodhara-icon.png",
        name: "Shirodhara – Meditative Oil Pouring Therapy",
        description:
          "Warm herbal oil is continuously poured over your forehead to soothe the mind, reduce anxiety and enhance mental clarity — an unforgettable experience that melts stress away.",
      },
      {
        src: "/Aromatherapy.jpg",
        icon: "/Aromatherapy-icon.png",
        name: "Aromatherapy – Sensory Healing",
        description:
          "Essential oil therapies that engage your sense of smell to uplift your mood, boost immunity and promote calmness — a therapeutic journey for both emotions and body.",
      },
      {
        src: "/Reflexology.jpg",
        icon: "/Reflexology-icon.png",
        name: "Reflexology – Foot Healing Path",
        description:
          "Targeted stimulation of reflex points on your feet to relieve pain, improve organ health and induce deep relaxation — ideal for busy lifestyles or recovery weeks.",
      },
      {
        src: "/Acupressure.jpg",
        icon: "/Acupressure-icon.png",
        name: "Acupressure – Meridian Balance Therapy",
        description:
          "Using precise pressure on key body points to unlock blocked energy, reduce pain and enhance overall wellbeing — a natural way to rebalance your body’s energy systems.",
      },
      {
        src: "/Himalayan.jpg",
        icon: "/Himalayan-icon.png",
        name: "Himalayan Salt Cave Therapy",
        description:
          "Relax in a tranquil salt cave to clear airways, improve breathing and enhance skin health — a unique detox experience that feels like a deep breath for your whole system.",
      },
      {
        src: "/Yoga.jpg",
        icon: "/Yoga-icon.png",
        name: "Yoga & Guided Meditation Sessions",
        description:
          "Personalised yoga and meditation that calm the mind, build strength and cultivate inner peace — transformative practices that extend the benefits of your retreat far beyond your stay.",
      },
    ],
  },

  packagesNaadData: {
    title: "Naad Wellness <i>Packages</i>",
    packagesData: [
      // ---------------- Experiential Packages ----------------
      {
        name: "The Naad Experience",
        duration: "3 Nights",
        description:
          "A brief immersive reset to restore energy, clarity, and daily rhythm.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Experiential Packages",
      },
      {
        name: "Punarnava",
        duration: "5/7/10/14 Nights",
        description:
          "A gentle rejuvenation retreat to restore vitality and inner balance.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Experiential Packages",
      },
      {
        name: "De-Stress at Naad",
        duration: "5/7/10 Nights",
        description:
          "A calming retreat to ease stress, quiet the mind, and restore emotional balance.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Experiential Packages",
      },
      {
        name: "Detox Experience",
        duration: "5/7/10 Nights",
        description:
          "A cleansing journey to support digestion, detoxification, and renewed energy.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Experiential Packages",
      },
      {
        name: "The India Experience",
        duration: "5/10/14 Nights",
        description:
          "Deep Ayurvedic immersion using sensory therapies and dosha-specific treatments.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Experiential Packages",
      },
      {
        name: "Nikhaar by Naad",
        duration: "5/7/10 Nights",
        description:
          "A restorative beauty retreat to enhance natural glow and skin vitality.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Experiential Packages",
      },

      // ---------------- Medical Packages ----------------
      {
        name: "Musculoskeletal Pain & Flexibility Management Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Supports joint comfort, flexibility, and ease of movement.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Diabetes & Metabolic Regulation Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Helps regulate blood sugar and support metabolic balance.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Cholesterol Management Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Supports healthy cholesterol levels and lipid metabolism.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Blood Pressure & Stress Regulation Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Encourages balanced blood pressure through stress and lifestyle support.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Migraine & Headache Management Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Helps ease recurring headaches and migraine-related tension.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Respiratory Function Enhancement Program",
        duration: "7/10/14/21/28 Nights",
        description: "Supports clearer breathing and improved lung function.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Spine Health Management Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Improves spinal alignment, stability, and postural comfort.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Sports Injury & Mobility Support Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Aids recovery from strain while restoring mobility and strength.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Women’s Health & Hormonal Balance Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Supports hormonal harmony across key phases of women’s health.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Weight Management & Lifestyle Improvement Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Encourages sustainable weight balance and healthier routines.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Elder Care & Healthy Ageing Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Supports mobility, vitality, and overall wellbeing in ageing.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Post-Stroke Healing & Functional Revival Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Supports functional recovery, balance, and coordination after stroke.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Surgical Recovery & Restorative Wellness Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Assists healing by restoring strength and mobility post-surgery.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Cancer Rehabilitation & Immunity Support Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Supports strength, immunity, and wellbeing after cancer treatment.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Pre-Pregnancy & Post-Delivery Wellness Support Program",
        duration: "7/10/14/21/28 Nights",
        description: "Supports reproductive health and postnatal recovery.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
      {
        name: "Gut Health & Digestive Wellness Program",
        duration: "7/10/14/21/28 Nights",
        description:
          "Restores digestive balance while supporting long-term gut health.",
        cta: {
          label: "Book Now",
          href: contact.WhatsappCta,
        },
        packageType: "Medical Packages",
      },
    ],
  },

  stayData: {
    title: "Stay in Serene <i>Comfort</i>",
    rooms: roomsPageData.roomsList.reverse().map((room) => ({
      roomName: room.title.toLowerCase(),
      images: room.images,
    })),
    cta: {
      label: "Book Now",
      href: contact.WhatsappCta,
    },
  },

  teamData: {
    title: "Wellness, Led by <i>Experience</i>",
    members: [
      {
        name: "Dr. Hrishikesh Ashok,",
        role: "Chief Ayurveda Consultant",
        src: "/Hrishikesh-Ashok.jpg",
      },
      {
        name: "Sekh Sahajan, “The Millet Chef”",
        role: "Head Chief",
        src: "/Sekh-Sahajan.jpg",
      },
      {
        name: "Dr. Sreelakshmi K,",
        role: "Senior Ayurveda Consultant",
        src: "/Sreelakshmi.jpg",
      },
    ],
    cta: {
      label: "Book Now",
      href: contact.WhatsappCta,
    },
  },

  testimonialData: {
    title: "Guest <i>Experiences</i>",
    src: "/gallery/therpaies_gallery2.jpg",
    testimonials: [
      {
        text: "I came for a short detox after months of poor sleep. The doctor consultation was detailed, therapies were planned properly, and the routine helped me feel lighter within a few days.",
        name: "Ankit Mehra",
        location: "India",
      },
      {
        text: "The food stood out for me. Simple, sattvic meals, nothing fancy, but they suited the therapies. Staff were attentive and the daily yoga kept things grounded.",
        name: "Ritika Khanna",
        location: "India",
      },
      {
        text: "I joined for stress management. The mix of guided meditation, yoga, and Ayurvedic treatments felt balanced. No pressure, no selling, just a steady routine that worked.",
        name: "Suresh Iyer",
        location: "India",
      },
      {
        text: "I’m from Ohio, so Ayurveda was new to me. Things were explained clearly, the therapies were gentle, and the fixed routine helped. I was sleeping properly by day three.",
        name: "Daniel Brooks",
        location: "USA",
      },
      {
        text: "Living in Santa Cruz, I already do yoga and eat clean. What Naad added was structure, proper consultations, targeted therapies, and food that actually supported the process.",
        name: "Melissa Grant",
        location: "USA",
      },
      {
        text: "I was sceptical at first. But the consultations were precise, schedules were respected, and treatments were explained logically. It felt like a health program, not a spa.",
        name: "Lukas Weber",
        location: "Germany",
      },
      {
        text: "I hadn’t realised how tired I was. Between the quiet meals, slow mornings, and therapy sessions, my days found rhythm again. It felt restorative, not indulgent.",
        name: "Claire Moreau",
        location: "France",
      },
      {
        text: "I booked a short stay while in India for work. The program was calm and well organised, not overly spiritual. Reflexology and meditation were unexpectedly helpful.",
        name: "Oliver Bennett",
        location: "UK",
      },
    ],

    cta: {
      label: "Book Now",
      href: contact.WhatsappCta,
    },
  },
};


// [
//       {
//         roomName: "Naad Suits with Private Terrace Garden",
//         images: [
//           "/naad-suite-with-private-terrace-garden/IMG_8019-copy-scaled.jpg",
//           "/naad-suite-with-private-terrace-garden/gate-crop-.jpg",
//           "/naad-suite-with-private-terrace-garden/IMG_8197-copy-scaled.jpg",
//           "/naad-suite-with-private-terrace-garden/IMG_8060-copy-scaled.jpg",
//         ],
//       },
//       {
//         roomName: "Naad Suits with Private Balcony",
//         images: [
//           "/naad-suite-with-private-balcony/IMG_9650_-copy-scaled.jpg",
//           "/naad-suite-with-private-balcony/IMG_9729-Enhanced-NR-copy-scaled.jpg",
//           "/naad-suite-with-private-balcony/IMG_9764-copy-scaled.jpg",
//           "/naad-suite-with-private-balcony/room-4.jpg",
//         ],
//       },
//       {
//         roomName: "Royal Suite",
//         images: [
//           "/royal-suite/room-13.jpg",
//           "/royal-suite/IMG_8326-copy-scaled.jpg",
//           "/royal-suite/room-1-scaled.jpg",
//           "/royal-suite/room-2.jpg",
//         ],
//       },
//       {
//         roomName: "Luxury Room",
//         images: [
//           "/luxury-room/Livng-at-naada58437b5-ff00-4584-9d8a-e0abb1618cdc-scaled-1.jpg",
//           "/luxury-room/Livng-at-naad73614dbe-e6cd-4613-9781-3a7728f0047b-scaled-1.jpg",
//           "/luxury-room/room-4.jpg",
//           "/luxury-room/room-2.jpg",
//         ],
//       },
//       {
//         roomName: "Premium Room",
//         images: [
//           "/premium-room/6964daef501bd07dfd98dce1-1768217395263-1.png",
//           "/premium-room/Livng-at-naadeec6b03d-9ec0-4249-8fe4-6e75c81b9d9d-scaled-1.jpg",
//           "/premium-room/Livng-at-naadef1b83ec-595c-40f9-878b-70d249f7dc25-scaled-1.jpg",
//           "/premium-room/gg.jpg",
//         ],
//       },
//     ],