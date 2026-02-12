import { SectionWithContainer } from "../sectionComponants";
import { SectionHeading } from "../typography";

const TextBanner: React.FC<{
  title: string;
  description?: string;
}> = ({ title, description }) => {
  return (
    <SectionWithContainer containerClassName="space-y-3 md:space-y-5 max-w-3xl!">
      <SectionHeading title={title} textCenter level={1} />
      {description && <p className="text-dark text-center">{description}</p>}
    </SectionWithContainer>
  );
};

export default TextBanner;
