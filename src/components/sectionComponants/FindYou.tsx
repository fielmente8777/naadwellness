import Image from "next/image";
import Link from "next/link";
import PopUpFormBtn from "../buttons/PopUpFormBtn";
import Container from "./Container";
import Section from "./Section";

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
            <PopUpFormBtn cta={cta} />
          </Container>
        </div>
      </div>
    </Section>
  );
};

export default FindYou;
