export interface SignatureTherapiesDataType {
  title: string;
  cta: {
    label: string;
    href: string;
  };
  therapies: {
    name: string;
    description: string;
    src: string;
    icon: string;
  }[];
}


export interface RoomsType {
  title: string;
  rooms: {
    images: string[];
    roomName: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}

export interface TeamType {
  title: string;
  members: {
    name: string;
    role: string;
    src: string;
    description?: string;
  }[];
  cta?: {
    label: string;
    href: string;
  };
}

export interface TestimonialType {
  title: string;
  src: string;
  testimonials: {
    text: string;
    name: string;
    location: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}

export interface packagesNaadType {
  title: string;
  packagesData: {
    name: string;
    duration: string;
    description: string;
    cta: {
      label: string;
      href: string;
    };
    packageType: string;
  }[];
}

export interface PillarsType {
  title: string;
  src: string;
  pillars: {
    title: string;
    subtitle: string;
    description: string;
    cta: string;
    src: string;
    popUpData: {
      title: string;
      description: string;
    };
  }[];
}

export interface OffersGridProps {
  offers: {
    images: string[];
    category: string;
    show: boolean;
    packageLabel: string;
    title: string;
    description: string;
    includesTitle: string;
    includes: string[];
    cta: {
      label: string;
      href: string;
    };
    footerNotes: string[];
  }[];
}

export interface BlogType {
  slug: string;
  metaData: {
    title: string;
    description: string;
    keyWords: string;
  };
  title: string;
  publishedAt: string;
  author: string;
  image: string;
  content: string;
}

export interface ExperienceProps {
  title: string;
  description: string;
  cards: {
    title: string;
    image: string;
  }[];
  cta: {
    label: string;
    href: string;
  };
}