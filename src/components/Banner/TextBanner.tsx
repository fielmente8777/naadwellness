import { SectionWithContainer } from "../sectionComponants";
import { SectionHeading } from "../typography";

const TextBanner: React.FC<{
  title: string;
  description: string;
}> = ({ title, description }) => {
  return (
    <SectionWithContainer containerClassName="space-y-3">
      <SectionHeading title={title} textCenter level={1} />
      <p className="text-dark text-center">{description}</p>
    </SectionWithContainer>
  );
};

export default TextBanner;
