import LinkButton from "@/components/buttons/LinkButton";
import { Container, Section } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";

interface FeelEffortlessProps {
  title: string;
  description: string;
  image: string;
  cta: {
    label: string;
    href: string;
  };
}

const FeelEffortless: React.FC<FeelEffortlessProps> = ({
  title,
  description,
  image,
  cta,
}) => {
  return (
    <>
      <Section defaultPadding={false}>
        <div className="w-full relative lg:aspect-[4/2.08] aspect-[4/2.5]">
          <Image src={image} alt={title} fill className="" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[0.5px] z-10" />
          <div className="absolute inset-2 border border-white overflow-hidden rounded-3xl  z-20">
            <div className="relative w-full lg:aspect-[4/2.06] aspect-[4/2.5] shadow-inner">
              <Image src={image} alt={title} fill className="object-cover" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Container>
                  <div className="text-center space-y-4 md:space-y-6 text-white max-w-210 mx-auto">
                    <SectionHeading
                      title={title}
                      fontPrimary
                      titleClassName="md:text-[2.5rem]"
                      titleColor="white"
                      wrapperClassName="max-md:max-w-[300px] max-auto"
                    />
                    <div className="flex flex-col gap-4 max-md:hidden">
                      <p className="md:text-lg">{description}</p>
                      <LinkButton
                        href={cta.href}
                        label={cta.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md:w-fit mx-auto text-primary bg-white uppercase rounded-full w-full flex justify-center"
                      />
                    </div>
                  </div>
                </Container>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <section className="flex flex-col gap-4 md:hidden p-4">
        <p className="text-lg text-center text-light">{description}</p>
        <LinkButton
          href={cta.href}
          label={cta.label}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit mx-auto text-primary bg-white uppercase rounded-full flex justify-center"
        />
      </section>
    </>
  );
};

export default FeelEffortless;
