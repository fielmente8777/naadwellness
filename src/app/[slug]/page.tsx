import { SectionWithContainer } from "@/components/sectionComponants";
import { CommonData } from "@/components/sectionComponants/CommonData";
import FindYou from "@/components/sectionComponants/FindYou";
import { SectionHeading } from "@/components/typography";
import { BlogSlugPageData } from "./components/BlogSlugPageData";
import BlogCard from "@/components/cards/BlogCard";
import Link from "next/link";
import ShareButtons from "./components/ShareButtons";
import Image from "next/image";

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

function getPrevNext(slug: string) {
  const index = BlogSlugPageData.findIndex((p) => p.slug === slug);

  return {
    prev: index > 0 ? BlogSlugPageData[index - 1] : null,
    next:
      index < BlogSlugPageData.length - 1 ? BlogSlugPageData[index + 1] : null,
  };
}

function getRandomPosts(currentSlug: string, count = 2) {
  return BlogSlugPageData.filter((p) => p.slug !== currentSlug)
    .sort(() => 0.5 - Math.random())
    .slice(0, count);
}

export async function generateMetadata({ params }: Params) {
  const pages = await params;
  const page = await BlogSlugPageData.find((page) => page.slug === pages.slug);

  if (!page) {
    return {
      title: "Blog Post not found | NAAD Wellness",
      description: "The blog post you are looking for does not exist.",
    };
  }
  return {
    title: page?.metaData.title,
    description: page?.metaData.description,
    keywords: page?.metaData.keyWords,
    alternate: {
      canonical: `https://naadwellness.com/blog/${page?.slug}/`,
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

  const { prev, next } = getPrevNext(params.slug);
  const relatedPosts = getRandomPosts(params.slug);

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
      <SectionWithContainer defaultPadding={false} containerClassName=" py-10">
        <div className="flex flex-col gap-6 md:gap-8">
          <SectionHeading
            title={pageProps.title}
            level={1}
            titleClassName="md:text-4xl! text-2xl leading-tight"
            textCenter
          />
          <p className="text-dark text-center">
            {pageProps.publishedAt} | Naad Wellness
          </p>
          <div className="w-full relative aspect-[4/2.1] max-w-5xl mx-auto overflow-hidden">
            <Image
              src={pageProps.image}
              alt={pageProps.title}
              fill
              className="object-cover rounded-xl"
            />
          </div>
          <div
            className=" mt-4 blog-data"
            dangerouslySetInnerHTML={{ __html: pageProps.content }}
          />
        </div>
      </SectionWithContainer>
      <SectionWithContainer>
        <div className="flex justify-between border-t py-6 text-sm italic max_width text-[#000066] border-[#000066]">
          {prev ? (
            <Link href={`/${prev.slug}`} className="underline">
              Previous
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link href={`/${next.slug}`} className="underline">
              Next
            </Link>
          ) : (
            <span />
          )}
        </div>
        <ShareButtons url={`https://naadwellness.com/${params.slug}`} />
        <SectionHeading title="Related Posts" textCenter />
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 max_width mt-10">
          {relatedPosts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>
      </SectionWithContainer>

      <FindYou {...CommonData.findYou} />
    </main>
  );
};

export default page;
