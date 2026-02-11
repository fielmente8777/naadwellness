import { SectionHeading } from "@/components/typography";
import { experiencesAtNaadPageData } from "./components/experiencespagedata";
import ExperiencesGrid from "./components/ExperienceGrid";

export default function ExperiencesAtNaad() {
  return (
    <main>
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={experiencesAtNaadPageData?.heroSection?.title}
          subTitle={experiencesAtNaadPageData?.heroSection?.description}
          textCenter
          wrapperClassName="py-6"
        />
      </div>

      <ExperiencesGrid
        experiences={experiencesAtNaadPageData?.experiencesList}
      />
    </main>
  );
}
