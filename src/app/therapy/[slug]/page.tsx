import { SectionWithContainer } from "@/components/sectionComponants";
import { SlugPageData } from "./components/slugpageData";
import { SectionHeading } from "@/components/typography";
import LinkButton from "@/components/buttons/LinkButton";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";

interface Params {
  params: Promise<{ slug: string }>;
}
export async function generateStaticParams() {
  const path = await SlugPageData;

  return path?.map((page) => ({
    slug: page.slug,
    fallback: false,
  }));
}

export async function generateMetadata({ params }: Params) {
  const pages = await params;
  const page = await SlugPageData.find((page) => page.slug === pages.slug);
  return {
    title: page?.metaData.title,
    description: page?.metaData.description,
    keywords: page?.metaData.keyWords,
    alternate: {
      canonical: `https://naadwellness.com/therapy/${page?.slug}/`,
    },
    openGraph: {
      title: page?.metaData.title,
      description: page?.metaData.description,
    },
  };
}

const page = async (props: Params) => {
  const params = await props.params;
  const pageProps = await SlugPageData.find(
    (page) => page.slug === params.slug
  );

  if (!pageProps) {
    return (
      <main className="max_screen_width py-10">
        <h1 className="text-2xl font-semibold md:text-4xl text-center">
          Page not found 404
        </h1>
      </main>
    );
  }

  return (
    <main className="background">
      <SectionWithContainer>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <div className="flex flex-col gap-6">
            <SectionHeading title={pageProps.title} level={1} />
            {pageProps?.description?.map((paragraph, index) => (
              <p key={index} className="text-light">
                {paragraph}
              </p>
            ))}
            <LinkButton
              href={pageProps.cta.href}
              label={pageProps.cta.label}
              arrowIcon={false}
              className="md:w-fit w-full flex  bg-primary text-white rounded-full"
            />
          </div>
        </div>
      </SectionWithContainer>
      <FindYou {...CommonData.findYou} />
    </main>
  );
};

export default page;
