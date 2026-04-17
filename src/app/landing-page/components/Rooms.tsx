import { RoomsType } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { Container, Section } from "@/components/sectionComponants";
import RoomsSlider from "@/components/sliders/RoomsSlider";
import { SectionHeading } from "@/components/typography";
import { SlideBtnIcon } from "@/utils/sliderButtonIcon";
import Image from "next/image";

const Rooms: React.FC<
  RoomsType & { description: string; listTitle: string[] }
> = ({ title, rooms, cta, description, listTitle }) => {
  return (
    <Section className="md:space-y-10 space-y-6 md:relative after:absolute after:inset-0 after:bg-[#E9E7E2] after:z-[-2]">
      <div className="md:absolute max-md:hidden inset-x-0 -bottom-10  z-[-1]">
        <div className="w-full relative aspect-[4/.8] opacity-65">
          <Image src="/landing-page/group-3.png" alt={title} fill />
        </div>
      </div>
      <Container className="flex items-center justify-between">
        <div className="flex flex-col gap-4">
          <SectionHeading title={title} fontPrimary />
          <p className="md:text-lg text-light">{description}</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="rooms-section-prev text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95 rotate-180">
            <SlideBtnIcon />
            <span className="sr-only">Previous</span>
          </button>
          <button className="rooms-section-next text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95 ">
            <SlideBtnIcon />
            <span className="sr-only">Next</span>
          </button>
        </div>
      </Container>
      <div className="max-w-356.25 ml-auto max-lg:px-4 md:mt-0 mt-12">
        <RoomsSlider rooms={rooms} />
      </div>
      <ul className="flex max-md:flex-col items-center justify-center md:gap-4">
        {listTitle.map((item, index) => (
          <>
            <li
              key={index}
              className="font-semibold text-primary primary-font md:text-[2rem] text-xl"
            >
              {item}
            </li>
            {index !== listTitle.length - 1 && (
              <li className="text-primary max-md:hidden">
                <Dot />
              </li>
            )}
          </>
        ))}
      </ul>
      <div className="px-4">
        <LinkButton
          href={cta.href}
          label={cta.label}
          target="_blank"
          rel="noopener noreferrer"
          className="md:w-fit mx-auto bg-white text-primary uppercase rounded-full w-full flex justify-center"
        />
      </div>
    </Section>
  );
};

export default Rooms;

export const Dot = ({ props }: { props?: React.SVGProps<SVGSVGElement> }) => (
  <svg
    width={10}
    height={10}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx={5} cy={5} r={5} fill="#7B584F" />
  </svg>
);
