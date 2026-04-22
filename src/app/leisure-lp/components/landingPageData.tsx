import { roomsPageData } from "@/app/rooms/components/roomspagedata";
import { contact } from "@/utils/constent";

export const landingPageData = {
  bannerData: {
    // video: {
    //   src: "https://eazotel-client-webp-images.s3.ap-south-1.amazonaws.com/Naad-Wellness/naad-web-V_2-1.mp4",
    //   poster: "/bnr.jpg",
    // },
    images: [
      "/landing-page/bnr-1.png",
      "/landing-page/bnr-2.png",
      "/landing-page/bnr-3.png",
      "/landing-page/bnr-4.jpg",
    ],
    logo: "/logo.png",
    title: "A Leisure Resort Near Delhi NCR",
    description: "Designed for Slow & Relaxed Summer Escapes!",
    cta: { label: "Book Now", href: contact.callCta },
  },
  about: {
    title: "Looking for a Resort Near <br/>You for a <i>Quick Escape?</i>",
    // title: "Holistic Healing.<br/><i>Personalized</i> for You.",
    description:
      // "<b>Naad Wellness</b> offers deeply personalized wellness experiences that harmonize body, mind, and soul. Through time-honored holistic therapies and conscious living practices, we guide you toward lasting health in a serene, nature-led setting.",
      [
        "<b>Naad Wellness</b> offers a peaceful getaway near Delhi NCR - perfect for short breaks, weekend plans, or a relaxed day out.",
        "Whether you’re looking to unwind with your partner, spend quality time with friends, or simply take a pause from the city, Naad creates the ideal setting for effortless relaxation.",
        "<b>No rush. No noise. Just space to slow down.</b>",
      ],
    cta: { label: "Book Now", href: contact.callCta },
  },


 
  feelEffortless: {
    title: "Where Summer Feels Effortless!",
    description:
      "As the days warm up, Naad invites you to unwind with poolside lounging, refreshing dips, and easy aqua-based activities.",
    image: "/leisure-lp/Rectangle-3.png",
    cta: {
      label: "Book Now",
      href: contact.callCta,
    },
  },
  experienceData: {
    title: "A Complete Leisure <i>Experience!</i>",
    description: "More Than a Stay",
    cta: {
      label: "Book Now",
      href: contact.callCta,
    },
    cards: [
      {
        title: "Himalayan Salt Cave Therapy",
        image: "/landing-page/s1.png",
      },
      {
        title: "Badminton Court",
        image: "/landing-page/Badminton-Court.jpg",
      },
      {
        title: "Hammam Therapy",
        image: "/landing-page/turkish-Hamman.png",
      },
      {
        title: "Golf Court",
        image: "/landing-page/goulf-court.webp",
      },
      {
        title: "Aromatherapy",
        image: "/therapies-page/Aroma.jpg",
      },
      {
        title: "Open outdoor areas",
        image: "/gallery/green-1.jpg",
      },
      {
        title: "Reflexology",
        image: "/therapies-page/foot-refloxtphy-.jpg",
      },
      {
        title: "Guided Meditation",
        image: "/therapies-page/Guided-Meditations.jpg",
      },
    ],
  },
  stayData: {
    title: "Spaces That Let You Truly <i>Switch Off</i>",
    description:
      "Rooms at Naad are designed for calm, comfort, and uninterrupted rest.",
    listTitle: ["Couple Getaways", "Staycations", "Weekend Escapes"],
    rooms: roomsPageData.roomsList.reverse().map((room) => ({
      roomName: room.title.toLowerCase(),
      images: room.images,
    })),
    cta: {
      label: "Book Now",
      href: contact.callCta,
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
      href: contact.callCta,
    },
  },
  doLessAndFeelMoreData: {
    title: "A Resort That Lets You Do Less & <i>Feel More!</i>",
    description: [
      "Naad is not about packed itineraries or constant activity.",
      "It is about slowing down, enjoying simple moments, and spending time in spaces that feel calm and unforced.",
      "Whether it’s a quiet meal, a walk outdoors, or an afternoon by the pool - every experience is designed to feel natural and easy.",
    ],
    image: {
      name: "Sekh Sahajan, “The Millet Chef”",
      role: "Head Chief",
      src: "/Sekh-Sahajan.jpg",
    },
    cta: {
      label: "Book Now",
      href: contact.callCta,
    },
  },
  testimonialData: {
    title: "Guest <i>Experiences</i>",
    src: "/landing-page/guest-exp.png",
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
      href: contact.callCta,
    },
  },
};
