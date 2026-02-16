import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponants";
import ImageThumbSlider from "@/components/sliders/ImageThumbSlider";
import { SectionHeading } from "@/components/typography";

interface RoomsCardsProps {
  cards: {
    title: string;
    images: string[];
    description: string;
    features: string[];
    cta: string;
  }[];
}
export const ArrowRightIcon = () => (
  <svg
    width={14}
    height={14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.08398 1.82928L6.69102 1.22225C6.94805 0.965222 7.36367 0.965222 7.61797 1.22225L12.9336 6.53514C13.1906 6.79218 13.1906 7.2078 12.9336 7.4621L7.61797 12.7777C7.36094 13.0348 6.94531 13.0348 6.69102 12.7777L6.08398 12.1707C5.82422 11.9109 5.82969 11.4871 6.09492 11.2328L9.38984 8.09374H1.53125C1.16758 8.09374 0.875 7.80116 0.875 7.43749V6.56249C0.875 6.19882 1.16758 5.90624 1.53125 5.90624H9.38984L6.09492 2.76718C5.82695 2.51288 5.82148 2.08905 6.08398 1.82928Z"
      fill="#100B0A"
    />
  </svg>
);

const RoomsCards: React.FC<RoomsCardsProps> = ({ cards }) => {
  return (
    <>
      {cards.map((card, index) => (
        <SectionWithContainer
          sectionClassName={index % 2 === 0 ? "bg-white" : "bg-background"}
          key={index}
        >
          <div className="grid md:grid-cols-2 grid-cols-1 gap-14">
            <div
              className={`flex flex-col gap-6 ${index % 2 !== 0 ? "md:order-2" : ""}`}
            >
              <SectionHeading
                title={card.title}
                titleClassName="underline underline-offset-4 font-medium! md:text-4xl!"
              />
              <p className="text-dark">{card.description}</p>
              <ul className="flex flex-col gap-6 bg-background2 rounded-xl p-6">
                {card.features.map((feature, index) => (
                  <li key={index} className="text-dark flex gap-3">
                    <span className="mt-1.5">
                      <ArrowRightIcon />
                    </span>{" "}
                    {feature}
                  </li>
                ))}
              </ul>
              <LinkButton
                href="/book-now"
                arrowIcon={false}
                label={card.cta}
                className="bg-primary text-white secondary-font italic rounded-full border-none text-base px-8 py-3 w-fit"
              />
            </div>
            <div
              className={`flex flex-col gap-6 ${index % 2 !== 0 ? "" : "md:order-2"}`}
            >
              <ImageThumbSlider image={card.images} />
            </div>
          </div>
        </SectionWithContainer>
      ))}
    </>
  );
};

export default RoomsCards;
