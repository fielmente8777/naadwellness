import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";

interface Props {
    title: string;
    image: string[];
}
const InfluencerCoveragae: React.FC<Props> = ({
  title,
  image,
}) => {
  return (
    <SectionWithContainer>
      <SectionHeading textCenter title={title} />
    </SectionWithContainer>
  );
};

export default InfluencerCoveragae;
