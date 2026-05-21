import { SectionWithContainer } from "@/components/sectionComponants";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import { SectionHeading } from "@/components/typography";
import Includes from "./components/Includes";
// import { SlugPageData } from "./components/slugpageData";
import Link from "next/link";
import { BackIcon } from "@/utils/PageIcons";
import Faq from "@/components/sectionComponants/Faq";
import WebSiteTestimonial from "@/components/sectionComponants/WebSiteTestimonial";
import ImageThumbSlider from "@/components/sliders/ImageThumbSlider";
import { SlugPageData } from "./components/data";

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
      canonical: `https://naadwellness.com/product/${page?.slug}/`,
    },
    openGraph: {
      title: page?.metaData.title,
      description: page?.metaData.description,
      url: `https://naadwellness.com/product/${page?.slug}/`,
      siteName: "Naad Wellness",
      locale: "en-US",
      type: "website",
      images: [
        {
          url: `https://naadwellness.com/product/${page?.slug}/og-image.png`,
          width: 800,
          height: 600,
          alt: "Naad Wellness",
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
      <SectionWithContainer defaultPadding={false} sectionClassName="bg-white lg:py-16" containerClassName="px-0!">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
          <div className="flex flex-col gap-10 max-md:order-2 max-md:px-4 max-md:pb-8">
            <Link
              href="/experiences-at-naad/"
              className="text-sm text-dark font-medium flex items-center "
            >
              <BackIcon /> Back to our offerings
            </Link>
            <SectionHeading
              title={pageProps.title}
              level={1}
              titleClassName="underline underline-offset-4 font-medium! md:text-4xl!"
            />
            {pageProps?.description?.map((paragraph, index) => (
              <p key={index} className="text-dark">
                {paragraph}
              </p>
            ))}
            {pageProps?.medicalConditions && (
              <div className="space-y-4">
                {pageProps?.medicalConditions.title && (
                  <h2 className="text-dark text-2xl secondary-font font-semibold">
                    {pageProps?.medicalConditions.title}
                  </h2>
                )}
                <ul className="flex flex-col gap-2 list-disc pl-6">
                  {pageProps?.medicalConditions.conditions.map(
                    (benefit, index) => (
                      <li key={index} className="text-base text-dark">
                        {benefit}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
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
            {pageProps?.includes && (
              <Includes {...pageProps.includes} cta={pageProps.cta} />
            )}
          </div>
          {pageProps.image && <ImageThumbSlider image={pageProps.image} />}
        </div>
      </SectionWithContainer>
      <WebSiteTestimonial />
      <Faq {...CommonData.faqSection} />
      <FindYou {...CommonData.findYou} />
    </main>
  );
};

export default page;
