import { SectionHeading } from "@/components/typography";
import { BlogSlugPageData } from "../[slug]/components/BlogSlugPageData";
import BlogCard from "@/components/cards/BlogCard";
import { SectionWithContainer } from "@/components/sectionComponants";
export default function BlogPage() {
  return (
    <main className="background">
      <div className="md:pt-20  pt-10">
        <SectionHeading title="The Naad Journal" textCenter />
      </div>
      <SectionWithContainer>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
          {BlogSlugPageData.map((page) => (
            <BlogCard key={page.slug} {...page} />
          ))}
        </div>
      </SectionWithContainer>
    </main>
  );
}
