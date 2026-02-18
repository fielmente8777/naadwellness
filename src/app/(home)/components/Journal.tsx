import { BlogType } from "@/@types/type";
import BlogCard from "@/components/cards/BlogCard";
import { SectionWithContainer } from "@/components/sectionComponants";
import { SectionHeading } from "@/components/typography";

interface JournalProps {
  title: string;
  posts: BlogType[];
}

const Journal: React.FC<JournalProps> = ({ title, posts }) => {
  return (
    <SectionWithContainer containerClassName="md:space-y-16 space-y-8">
      <SectionHeading title={title} textCenter />
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
        {posts.slice(0, 3).map((post) => (
          <BlogCard key={post.slug} {...post} />
        ))}
      </div>
    </SectionWithContainer>
  );
};

export default Journal;
