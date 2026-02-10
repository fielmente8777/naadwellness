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
        <SectionHeading title={title} />
        <div className="flex items-center gap-4">
          <button className="rooms-section-next text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95 rotate-180">
            <SlideBtnIcon />
          </button>
          <button className="rooms-section-prev text-primary border px-5 py-2 rounded-full hover:bg-white active:scale-95">
            <SlideBtnIcon />
          </button>
        </div>
      </Container>
      <div className="max-w-356.25 ml-auto max-lg:px-4">
        <RoomsSlider rooms={rooms} />
      </div>
      <LinkButton
        href={cta.href}
        label={cta.label}
        className="w-fit mx-auto text-primary rounded-full"
      />
    </Section>
  );
};

export default Rooms;
