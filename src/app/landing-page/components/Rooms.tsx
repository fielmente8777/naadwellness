import { RoomsType } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { Container, Section } from "@/components/sectionComponants";
import RoomsSlider from "@/components/sliders/RoomsSlider";
import { SectionHeading } from "@/components/typography";
import { SlideBtnIcon } from "@/utils/sliderButtonIcon";

const Rooms: React.FC<RoomsType> = ({ title, rooms, cta }) => {
  return (
    <Section className="md:space-y-10 space-y-6">
      <Container className="flex items-center justify-between">
        <SectionHeading title={title} fontPrimary />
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

      <div className="px-4">
        <LinkButton
          href={cta.href}
          label={cta.label}
          target="_blank"
          rel="noopener noreferrer"
          className="md:w-fit mx-auto text-primary uppercase rounded-full w-full flex justify-center"
        />
      </div>
    </Section>
  );
};

export default Rooms;
