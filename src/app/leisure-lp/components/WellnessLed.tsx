import { TeamType } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import MemberCard from "@/components/cards/MemberCard";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";

const WellnessLed: React.FC<TeamType> = ({ title, members, cta }) => {
  return (
    <SectionWithContainer containerClassName="md:space-y-16 space-y-8">
      <SectionHeading title={title} textCenter fontPrimary />
      <div className="grid md:grid-cols-3 grid-cols-1 gap-4">
        {members.map((member) => (
          <MemberCard key={member.name} {...member} />
        ))}
      </div>

      {cta && (
        <div className="px-2">
          <LinkButton
            href={cta.href}
            label={cta.label}
            target="_blank"
            rel="noopener noreferrer"
            className="md:w-fit w-full uppercase flex justify-center mx-auto text-primary rounded-full"
          />
        </div>
      )}
    </SectionWithContainer>
  );
};

export default WellnessLed;
