import { contact } from "@/utils/constent";

export const CommonData = {
  pillarsSection: {
    title: "Four Pillars. One Balanced Life.",
    src: "/home-page/Four-Pillars.png",
    pillars: [
      {
        title: "Chikitsa",
        subtitle: "Deep Care & Nourishment",
        description:
          "Ayurvedic and natural therapies that relieve stress and restore energy.",
        cta: "Read more",
        src: "/home-page/Chikitsa.png",
        popUpData: {
          title: "",
          description: "",
        },
      },
      {
        title: "Ahara",
        subtitle: "Food as Medicine",
        description:
          "Wholesome meals prepared to match your body, needs, and goals.",
        cta: "Read more",
        src: "/home-page/Ahara.png",
        popUpData: {
          title: "",
          description: "",
        },
      },
      {
        title: "Yoga and Meditation",
        subtitle: "Movement. Breath. Stillness.",
        description:
          "Peaceful spaces to stretch, breathe, and reconnect with yourself indoors and outdoors.",
        cta: "Read more",
        src: "/home-page/Yoga-and-Meditation.png",
        popUpData: {
          title: "",
          description: "",
        },
      },
      {
        title: "Nidra",
        subtitle: "Rest That Restores",
        description:
          "Relaxing stays designed to make your nights restful and your days meaningful.",
        cta: "Read more",
        src: "/home-page/Nidra.png",
        popUpData: {
          title: "",
          description: "",
        },
      },
    ],
  },

  careTeamSection: {
    title: "Care, Led by Experience",
    team: [
      {
        role: "Chief Ayurveda Consultant",
        name: "Dr. Hrishikesh Ashok",
        src: "/Hrishikesh-Ashok.jpg",
        description: "A fifth generation Ayurvedic doctor with more than 10 years of clinical experience, Dr. Hrishikesh specialises in Panchakarma and sports rehabilitation. He holds an MS in Ayurvedic surgery from SSR Ayurveda Medical College & Hospital and is a graduate of JSS Ayurveda Medical College & Hospital.",
      },
      {
        role: "Head Chef",
        name: "Sekh Sahajan",
        src: "/Sekh-Sahajan.jpg",
        description: "The 'Millet Chef', chef Sahajan brings over 16 years of culinary experience and specialises in the 'tridosha' form of cooking, based on the principles of Ayurveda. He uses fresh seasonal produce, including herbs from Naad’s kitchen garden to create delectable wellness cuisines.",
      },
      {
        role: "Sr. Ayurveda Consultant",
        name: "Dr. Sreelakshmi K",
        src: "/Sreelakshmi.jpg",
        description: "An MD from SSR Ayurveda Medical College and a graduate of the JSS Ayurveda Medical College, Dr. Sreelakshmi has over five years of professional experience, specialising in gynaecological health and Panchakarma therapies. She has worked with leading Ayurvedic hospitals.",
      },
    ],
  },

  findYou: {
    src: "/finds-you.jpg",
    title: `A sanctuary for the soul, Where stillness finds you.`,
    links: [
      {
        label: contact.email,
        href: `mailto:${contact.email}`,
      },
      ...contact.phone.map((phone) => ({
        label: phone,
        href: `tel:${phone}`,
      })),
    ],
    cta: "Curate My Stay",
  },
};
