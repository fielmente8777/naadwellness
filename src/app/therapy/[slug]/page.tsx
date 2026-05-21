import { SectionWithContainer } from "@/components/sectionComponants";
import { SlugPageData } from "./components/slugpageData";
import { SectionHeading } from "@/components/typography";
import LinkButton from "@/components/buttons/LinkButton";
import FindYou from "@/components/sectionComponants/FindYou";
import { CommonData } from "@/components/sectionComponants/CommonData";
import Link from "next/link";
import { BackIcon } from "@/utils/PageIcons";
import Image from "next/image";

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
  if (!page) {
    return {
      title: "Therapy not found | NAAD Wellness",
      description: "The therapy you are looking for does not exist.",
    };
  }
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
      images: [
        {
          url: `https://naadwellness.com/therapy/${page?.slug}/og-image.png`,
          width: 800,
          height: 600,
        },
      ],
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
      <SectionWithContainer
        defaultPadding={false}
        sectionClassName="bg-white lg:py-16"
        containerClassName="px-0!"
      >
        <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <div className="flex flex-col gap-10 max-md:order-2 max-md:px-4 max-md:pb-8">
            <Link
              href="/therapies/"
              className="text-sm text-dark font-medium flex items-center "
            >
              <BackIcon /> Back to our offerings
            </Link>
            <SectionHeading title={pageProps.title} level={1} />
            {pageProps?.description?.map((paragraph, index) => (
              <p key={index} className="text-dark text-base">
                {paragraph}
              </p>
            ))}
            {pageProps?.benefits && (
              <div className="space-y-4">
                {pageProps?.benefits.title && (
                  <h2 className="text-dark text-2xl secondary-font font-medium">
                    {pageProps?.benefits.title}
                  </h2>
                )}
                <ul className="flex flex-col gap-2 list-disc pl-6">
                  {pageProps?.benefits.benefits.map((benefit, index) => (
                    <li key={index} className="text-base text-dark">
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <LinkButton
              href={pageProps.cta.href}
              label={pageProps.cta.label}
              arrowIcon={false}
              className="md:w-fit w-full flex  bg-primary text-white rounded-full"
            />
          </div>
          <div className="w-full md:aspect-square aspect-4/3 relative">
            <Image
              src={pageProps.image}
              alt={pageProps.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover md:rounded-lg"
            />
          </div>
        </div>
      </SectionWithContainer>
      <FindYou {...CommonData.findYou} />
    </main>
  );
};

export default page;
