import { SectionWithContainer } from "@/components/sectionComponants";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import { SectionHeading } from "@/components/typography";
import { BlogSlugPageData } from "./components/BlogSlugPageData";

interface Params {
  params: Promise<{ slug: string }>;
}
export async function generateStaticParams() {
  const path = await BlogSlugPageData;

  return path?.map((page) => ({
    slug: page.slug,
    fallback: false,
  }));
}

export async function generateMetadata({ params }: Params) {
  const pages = await params;
  const page = await BlogSlugPageData.find((page) => page.slug === pages.slug);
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
  const pageProps = await BlogSlugPageData.find(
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
      <SectionWithContainer defaultPadding={false} containerClassName="max-w-5xl! py-10">
        <div className="flex flex-col gap-6">
          <SectionHeading
            title={pageProps.title}
            level={1}
            titleClassName="md:text-4xl! text-2xl leading-tight"
            textCenter
          />
          <p className="text-dark text-center">
            {pageProps.publishedAt} | Naad Wellness
          </p>
          <div
            className="space-y-4 md:space-y-6 mt-4"
            dangerouslySetInnerHTML={{ __html: pageProps.content }}
          />
        </div>
      </SectionWithContainer>
      <FindYou {...CommonData.findYou} />
    </main>
  );
};

export default page;
