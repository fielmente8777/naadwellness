"use client";
import Image from "next/image";
import Section from "./Section";
import Container from "./Container";
import Link from "next/link";
import { useWebContext } from "@/context-api/WebContext";

interface FindYouProps {
  src: string;
  title: string;
  links: {
    label: string;
    href: string;
  }[];
  cta: string;
}

const FindYou: React.FC<FindYouProps> = ({ src, title, links, cta }) => {
  const { setIsOpenPopUpForm } = useWebContext();
  return (
    <Section className="bg-white">
      <div className="w-full md:aspect-[4/1.5] aspect-square relative">
        <Image src={src} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Container className="max-w-xl! md:space-y-12">
            <h2 className="text-2xl md:text-5xl text-white/80 primary-font max-w-4xl text-center mx-auto">
              {title}
            </h2>
            <ul className="flex flex-col items-center gap-2">
              {links.map((link, index) => (
                <li key={index} className="text-lg text-white/70">
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setIsOpenPopUpForm(true)}
              className="text-primary border flex items-center gap-2 px-5 py-3 rounded-full bg-white active:scale-95 transition-all duration-300 ease-in-out hover:shadow-lg mx-auto"
            >
              {cta}
              <ArrowIcon />
            </button>
          </Container>
        </div>
      </div>
    </Section>
  );
};

export default FindYou;

export const ArrowIcon = () => (
  <svg
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 3L14 8M14 8L9 13M14 8H2"
      stroke="black"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
